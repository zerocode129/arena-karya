"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, User, MapPin, Calendar, List, Banknote, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import PosterModal from '@/components/ui/PosterModal';

import { getPosterUrl } from "@/services/url/getPosterUrl";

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

export default function EventPage() {  
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("terbaru");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch Data otomatis saat searchQuery atau sortOrder berubah
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        let query = supabase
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
          .eq('status', 'active');

        // Logic Pencarian (Berdasarkan nama event)
        if (searchQuery) {
          query = query.ilike('event_name', `%${searchQuery}%`);
        }

        // Logic Filter / Sorting
        switch (sortOrder) {
          case 'terbaru':
            query = query.order('created_at', { ascending: false });
            break;
          case 'terlama':
            query = query.order('created_at', { ascending: true });
            break;
          case 'naik':
            query = query.order('event_name', { ascending: true }); // A - Z
            break;
          case 'turun':
            query = query.order('event_name', { ascending: false }); // Z - A
            break;
          default:
            query = query.order('created_at', { ascending: false });
        }

        const { data, error } = await query;
        if (error) throw error;
        
        setEvents(data || []);
      } catch (error: any) {
        console.error("Gagal load data:", error.message);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce: Menunda fetch
    const timeoutId = setTimeout(() => {
      fetchEvents();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, sortOrder]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-gray-900 pb-20">
      {/* Banner Header Section */}
      <section className="relative bg-[#0F2B5C] text-center pt-32 pb-20 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2B5C]/90 via-[#0F2B5C]/75 to-[#F8FAFC]"></div>
        
        {/* Main Content inside Banner */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-blue-300 uppercase mb-4 bg-blue-900/40 px-4 py-1.5 rounded-full border border-blue-800/30">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">Daftar Event</span>
          </div>
          
          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-md">
            Cari Event
          </h1>
        </div>
      </section>

      {/* Search Section */}
      <section className="flex flex-col items-center pb-12 px-4 text-center">
        
        {/* Container Search & Filter */}
        <div ref={filterRef} className="relative w-full max-w-3xl mt-6">
          <Search className="absolute left-5 top-3.5 h-5 w-5 text-[#4285F4]" />
          
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-12 pr-14 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#4285F4] outline-none shadow-sm transition-all"
            placeholder="Cari Event..."
          />
          
          {/* Tombol Filter */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="absolute right-4 top-2.5 p-1 text-[#4285F4] hover:bg-blue-50 rounded-full transition-colors"
          >
            <Filter className="h-6 w-6" />
          </button>

          {/* Dropdown Filter */}
          {isFilterOpen && (
            <div className="absolute right-0 top-14 w-44 bg-white border border-[#4285F4] rounded-xl shadow-lg p-3 z-20 text-left">
              {/* Segitiga penunjuk atas */}
              <div className="absolute -top-2 right-5 w-4 h-4 bg-white border-t border-l border-[#4285F4] transform rotate-45"></div>
              
              <div className="relative z-10 flex flex-col gap-3 mt-1">
                {[
                  { id: 'terbaru', label: 'Terbaru' },
                  { id: 'terlama', label: 'Terlama' },
                  { id: 'naik', label: 'Urut Naik' },
                  { id: 'turun', label: 'Urut Turun' },
                ].map((option) => (
                  <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="sortOrder"
                      value={option.id}
                      checked={sortOrder === option.id}
                      onChange={(e) => {
                        setSortOrder(e.target.value);
                        setIsFilterOpen(false); // Tutup otomatis saat dipilih
                      }}
                      className="w-4 h-4 text-[#4285F4] focus:ring-[#4285F4] border-gray-300 cursor-pointer"
                    />
                    <span className="text-gray-700 text-sm font-medium group-hover:text-[#4285F4] transition-colors">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Grid List Event */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Event Berlangsung */}
        <div className="mb-8 text-left">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Event Berlangsung
          </h2>
          <p className="text-xl text-gray-600">
            Jelajahi Event Arena Karya yang sedang berlangsung, dan jangan lewatkan kesempatan untuk meraih juara!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {isLoading ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-10 text-gray-500 font-medium">
              Memuat event...
            </div>
          ) : events.length === 0 ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-10 text-gray-500 font-medium">
              Event yang kamu cari tidak ditemukan.
            </div>
          ) : (
            events.map((event) => {
              // LOGIC EXTRACT:
              const organizerData = Array.isArray(event.organizers) ? event.organizers[0] : event.organizers;
              const namaPenyelenggara = organizerData?.organization_name || 'Penyelenggara Tidak Diketahui';

              const tanggalMulai = formatTanggal(event.start_date);
              const tanggalSelesai = formatTanggal(event.end_date);
              const pelaksanaan = tanggalMulai && tanggalSelesai 
                ? `${tanggalMulai} - ${tanggalSelesai}`
                : (tanggalMulai || 'Tanggal TBA');

              const jumlahLomba = event.competitions?.filter((comp: any) => comp.status === 'active').length || 0;

              const imageUrl = getPosterUrl(event.poster, '/hackathon.png');
              
              return (
                <div key={event.event_id} className="group relative bg-white border border-slate-100 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col transition-all duration-300 hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(26,115,232,0.08)] hover:-translate-y-2">
                  
                  {/* Bagian Gambar */}
                  <div className="w-full aspect-[4/5] relative bg-slate-50 rounded-t-3xl overflow-hidden"> 
                    <PosterModal src={imageUrl} alt={event.event_name || 'Poster Event'} />
                  </div>

                  {/* Konten */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="relative group/title-tooltip mb-2">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-800 group-hover:text-[#1A73E8] transition-colors line-clamp-1">{event.event_name}</h3>
                      {/* Tooltip */}
                      <div className="invisible opacity-0 group-hover/title-tooltip:visible group-hover/title-tooltip:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl transition-all duration-300 z-50 pointer-events-none text-center">
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-6 border-transparent border-t-slate-900"></div>
                        {event.event_name}
                      </div>
                    </div>

                    <div className="relative group/desc-tooltip mb-6">
                      <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{event.description}</p>
                      {/* Tooltip */}
                      <div className="invisible opacity-0 group-hover/desc-tooltip:visible group-hover/desc-tooltip:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-4 bg-slate-900 text-white text-xs rounded-xl shadow-xl transition-all duration-300 z-50 pointer-events-none leading-relaxed">
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-6 border-transparent border-t-slate-900"></div>
                        {event.description}
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-slate-100 mb-6"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 flex-grow">
                      {/* Penyelenggara */}
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 p-2 bg-blue-50 text-[#1A73E8] rounded-xl">
                          <User className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex flex-col relative group/peny-tooltip">
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Penyelenggara</span>
                          <span className="text-[13px] font-bold text-slate-700 leading-tight line-clamp-1">{namaPenyelenggara}</span>
                          {/* Tooltip */}
                          <div className="invisible opacity-0 group-hover/peny-tooltip:visible group-hover/peny-tooltip:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-slate-900 text-white text-xs rounded-lg shadow-xl transition-all duration-300 z-50 pointer-events-none text-center">
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-6 border-transparent border-t-slate-900"></div>
                            {namaPenyelenggara}
                          </div>
                        </div>
                      </div>

                      {/* Lokasi */}
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 p-2 bg-blue-50 text-[#1A73E8] rounded-xl">
                          <MapPin className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex flex-col relative group/lok-tooltip">
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Lokasi</span>
                          <span className="text-[13px] font-bold text-slate-700 leading-tight line-clamp-1">{event.location || 'Semarang'}</span>
                          {/* Tooltip */}
                          <div className="invisible opacity-0 group-hover/lok-tooltip:visible group-hover/lok-tooltip:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-slate-900 text-white text-xs rounded-lg shadow-xl transition-all duration-300 z-50 pointer-events-none text-center">
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-6 border-transparent border-t-slate-900"></div>
                            {event.location || 'Semarang'}
                          </div>
                        </div>
                      </div>

                      {/* Pelaksanaan */}
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 p-2 bg-blue-50 text-[#1A73E8] rounded-xl">
                          <Calendar className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex flex-col relative group/pel-tooltip">
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Pelaksanaan</span>
                          <span className="text-[13px] font-bold text-slate-700 leading-tight line-clamp-1">{pelaksanaan}</span>
                          {/* Tooltip */}
                          <div className="invisible opacity-0 group-hover/pel-tooltip:visible group-hover/pel-tooltip:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-slate-900 text-white text-xs rounded-lg shadow-xl transition-all duration-300 z-50 pointer-events-none text-center">
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-6 border-transparent border-t-slate-900"></div>
                            {pelaksanaan}
                          </div>
                        </div>
                      </div>

                      {/* Jumlah Lomba */}
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 p-2 bg-blue-50 text-[#1A73E8] rounded-xl">
                          <List className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Jumlah Lomba</span>
                          <span className="text-[13px] font-bold text-slate-700 leading-tight">{jumlahLomba} Lomba</span>
                        </div>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-slate-100 mb-6"></div>

                    <Link 
                      href={`/event/${event.event_id}`} 
                      className="block w-full text-center bg-[#1A73E8] hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5 active:translate-y-0 text-sm"
                    >
                      Detail Event
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}