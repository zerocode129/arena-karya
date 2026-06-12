'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase'; // Memakai instance supabase milik timmu
import DashboardBannerHeader from '@/components/ui/DashboardBannerHeader';
import Toast from '@/components/ui/Toast'; 

import { Calendar, Users, MapPin, Loader2 } from 'lucide-react';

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

export default function JudgeHistory() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // State Dinamis
  const [historyTasks, setHistoryTasks] = useState<TaskCardProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk Toast
  const [toastConfig, setToastConfig] = useState({
    show: false,
    message: '',
    type: 'success'
  });

  const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToastConfig({ show: true, message, type });
    setTimeout(() => {
      setToastConfig(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  useEffect(() => {
    fetchHistoryData();
  }, []);

  const fetchHistoryData = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Anda belum login');

      const currentJudgeId = 1; // MOCK SEMENTARA: Pastikan diganti dengan ID juri asli nanti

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

      let parsedHistory: TaskCardProps[] = [];
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      if (assignmentsData) {
        assignmentsData.forEach((row: any) => {
          const stage = row.stages;
          const comp = stage?.competitions;
          const event = comp?.events;

          const judgingTimeline = stage?.stage_timelines?.find(
            (t: any) => t.timeline_type === 'judging'
          );

          const taskEndDate = judgingTimeline ? new Date(judgingTimeline.end_date) : new Date();
          taskEndDate.setHours(23, 59, 59, 999); // Set ke akhir hari

          // --- LOGIKA FILTER HISTORY ---
          // Masukkan ke history jika statusnya 'cancelled' ATAU waktu sekarang sudah melewati end_date
          const isCancelled = row.status === 'cancelled';
          const isCompleted = now > taskEndDate;

          if (isCancelled || isCompleted) {
            // PEMETAAN DATA SUDAH DIPERBAIKI NAMA KOLOMNYA
            parsedHistory.push({
              id: row.assignment_id,
              eventId: event?.event_id,
              competitionId: comp?.competition_id,
              eventName: event?.event_name || 'Event Tidak Diketahui',
              competitionName: comp?.competition_name || 'Lomba Tidak Diketahui',
              stageName: stage?.stage_name || 'Babak Tidak Diketahui',
              startDate: judgingTimeline ? new Date(judgingTimeline.start_date) : new Date(),
              endDate: taskEndDate,
              type: comp?.type === 'team' ? 'Tim' : comp?.type === 'individual' ? 'Individu' : comp?.type,
              location: event?.location || 'Online',
              statusAssignment: isCancelled ? 'cancelled' : 'completed', 
            });
          }
        });
      }

      setHistoryTasks(parsedHistory);

    } catch (error: unknown) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak diketahui';
      showToast(`Gagal memuat riwayat: ${errorMessage}`, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper penentu label untuk halaman history
  const getStatusLabel = (status?: string) => {
    if (status === 'cancelled') return { text: 'Dibatalkan', style: 'bg-red-100 text-red-600' };
    return { text: 'Selesai', style: 'bg-green-100 text-green-700' }; // Default untuk history
  };

  // Filter pencarian berdasarkan nama event atau kompetisi
  const filteredHistory = historyTasks.filter((task) => {
    if (!searchQuery) return true;
    return task.eventName.toLowerCase().includes(searchQuery.toLowerCase()) || 
           task.competitionName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-6 w-full pb-10 relative">
      <DashboardBannerHeader 
        title="Riwayat"
        subtitle="Pantau riwayat tugas penilaian Anda yang telah selesai atau dibatalkan"
        searchPlaceholder="Telusuri Event atau Lomba"
        onSearchChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
      />

      <div className="mt-2">
        <h2 className="text-lg font-bold text-gray-800">Daftar Riwayat Penugasan</h2>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-10 mt-4">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-2 text-gray-500">Memuat riwayat...</span>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="text-center py-10 mt-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">Belum ada riwayat penugasan yang selesai atau dibatalkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {filteredHistory.map((task) => {
              const label = getStatusLabel(task.statusAssignment);
              
              return (
                <div key={task.id} className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm opacity-80 hover:opacity-100 transition-opacity">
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