"use client";

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronRight, 
  User, 
  MapPin, 
  Trophy, 
  Flag, 
  Calendar,
  GraduationCap
} from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

// Helper untuk format tanggal
const formatTanggal = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

// Helper untuk menghitung sisa hari
const calculateDaysLeft = (endDateStr: string) => {
  if (!endDateStr) return '';
  const end = new Date(endDateStr);
  const now = new Date();
  const diffTime = end.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Berakhir';
  return `Berakhir dalam ${diffDays} hari`;
};

export default function EventDashboard() {
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('events')
          .select(`
            *,
            organizers (
              organization_name
            ),
            competitions (
              status
            )
          `)
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setEvents(data || []);
        setFilteredEvents(data || []);
      } catch (err: any) {
        console.error("Gagal memuat event:", err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Filter pencarian
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(event => 
        event.event_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.description && event.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredEvents(filtered);
    }
  }, [searchQuery, events]);

  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col font-plex">
      {/* MAIN CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-6 md:p-8 space-y-8">
        
        {/* HERO BANNER */}
        <section className="bg-[#1A73E8] rounded-xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
          <div className="absolute inset-0 z-0 bg-[url('/images/bg.png')] bg-cover bg-center pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 border-2 border-white/30 rounded-lg bg-white/10 backdrop-blur-sm">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-sans">Beranda</h2>
                <p className="text-sm md:text-base font-plex opacity-90 mt-1">Jelajahi beranda anda dan Temukan Lomba-lomba Menarik</p>
              </div>
            </div>

            {/* SEARCH & FILTER BAR */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Box */}
              <div className="flex-1 flex items-center bg-white rounded-md px-4 py-2.5 shadow-sm">
                <Search className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Telusuri Event yang tersedia" 
                  className="w-full ml-3 outline-none text-foreground font-plex text-sm bg-transparent" 
                />
              </div>
              
              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center bg-white text-foreground px-4 py-2.5 rounded-md text-sm font-plex shadow-sm hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4 mr-2 text-default-gray" /> 
                  Semua 
                  <ChevronDown className="w-4 h-4 ml-3 text-default-gray" />
                </button>
                <div className="flex items-center bg-white text-foreground px-2 py-1 rounded-md text-sm font-plex font-medium shadow-sm">
                  <button className="px-3 py-1.5 text-default-gray hover:text-primary transition-colors">Terbaru</button>
                  <span className="text-gray-300">|</span>
                  <button className="px-3 py-1.5 text-default-gray hover:text-primary transition-colors">Terlama</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EVENT LIST */}
        <section className="space-y-6">
          {isLoading ? (
            <div className="text-center py-12 text-gray-500 font-medium font-plex">
              Memuat daftar event...
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-12 text-gray-500 font-medium font-plex">
              Event tidak ditemukan atau belum tersedia.
            </div>
          ) : (
            filteredEvents.map((event) => (
              <EventCard key={event.event_id} event={event} />
            ))
          )}
        </section>

      </main>
    </div>
  );
}

{/* REUSABLE EVENT CARD COMPONENT */}
function EventCard({ event }: { event: any }) {
  const daysLeft = calculateDaysLeft(event.end_date);
  const totalLomba = event.competitions?.length || 0;
  
  // Dapatkan public URL dari bucket 'events' dan folder 'posters'
  let imageUrl = "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop";
  if (event.poster) {
    const { data: imgData } = supabase
      .storage
      .from('events')
      .getPublicUrl(`posters/${event.poster}`);
    imageUrl = imgData?.publicUrl || imageUrl;
  }

  const organizerData = Array.isArray(event.organizers) ? event.organizers[0] : event.organizers;
  const namaPenyelenggara = organizerData?.organization_name || 'Penyelenggara';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-padded-white overflow-hidden flex flex-col md:flex-row transition-shadow hover:shadow-md">
      
      {/* Gambar Thumbnail */}
      <div className="w-full md:w-[300px] min-h-[220px] relative bg-gray-100 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={event.event_name} 
          className="w-full h-full object-cover absolute inset-0"
        />
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex flex-col space-y-4">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="px-3 py-1 text-xs font-semibold text-arka-green bg-green-50 rounded-sm border border-green-200 flex items-center shadow-sm">
                <span className="w-2 h-2 rounded-full bg-arka-green mr-2 animate-pulse"></span>
                Berlangsung <span className="mx-2 text-green-300">|</span> {daysLeft}
              </span>
              <span className="px-3 py-1 text-xs font-semibold text-yellow-800 bg-accent/90 rounded-sm flex items-center shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 mr-1.5" />
                Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas
              </span>
            </div>
            
            <Link 
              href={`/peserta/beranda/detail_event/${event.event_id}`}
              className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-md transition-colors flex items-center gap-1 font-sans shadow-sm whitespace-nowrap"
            >
              Lihat Detail <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold font-sans text-foreground mb-2">
              {event.event_name}
            </h3>
            <p className="text-sm font-plex text-default-gray leading-relaxed line-clamp-2 max-w-4xl">
              {event.description || 'Tidak ada deskripsi event.'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-padded-white/60">
            <div>
              <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><User className="w-3 h-3" /> Penyelenggara</p>
              <p className="text-xs font-semibold text-foreground font-sans truncate">{namaPenyelenggara}</p>
            </div>
            <div>
              <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> Lokasi</p>
              <p className="text-xs font-semibold text-foreground font-sans truncate">{event.location || 'Online'}</p>
            </div>
            <div>
              <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Calendar className="w-3 h-3" /> Pelaksanaan</p>
              <p className="text-xs font-semibold text-[#1A73E8] font-sans truncate">
                {formatTanggal(event.start_date)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Trophy className="w-3 h-3" /> Jumlah Lomba</p>
              <p className="text-xs font-semibold text-foreground font-sans">{totalLomba} Jenis Lomba</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}