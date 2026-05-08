import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Flag } from 'lucide-react';

export default function EventDetailPage() {
  // Dummy data untuk timeline lomba
  const schedules = [
    {
      date: '26 Maret 2026',
      events: [
        { title: '#C4 - 621 NEXT Piloting Tournament', type: 'Tim' },
        { title: 'Capture the Flag kalangan Kuliah', type: 'Individu' },
      ],
    },
    {
      date: '27 Maret 2026',
      events: [
        { title: 'Capture the Flag kalangan Kuliah (Finalis)', type: 'Individu' },
        { title: 'Lomba UI/UX kalangan SMP SMA', type: 'Tim / Individu' },
        { title: 'Tadarusan sak Polines', type: 'Tim / Individu' },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f7fc] pb-20">
      <div className="max-w-6xl mx-auto px-4 pt-8">
        
        {/* Tombol Kembali (Berfungsi untuk kembali ke list event) */}
        <Link 
          href="/event" 
          className="inline-flex items-center gap-2 bg-[#4285F4] hover:bg-[#3367d6] text-white font-medium px-4 py-2 rounded-lg transition-colors mb-8 shadow-sm"
        >
          <ChevronLeft className="h-5 w-5" />
          Kembali
        </Link>

        {/* --- SECTION ATAS: POSTER & DESKRIPSI --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Kolom Kiri: Poster */}
          <div className="lg:col-span-5">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
              {/* Pastikan gambar hackathon.png ini ada di dalam folder public/ */}
              <Image 
                src="/hackathon.png" 
                alt="Hackathon Poster" 
                width={800} 
                height={1000} 
                className="w-full h-auto rounded-xl object-contain"
                priority
              />
            </div>
          </div>

          {/* Kolom Kanan: Detail & Aksi */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Card Info Utama */}
            <div className="bg-white p-6 rounded-2xl border border-[#bed3f3] shadow-sm">
              <p className="text-[#4285F4] font-semibold text-lg mb-1">Polythecnic Computer Club</p>
              <h1 className="text-4xl font-extrabold text-[#4285F4] mb-3">Hackaton New Year+</h1>
              <div className="flex flex-wrap items-center text-sm text-[#4285F4] font-medium gap-2">
                <span>5 Jenis Lomba</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]"></span>
                <span>26 Maret 2026 - 27 Maret 2026</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]"></span>
                <span>Gratis</span>
              </div>
            </div>

            {/* Card Deskripsi */}
            <div className="bg-white p-6 rounded-2xl border border-[#bed3f3] shadow-sm flex-grow">
              <h2 className="text-xl font-bold mb-3 text-gray-900">Deskripsi</h2>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Event Hackaton New Year+ adalah Event yang diadakan oleh Polythecnic Computer Club yang bertujuan untuk mengasah kemampuan para peserta dengan lomba dan kompetisi Ethical Hacking, dll. terdapat 5 Jenis lomba yang bisa peserta ikuti.
              </p>
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-col gap-3">
              <button className="w-full bg-[#4285F4] hover:bg-[#3367d6] text-white font-bold py-3.5 rounded-xl shadow-sm transition-colors">
                Daftar Event
              </button>
              <button className="w-full bg-[#fbbc05] hover:bg-[#e0a800] text-white font-bold py-3.5 rounded-xl shadow-sm transition-colors">
                Lihat Petunjuk Teknis
              </button>
            </div>
          </div>
        </div>

        {/* --- SECTION BAWAH: TIMELINE / JADWAL --- */}
        <div className="max-w-4xl">
          {schedules.map((schedule, idx) => (
            <div key={idx} className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{schedule.date}</h3>
              
              <div className="flex flex-col gap-3">
                {schedule.events.map((item, itemIdx) => (
                  <div key={itemIdx} className="bg-white p-4 lg:p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <Flag className="h-6 w-6 text-gray-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-medium">{item.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
