'use client';

import React, { useState, useEffect } from 'react';
import DashboardBannerHeader from '@/components/ui/DashboardBannerHeader'; 
import FilterDropdown from '@/components/ui/FilterDropdown';
import Toast from '@/components/ui/Toast';

import { Trophy, Award, PlayCircle, Clock, Calendar, Users, MapPin, CalendarDays, Loader2 } from 'lucide-react'; 
import { supabase } from '@/lib/supabase';

// --- TYPES ---
interface TaskCardProps {
  id: number;
  eventId: number;
  competitionId: number;
  eventName: string;
  competitionName: string;
  stageName: string;
  startDate: Date;
  endDate: Date;
  type: 'Tim' | 'Individu' | string;
  location: string;
  statusAssignment?: string; 
}

export default function JudgeHome() {
  // --- TOAST STATE ---
  const [toastConfig, setToastConfig] = useState({
    show: false,
    message: '',
    type: 'success'
  });

  // Helper untuk memunculkan toast lalu menghilangkannya setelah 3 detik
  const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToastConfig({ show: true, message, type });
    setTimeout(() => {
      setToastConfig(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTime, setFilterTime] = useState('semua');
  
  // State Dinamis
  const [tasks, setTasks] = useState<TaskCardProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEvent: 0,
    karyaDinilai: 0,
    tugasAktif: 0,
    undanganBaru: 0,
  });

  const timeFilterOptions = [
    { label: 'Semua Waktu', value: 'semua' },
    { label: 'Hari Ini', value: 'hari_ini' },
    { label: 'Besok', value: 'besok' },
    { label: 'Tanggal Spesifik', value: 'tanggal_spesifik' },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Anda belum login');

      const currentJudgeId = 1; // MOCK SEMENTARA, Ganti dengan ID Juri Asli

      // Fetch Undangan Baru
      const { count: pendingCount, error: inviteError } = await supabase
        .from('judge_invitations')
        .select('*', { count: 'exact', head: true })
        .eq('judge_id', currentJudgeId)
        .eq('status', 'pending');
        
      if (inviteError) throw inviteError;

      // Fetch Tugas (SUDAH DIPERBAIKI NAMA KOLOMNYA)
      const { data: assignmentsData, error: assignError } = await supabase
        .from('judge_assignments')
        .select(`
          assignment_id,
          status,
          stages (
            stage_id,
            stage_name,
            competition_id,
            competitions (
              competition_id,
              competition_name,
              type,
              event_id,
              events (
                event_id,
                event_name,
                location
              )
            ),
            stage_timelines (
              timeline_type,
              start_date,
              end_date
            )
          )
        `)
        .eq('judge_id', currentJudgeId);

      if (assignError) throw assignError;

      // Transformasi Data
      let eventIds = new Set<number>();
      let competitionIds = new Set<number>();
      let activeCount = 0;
      let parsedTasks: TaskCardProps[] = [];

      if (assignmentsData) {
        assignmentsData.forEach((row: any) => {
          const stage = row.stages;
          const comp = stage?.competitions;
          const event = comp?.events;

          if (event?.event_id) eventIds.add(event.event_id);
          if (comp?.competition_id) competitionIds.add(comp.competition_id);
          if (row.status === 'active') activeCount++;

          const judgingTimeline = stage?.stage_timelines?.find(
            (t: any) => t.timeline_type === 'judging'
          );

          // PEMETAAN DATA (MAPPING) SUDAH DIPERBAIKI NAMA KOLOMNYA
          parsedTasks.push({
            id: row.assignment_id,
            eventId: event?.event_id,
            competitionId: comp?.competition_id,
            eventName: event?.event_name || 'Event Tidak Diketahui',
            competitionName: comp?.competition_name || 'Lomba Tidak Diketahui',
            stageName: stage?.stage_name || 'Babak Tidak Diketahui',
            startDate: judgingTimeline ? new Date(judgingTimeline.start_date) : new Date(),
            endDate: judgingTimeline ? new Date(judgingTimeline.end_date) : new Date(),
            type: comp?.type === 'team' ? 'Tim' : comp?.type === 'individual' ? 'Individu' : comp?.type,
            location: event?.location || 'Online',
            statusAssignment: row.status, 
          });
        });
      }

      setStats({
        totalEvent: eventIds.size,
        karyaDinilai: competitionIds.size,
        tugasAktif: activeCount,
        undanganBaru: pendingCount || 0,
      });

      setTasks(parsedTasks);

    } catch (error: unknown) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak diketahui';
      showToast(`Gagal memuat data: ${errorMessage}`, 'error'); 
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusLabel = (start: Date, end: Date, status?: string) => {
    if (status === 'cancelled') return { text: 'Dibatalkan', style: 'bg-red-100 text-red-600' };
    
    const now = new Date();
    now.setHours(0, 0, 0, 0); 
    const startDate = new Date(start); startDate.setHours(0,0,0,0);
    const endDate = new Date(end); endDate.setHours(23,59,59,999);

    if (now >= startDate && now <= endDate) return { text: 'Berlangsung', style: 'bg-blue-500 text-white' };
    if (now < startDate) return { text: 'Segera', style: 'bg-yellow-500 text-white' };
    if (now > endDate) return { text: 'Selesai', style: 'bg-green-100 text-green-700' };
    
    return { text: 'Unknown', style: 'bg-gray-200 text-gray-700' };
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = 
      task.eventName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      task.competitionName.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesTime = true;
    const today = new Date();
    today.setHours(0,0,0,0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const taskStart = new Date(task.startDate); taskStart.setHours(0,0,0,0);
    const taskEnd = new Date(task.endDate); taskEnd.setHours(23,59,59,999);

    if (filterTime === 'hari_ini') {
      matchesTime = today >= taskStart && today <= taskEnd;
    } else if (filterTime === 'besok') {
      matchesTime = tomorrow >= taskStart && tomorrow <= taskEnd;
    }

    return matchesSearch && matchesTime;
  });

  return (
    <div className="flex flex-col gap-6 w-full pb-10 relative">
      
      {/* 1. HEADER & FILTER SECTION */}
      <div className="flex flex-col gap-4">
        <DashboardBannerHeader 
          title="Beranda"
          subtitle="Pantau ringkasan aktivitas dan tugas penilaian Anda di sini"
          searchPlaceholder="Telusuri Event atau Lomba Penugasan Anda"
          onSearchChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
        />
        
        <div className="flex justify-end w-full">
          <div className="h-10">
            <FilterDropdown 
              icon={<CalendarDays className="w-4 h-4 text-gray-500" />} 
              value={filterTime}
              options={timeFilterOptions}
              onChange={(val: string) => setFilterTime(val)}
            />
          </div>
        </div>
      </div>

      {/* 2. STATISTIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Trophy className="text-blue-500" size={24} />} 
          bgIcon="bg-blue-100"
          title="Total Event" 
          value={isLoading ? "..." : stats.totalEvent.toString()} 
          desc="Total event yang Anda ikuti" 
        />
        <StatCard 
          icon={<Award className="text-purple-500" size={24} />} 
          bgIcon="bg-purple-100"
          title="Karya Telah Dinilai" 
          value={isLoading ? "..." : stats.karyaDinilai.toString()} 
          desc="Lomba dinilai" 
        />
        <StatCard 
          icon={<PlayCircle className="text-green-500" size={24} />} 
          bgIcon="bg-green-100"
          title="Tugas Aktif" 
          value={isLoading ? "..." : stats.tugasAktif.toString()} 
          desc="Menunggu proses penilaian" 
        />
        <StatCard 
          icon={<Clock className="text-orange-500" size={24} />} 
          bgIcon="bg-orange-100"
          title="Undangan Baru" 
          value={isLoading ? "..." : stats.undanganBaru.toString()} 
          desc="Belum direspons" 
        />
      </div>

      {/* 3. TUGAS SECTION */}
      <div className="mt-4">
        <h2 className="text-lg font-bold text-gray-800">Tugas</h2>
        <p className="text-sm text-gray-500 mb-4">Tugas Penjurian yang anda Terima</p>

        {isLoading ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-2 text-gray-500">Memuat data penugasan...</span>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">Belum ada tugas penjurian yang ditemukan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.map((task) => {
              const label = getStatusLabel(task.startDate, task.endDate, task.statusAssignment);
              
              return (
                <div key={task.id} className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-md ${label.style}`}>
                      {label.text}
                    </span>
                  </div>
                  
                  <h3 className="text-gray-400 text-sm mt-2">{task.eventName}</h3>
                  <h2 className="text-base font-bold text-gray-800">{task.competitionName}</h2>
                  <p className="text-sm font-semibold text-gray-700 mb-4">{task.stageName}</p>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><Calendar size={16} /> Tanggal</span>
                      <span className="font-medium text-gray-800">
                        {task.startDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })} - {task.endDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><Users size={16} /> Tipe Lomba</span>
                      <span className="font-medium text-gray-800">{task.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><MapPin size={16} /> Lokasi</span>
                      <span className="font-medium text-gray-800">{task.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* RENDER TOAST COMPONENT DI SINI */}
      <Toast 
        show={toastConfig.show} 
        message={toastConfig.message} 
        type={toastConfig.type} 
      />
    </div>
  );
}

function StatCard({ icon, bgIcon, title, value, desc }: { icon: React.ReactNode, bgIcon: string, title: string, value: string, desc: string }) {
  return (
    <div className="flex items-center p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className={`p-4 rounded-lg ${bgIcon} mr-4`}>
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase">{title}</h4>
        <p className="text-2xl font-bold text-gray-800 leading-none my-1">{value}</p>
        <p className="text-xs text-gray-400">{desc}</p>
      </div>
    </div>
  );
}