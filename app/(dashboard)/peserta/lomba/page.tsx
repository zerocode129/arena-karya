"use client";

import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Radio, 
  GraduationCap, 
  User, 
  ChevronRight, 
  UserCircle, 
  Trophy, 
  Flag, 
  Users, 
  Banknote, 
  CalendarDays 
} from 'lucide-react';

export default function ParticipantCompetitionPage() {
  // 1. STATE UNTUK SEARCH DAN FILTER
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTahap, setFilterTahap] = useState('Semua');
  const [sortOrder, setSortOrder] = useState('Terbaru');

  // 2. DUMMY DATA
  const daftarLomba = [
    {
      id: 1,
      statusAktif: 'Berlangsung',
      waktuSisa: 'Berakhir dalam 1 hari',
      tagsKategori: 'Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas/Politeknik',
      sisaTim: 'Sisa 3/12 Tim',
      title: 'Lomba UI/UX Website',
      description: "Linux Mint is an operating system for desktop and laptop computers. It is designed to work 'out of the box' and comes fully equipped with the apps most people need.",
      penyelenggara: 'Politeknik Negeri Semarang',
      event: 'Hackaton #YR2234455',
      tahap: 'Penyisihan',
      ketentuan: 'Tim (Max 3 Orang)',
      biaya: 'Rp100.000',
      dateRange: '17 Mei 2026 - 18 Mei 2026',
      statusPembayaran: 'Lunas'
    },
    {
      id: 2,
      statusAktif: 'Berlangsung',
      waktuSisa: 'Berakhir dalam 1 hari',
      tagsKategori: 'Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas/Politeknik',
      sisaTim: 'Sisa 3/12 Tim',
      title: 'Lomba Pemrograman AI',
      description: "Kompetisi membuat model Machine Learning untuk menyelesaikan permasalahan dataset dari industri kesehatan.",
      penyelenggara: 'Universitas Indonesia',
      event: 'AI Innovation Challenge',
      tahap: 'Penyisihan',
      ketentuan: 'Tim (Max 3 Orang)',
      biaya: 'Rp150.000',
      dateRange: '20 Mei 2026 - 22 Mei 2026',
      statusPembayaran: 'Lunas'
    },
    {
      id: 3,
      statusAktif: 'Berlangsung',
      waktuSisa: 'Berakhir dalam 1 hari',
      tagsKategori: 'Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas/Politeknik',
      sisaTim: 'Sisa 3/12 Tim',
      title: 'Lomba Keamanan Siber',
      description: "Capture The Flag (CTF) competition for university students and general public to test their cybersecurity skills.",
      penyelenggara: 'Institut Teknologi Bandung',
      event: 'Cyber Security League',
      tahap: 'Pendaftaran',
      ketentuan: 'Tim (Max 3 Orang)',
      biaya: 'Rp100.000',
      dateRange: '01 Juni 2026 - 05 Juni 2026',
      statusPembayaran: 'Menunggu Pembayaran'
    }
  ];

  // 3. LOGIKA FILTERING & SORTING
  const filteredAndSortedLomba = daftarLomba
    .filter((lomba) => {
      const matchesSearch = 
        lomba.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lomba.penyelenggara.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTahap = filterTahap === 'Semua' || lomba.tahap === filterTahap;

      return matchesSearch && matchesTahap;
    })
    .sort((a, b) => {
      if (sortOrder === 'Terbaru') {
        return b.id - a.id; 
      } else {
        return a.id - b.id; 
      }
    });

  return (
    <div className="w-full bg-white text-foreground">
      
      {/* JURUS ULTIMATE: Memaksa scrollbar hilang lewat tag style yang disuntikkan langsung ke halaman ini */}
      <style>{`
        ::-webkit-scrollbar {
          display: none !important;
        }
        * {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }
      `}</style>

      {/* --- BANNER HEADER --- */}
      <div className="bg-[#1A73E8] rounded-xl p-6 md:p-8 mb-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
        
        <div className="absolute inset-0 z-0 bg-[url('/images/bg.png')] bg-cover bg-center pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col mb-4">
          <div className="flex items-center gap-3 mb-1">
            <Flag className="h-6 w-6 text-white" />
            <h1 className="text-2xl font-bold text-white tracking-wide">Lomba yang Diikuti</h1>
          </div>
          <p className="text-white/80 text-sm ml-9">Lihat dan Jelajahi Lomba mana saja yang anda Ikuti</p>
        </div>

        {/* --- SEARCH & FILTER BAR --- */}
        <div className="relative z-10 flex flex-col md:flex-row gap-3 mt-auto">
          
          <div className="flex-1 flex items-center bg-white rounded-md px-3 py-2 shadow-sm border border-transparent focus-within:border-primary transition-colors">
            <Search className="h-4 w-4 text-default-gray mr-2" />
            <input 
              type="text" 
              placeholder="Telusuri Event atau Penyelenggara..."
              className="w-full bg-transparent outline-none text-sm text-foreground placeholder-default-gray"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-3">
            <div className="flex items-center bg-white rounded-md px-3 py-2 shadow-sm cursor-pointer border border-padded-white hover:bg-gray-50 transition-colors relative">
              <Filter className="h-4 w-4 text-default-gray mr-2" />
              <select 
                className="bg-transparent outline-none text-sm text-foreground appearance-none pr-6 cursor-pointer relative z-10"
                value={filterTahap}
                onChange={(e) => setFilterTahap(e.target.value)}
              >
                <option value="Semua">Semua Tahap</option>
                <option value="Pendaftaran">Pendaftaran</option>
                <option value="Penyisihan">Penyisihan</option>
              </select>
              <ChevronDown className="h-4 w-4 text-default-gray absolute right-3 z-0 pointer-events-none" />
            </div>
            
            <div className="flex items-center bg-white rounded-md px-3 py-2 shadow-sm cursor-pointer border border-padded-white hover:bg-gray-50 transition-colors relative">
              <select 
                className="bg-transparent outline-none text-sm text-foreground appearance-none pr-6 cursor-pointer relative z-10"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="Terbaru">Terbaru</option>
                <option value="Terlama">Terlama</option>
              </select>
              <ChevronDown className="h-4 w-4 text-default-gray absolute right-3 z-0 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* --- LIST KARTU LOMBA --- */}
      <div className="flex flex-col gap-5 pb-10">
        
        {filteredAndSortedLomba.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <Search className="h-10 w-10 text-gray-400 mb-3" />
            <h3 className="text-lg font-bold text-gray-700">Lomba tidak ditemukan</h3>
            <p className="text-sm text-gray-500">Coba ubah kata kunci atau filter pencarian Anda.</p>
          </div>
        ) : (
          filteredAndSortedLomba.map((lomba) => (
            <div key={lomba.id} className="bg-white border border-padded-white rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2 duration-300">
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-[#CCFFC5] text-arka-green text-[12px] font-normal px-3 py-1.5 rounded-md">
                    <Radio className="h-4 w-4" /> 
                    <span>{lomba.statusAktif}</span>
                    <span className="w-[1px] h-3 bg-arka-green mx-1"></span>
                    <span>{lomba.waktuSisa}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 bg-[rgba(244,180,0,0.49)] text-[#2A2A2A] text-[12px] font-normal px-3 py-1.5 rounded-md">
                    <GraduationCap className="h-4 w-4" /> {lomba.tagsKategori}
                  </div>

                  <div className="flex items-center gap-1.5 bg-[#C9E0FF] text-primary text-[12px] font-normal px-3 py-1.5 rounded-md">
                    <User className="h-4 w-4" /> {lomba.sisaTim}
                  </div>
                </div>

                <button className="bg-primary hover:bg-primary-hover text-white px-5 py-1.5 rounded-lg text-[15px] font-semibold flex items-center gap-1 transition-colors shrink-0">
                  Detail <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <h3 className="text-[20px] font-bold text-[#2A2A2A] mb-1.5">{lomba.title}</h3>
              <p className="text-[16px] text-[#777777] mb-6 leading-relaxed max-w-5xl">{lomba.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-default-gray/70">
                    <UserCircle className="h-4 w-4" />
                    <span className="text-[16px] font-normal text-[#777777]">Penyelenggara</span>
                  </div>
                  <span className="text-[16px] font-medium text-[#2A2A2A]">{lomba.penyelenggara}</span>
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-default-gray/70">
                    <Trophy className="h-4 w-4" />
                    <span className="text-[16px] font-normal text-[#777777]">Event</span>
                  </div>
                  <span className="text-[16px] font-medium text-[#2A2A2A]">{lomba.event}</span>
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-default-gray/70">
                    <Flag className="h-4 w-4" />
                    <span className="text-[16px] font-normal text-[#777777]">Tahap</span>
                  </div>
                  <span className="text-[16px] font-medium text-[#2A2A2A]">{lomba.tahap}</span>
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-default-gray/70">
                    <Users className="h-4 w-4" />
                    <span className="text-[16px] font-normal text-[#777777]">Ketentuan Peserta</span>
                  </div>
                  <span className="text-[16px] font-medium text-[#2A2A2A]">{lomba.ketentuan}</span>
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-default-gray/70">
                    <Banknote className="h-4 w-4" />
                    <span className="text-[16px] font-normal text-[#777777]">Biaya</span>
                  </div>
                  <span className="text-[16px] font-medium text-[#2A2A2A]">{lomba.biaya}</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between border-t border-padded-white pt-4 mt-2">
                <div className="flex items-center gap-2 text-[#2A2A2A]">
                  <div className="bg-[#C9E0FF] p-1.5 rounded-md">
                    <CalendarDays className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-[16px] font-medium">{lomba.dateRange}</span>
                </div>
                
                {lomba.statusPembayaran === 'Menunggu Pembayaran' && (
                  <div className="mt-4 md:mt-0 bg-[rgba(255,213,0,0.2)] text-accent text-[15px] font-semibold px-4 py-2 rounded-lg">
                    Menunggu Pembayaran
                  </div>
                )}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}