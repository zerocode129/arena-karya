import React from 'react';
import Image from 'next/image';
import Link from 'next/link'; // <-- TAMBAHAN: Import komponen Link dari Next.js
import { Search, Filter, User, MapPin, Calendar, List, Banknote } from 'lucide-react';

export default function EventPage() {
  // Data dummy mengarah ke gambar lokal di folder public
  const events = [
    {
      id: 1,
      title: 'Hackaton New Year+',
      description: 'Hackaton adalah kompetisi untuk para Hacker',
      organizer: 'PT. HackIT',
      location: 'Semarang',
      date: '26 Maret - 27 Maret 2026',
      competitionCount: 5,
      fee: 'Rp 0',
      imageUrl: '/hackathon.png',
    },
    {
      id: 2,
      title: 'Hackaton New Year+',
      description: 'Hackaton adalah kompetisi untuk para Hacker',
      organizer: 'PT. HackIT',
      location: 'Semarang',
      date: '26 Maret - 27 Maret 2026',
      competitionCount: 5,
      fee: 'Rp 0',
      imageUrl: '/hackathon1.png',
    },
  ];

  return (
    // Mengurangi padding-top (pt) agar jarak dengan navbar bawaan tidak terlalu jauh
    <main className="min-h-screen bg-white text-gray-900 pb-20 pt-8">
      
      {/* --- SECTION: PENCARIAN EVENT --- */}
      <section className="flex flex-col items-center pb-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold mb-2 text-[#1a202c]">Cari Event</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          Cari event yang sedang berlangsung di Arena karya
        </p>
        
        {/* Search Bar */}
        <div className="relative w-full max-w-3xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[#4285F4]" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-12 py-3 border border-gray-300 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4285F4] focus:border-transparent transition-all shadow-sm"
            placeholder="Hackaton"
          />
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <Filter className="h-5 w-5 text-[#4285F4]" />
          </div>
        </div>
      </section>

      {/* --- SECTION: LIST EVENT --- */}
      <section className="max-w-6xl mx-auto px-4 mt-4">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold mb-2 text-[#1a202c]">Event Berlangsung</h2>
          <p className="text-gray-500 text-lg">
            Jelajahi Event Arena Karya yang sedang berlangsung, dan jangan lewatkan kesempatan untuk meraih juara!
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white border border-[#bed3f3] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              
              {/* 
                PERBAIKAN GAMBAR:
                - Menghapus class h-64 dan object-cover
                - Menggunakan w-full dan h-auto agar gambar merentang sesuai lebar card
                  namun tingginya menyesuaikan rasio asli gambar (tidak terpotong).
                - Menambahkan background gelap opsional jika poster memiliki area kosong.
              */}
              <div className="w-full relative bg-[#1c122b]"> 
                <Image 
                  src={event.imageUrl} 
                  alt={event.title} 
                  width={800} 
                  height={800} 
                  className="w-full h-auto object-contain"
                  priority={event.id === 1}
                />
              </div>

              {/* Konten Card (Diberi flex-grow agar tinggi card bisa seragam jika teksnya berbeda panjang) */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-1 text-[#1a202c]">{event.title}</h3>
                <p className="text-gray-500 mb-6">{event.description}</p>

                {/* Info List */}
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-start">
                    <User className="h-6 w-6 mr-3 text-gray-800 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Penyelenggara</p>
                      <p className="font-semibold text-sm">{event.organizer}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 mr-3 text-gray-800 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Lokasi</p>
                      <p className="font-semibold text-sm">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Calendar className="h-6 w-6 mr-3 text-gray-800 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Pelaksanaan</p>
                      <p className="font-semibold text-sm">{event.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <List className="h-6 w-6 mr-3 text-gray-800 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Jumlah Lomba</p>
                      <p className="font-semibold text-sm">{event.competitionCount}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Banknote className="h-6 w-6 mr-3 text-gray-800 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Biaya Pendaftaran</p>
                      <p className="font-semibold text-sm">{event.fee}</p>
                    </div>
                  </div>
                </div>

                {/* --- PERBAIKAN: Tombol Aksi Diubah Menjadi Komponen Link --- */}
                <Link 
                  href={`/event/${event.id}`} 
                  className="block w-full text-center bg-[#4285F4] hover:bg-[#3367d6] text-white font-semibold py-3 rounded-xl transition-colors mt-auto"
                >
                  Detail Event
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}