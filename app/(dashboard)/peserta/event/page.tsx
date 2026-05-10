"use client"; // WAJIB ADA di paling atas untuk menggunakan state (interaktivitas)

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link'; // <-- INI BARU DITAMBAHKAN
import { ChevronDown, Menu, Home, Flag, Gift, SearchX } from 'lucide-react';

export default function PesertaEventPage() {
  // Dummy data event (ditambah status dan createdAt untuk keperluan fitur filter)
  const initialEvents = [
    {
      id: 1,
      organizer: 'Independent',
      title: 'HACKATON #YR2026',
      details: '4 Jenis Lomba • 1 Januari - 3 Januari 2027',
      status: 'Aktif',
      createdAt: '2026-05-10T10:00:00Z', // Data terbaru
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop',
    },
    {
      id: 2,
      organizer: 'Polythecnic Computer Club',
      title: 'Texcomfest "Technologia" 2027',
      details: '10 Jenis Lomba • 1 Januari - 3 Januari 2027',
      status: 'Aktif',
      createdAt: '2026-04-15T10:00:00Z', // Agak lama
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop',
    },
    {
      id: 3,
      organizer: 'ALLMIND',
      title: 'Rubiconian Bloodsport',
      details: '5 Jenis Lomba • 1 Januari - 3 Januari 2027',
      status: 'Selesai',
      createdAt: '2026-01-20T10:00:00Z', // Paling lama
      image: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2000&auto=format&fit=crop',
    },
  ];

  // STATE UNTUK FILTER & SEARCH
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [sortOrder, setSortOrder] = useState('Urutkan : Terbaru');

  // LOGIKA PENCARIAN, FILTER, DAN PENGURUTAN
  const filteredAndSortedEvents = useMemo(() => {
    let result = [...initialEvents];

    // 1. Logika Pencarian Teks (Cari berdasarkan judul atau penyelenggara)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (event) =>
          event.title.toLowerCase().includes(query) ||
          event.organizer.toLowerCase().includes(query)
      );
    }

    // 2. Logika Filter Status
    if (statusFilter !== 'Semua Status') {
      result = result.filter((event) => event.status === statusFilter);
    }

    // 3. Logika Pengurutan (Sorting)
    result.sort((a, b) => {
      if (sortOrder === 'A-Z') {
        return a.title.localeCompare(b.title); // Urut Abjad
      } else if (sortOrder === 'Terlama') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(); // Urut Tanggal Lama
      } else {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); // Urut Tanggal Baru (Default)
      }
    });

    return result;
  }, [searchQuery, statusFilter, sortOrder]); // Akan dihitung ulang setiap state ini berubah

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col font-sans">
      
      {/* --- NAVBAR ATAS --- */}
      <header className="h-[72px] flex items-center justify-between px-6 w-full z-10">
        <div className="flex items-center gap-6">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <Menu className="h-6 w-6" />
          </button>
          {/* Logo ARKA Asli */}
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
            
            <div className="mb-10">
              <h1 className="text-3xl font-extrabold text-[#1a73e8] mb-2 tracking-tight">
                Event yang Anda Ikuti
              </h1>
              <p className="text-gray-800 font-medium text-sm">
                Cek Lomba dan Event apa saja yang sedang anda Ikuti
              </p>
            </div>

            {/* --- FILTER & SEARCH SECTION --- */}
            <div className="flex flex-col md:flex-row items-center justify-between border border-gray-300 rounded-lg overflow-hidden mb-10 bg-white focus-within:ring-1 focus-within:ring-[#1a73e8] transition-shadow">
              
              {/* INPUT SEARCH */}
              <div className="flex items-center flex-grow w-full px-5 py-3.5">
                <input
                  type="text"
                  placeholder="Cari Event, Lomba, atau Kejuaraan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)} // Menyimpan ketikan ke state
                  className="w-full outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400"
                />
              </div>

              <div className="hidden md:block w-px h-6 bg-gray-300 mx-2"></div>

              {/* DROPDOWN STATUS */}
              <div className="flex items-center px-5 py-3.5 border-t md:border-t-0 md:border-l border-gray-200 w-full md:w-auto cursor-pointer hover:bg-gray-50 min-w-[160px]">
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)} // Menyimpan pilihan status
                  className="bg-transparent outline-none text-sm text-gray-700 font-medium cursor-pointer appearance-none pr-8 w-full"
                >
                  <option value="Semua Status">Semua Status</option>
                  <option value="Aktif">Aktif</option>
                  <option value="Selesai">Selesai</option>
                </select>
                <ChevronDown className="h-4 w-4 text-gray-500 absolute right-5 md:relative md:right-0 md:ml-[-20px] pointer-events-none" />
              </div>

              <div className="hidden md:block w-px h-6 bg-gray-300 mx-2"></div>

              {/* DROPDOWN URUTKAN */}
              <div className="flex items-center px-5 py-3.5 border-t md:border-t-0 md:border-l border-gray-200 w-full md:w-auto cursor-pointer hover:bg-gray-50 min-w-[180px]">
                <select 
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)} // Menyimpan pilihan urutan
                  className="bg-transparent outline-none text-sm text-gray-700 font-medium cursor-pointer appearance-none pr-8 w-full"
                >
                  <option value="Urutkan : Terbaru">Urutkan : Terbaru</option>
                  <option value="Terlama">Terlama</option>
                  <option value="A-Z">A-Z</option>
                </select>
                <ChevronDown className="h-4 w-4 text-gray-500 absolute right-5 md:relative md:right-0 md:ml-[-20px] pointer-events-none" />
              </div>
            </div>

            {/* --- EVENT BANNER LIST --- */}
            <div className="flex flex-col gap-6">
              {filteredAndSortedEvents.length > 0 ? (
                filteredAndSortedEvents.map((event) => (
                  // BUNGKUS DENGAN LINK DI SINI
                  <Link 
                    key={event.id} 
                    href={`/peserta/event/${event.id}`}
                    className="block w-full"
                  >
                    <div 
                      className="relative w-full h-[220px] rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
                    >
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
                      <div className="absolute inset-0 p-10 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-gray-300 text-sm font-semibold tracking-wide">
                            {event.organizer}
                          </p>
                          {/* Tanda status kecil di sebelah penyelenggara */}
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${event.status === 'Aktif' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/30 text-gray-300'}`}>
                            {event.status}
                          </span>
                        </div>
                        <h2 className="text-white text-3xl font-extrabold tracking-tight mb-2 group-hover:text-blue-100 transition-colors">
                          {event.title}
                        </h2>
                        <p className="text-gray-300 text-sm font-medium">
                          {event.details}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                /* Tampilan kalau event tidak ditemukan dari hasil pencarian */
                <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl border border-gray-200 border-dashed">
                  <SearchX className="h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-700 mb-1">Event Tidak Ditemukan</h3>
                  <p className="text-sm text-gray-500">Coba gunakan kata kunci atau status yang berbeda.</p>
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}