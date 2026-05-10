"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, Home, Gift, ChevronLeft, Search, Flag, SearchX } from 'lucide-react';

export default function DetailEventPage() {
  // 1. Data Dummy Lomba
  const initialLomba = [
    { id: 1, title: '#C4 - 621 NEXT Piloting Tournament', type: 'Tim' },
    { id: 2, title: 'Capture the Flag kalangan Kuliah', type: 'Individu' },
    { id: 3, title: 'Lomba UI/UX Design Nasional', type: 'Tim / Individu' },
    { id: 4, title: 'Competitive Programming', type: 'Individu' },
    { id: 5, title: 'Ideation & Business Pitch', type: 'Tim' },
  ];

  // 2. State untuk Search
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Logika Filter Pencarian
  const filteredLomba = useMemo(() => {
    if (!searchQuery) return initialLomba;
    
    const query = searchQuery.toLowerCase();
    return initialLomba.filter(
      (lomba) =>
        lomba.title.toLowerCase().includes(query) ||
        lomba.type.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col font-sans">
      
      {/* --- NAVBAR ATAS --- */}
      <header className="h-[72px] flex items-center justify-between px-6 w-full z-10">
        <div className="flex items-center gap-6">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center">
            <Image 
              src="/logo/arka_blue.png" 
              alt="Logo ARKA" 
              width={100} 
              height={35} 
              className="object-contain w-auto h-8" 
              priority 
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity">
          <span className="text-sm font-semibold text-gray-700 hidden md:block">
            Yosan Sonjaya
          </span>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <Image 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" 
              alt="Profile" 
              width={40} 
              height={40} 
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* --- SIDEBAR KIRI --- */}
        <aside className="w-[80px] flex flex-col items-center py-8 gap-8 hidden md:flex z-0">
          <Home className="h-6 w-6 text-gray-400 hover:text-[#1a73e8] cursor-pointer transition-colors" />
          
          <div className="bg-[#1a73e8] p-3 rounded-2xl cursor-pointer shadow-md shadow-blue-200/50">
            <Flag className="h-6 w-6 text-white" />
          </div>

          <div className="mt-auto">
            <Gift className="h-6 w-6 text-gray-400 hover:text-gray-800 cursor-pointer transition-colors" />
          </div>
        </aside>

        {/* --- KONTEN UTAMA --- */}
        <main className="flex-1 bg-white md:rounded-tl-[2.5rem] shadow-sm overflow-y-auto p-6 md:px-10 md:py-10">
          <div className="w-full mx-auto">
            
            {/* TOMBOL KEMBALI */}
            <Link 
              href="/peserta/event" 
              className="inline-flex items-center gap-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white px-5 py-2 rounded-full text-sm font-semibold mb-8 transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
              Kembali
            </Link>

            {/* BANNER EVENT DETAIL (Disesuaikan dengan style Page Utama) */}
            <div className="relative w-full h-[220px] rounded-2xl overflow-hidden mb-12 shadow-sm border border-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop"
                alt="Banner Event"
                fill
                className="object-cover"
              />
              {/* Overlay Gradasi Hitam Sama Persis dengan Halaman Utama */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
              
              <div className="absolute inset-0 p-10 flex flex-col justify-center">
                <p className="text-gray-300 text-sm font-semibold tracking-wide mb-2 uppercase">Independent</p>
                <h2 className="text-white text-3xl font-extrabold tracking-tight mb-2">HACKATON #YR2026</h2>
                <p className="text-gray-300 text-sm font-medium">4 Jenis Lomba • 1 Januari - 3 Januari 2027</p>
              </div>
            </div>

            {/* GRID LAYOUT: Pencarian Kiri, Daftar Lomba Kanan */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Kolom Kiri: Fitur Search */}
              <div className="lg:col-span-4 lg:border-r border-gray-200 lg:pr-10 flex flex-col">
                <div className="flex w-full h-[45px] shadow-sm">
                  <input 
                    type="text" 
                    placeholder="Cari Lomba..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-l-lg px-4 text-sm outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-all"
                  />
                  <button className="bg-[#1a73e8] hover:bg-[#1557b0] transition-colors w-[55px] rounded-r-lg flex items-center justify-center">
                    <Search className="text-white h-5 w-5" />
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 mt-4 leading-relaxed text-justify">
                  Search jenis-jenis Lomba yang sedang anda jalani. Sekarang, laman ini hanya menampilkan Lomba yang anda daftar dan tidak menampilkan lomba lainnya.
                </p>
              </div>

              {/* Kolom Kanan: Menampilkan Hasil List Lomba */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                {filteredLomba.length > 0 ? (
                  filteredLomba.map((lomba) => (
                    <div 
                      key={lomba.id} 
                      className="bg-[#f8f9fa] border border-gray-100 p-5 rounded-2xl flex items-center gap-5 hover:shadow-md transition-shadow cursor-pointer group"
                    >
                      {/* Ikon Lomba */}
                      <div className="bg-white p-2.5 rounded-xl shadow-sm border border-gray-200 group-hover:border-[#1a73e8] transition-colors">
                         <Flag className="h-6 w-6 text-gray-800" />
                      </div>
                      
                      {/* Teks Lomba */}
                      <div className="flex flex-col">
                        <h4 className="text-base font-bold text-gray-900 mb-1">{lomba.title}</h4>
                        <p className="text-xs text-gray-600 font-medium uppercase tracking-wider">{lomba.type}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-2xl border border-gray-200 border-dashed">
                    <SearchX className="h-10 w-10 text-gray-400 mb-3" />
                    <h3 className="text-sm font-bold text-gray-600">Lomba tidak ditemukan</h3>
                  </div>
                )}
              </div>

            </div>

          </div>
        </main>
      </div>
    </div>
  );
}