import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, User, MapPin, Calendar, List, Banknote } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default async function EventPage() {
  // Mengambil data dari tabel 'events'
  // Dan menyaring (filter) agar yang berstatus 'draft' tidak ikut terambil
  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .neq('status', 'draft') // <--- INI KUNCI RAHASIANYA!
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Gagal load data:", error.message);
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 pb-20 pt-8">
      {/* Search Section */}
      <section className="flex flex-col items-center pb-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold mb-2">Cari Event</h1>
        <div className="relative w-full max-w-3xl mt-6">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-[#4285F4]" />
          <input
            type="text"
            className="block w-full pl-12 pr-12 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#4285F4] outline-none"
            placeholder="Cari Hackathon..."
          />
        </div>
      </section>

      {/* Grid List Event */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events?.map((event) => (
            <div key={event.event_id} className="bg-white border border-[#bed3f3] rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all hover:shadow-md">
              
              {/* Bagian Gambar (Hanya logika src yang diubah untuk mengatasi error DB) */}
              <div className="w-full relative bg-[#1c122b]"> 
                <Image 
                  src={event.poster?.startsWith('/') || event.poster?.startsWith('http') ? event.poster : '/hackathon.png'} 
                  alt={event.event_name || 'Poster Event'} 
                  width={800} 
                  height={800} 
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Konten */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-1">{event.event_name}</h3>
                <p className="text-gray-500 mb-6 line-clamp-2">{event.description}</p>

                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-center text-sm">
                    <MapPin className="h-5 w-5 mr-3 text-blue-500" />
                    <span>{event.location || 'Lokasi TBA'}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Calendar className="h-5 w-5 mr-3 text-blue-500" />
                    <span>{event.start_date || 'Tanggal TBA'}</span>
                  </div>
                </div>

                <Link 
                  href={`/event/${event.event_id}`} 
                  className="block w-full text-center bg-[#4285F4] hover:bg-[#3367d6] text-white font-semibold py-3 rounded-xl transition-colors"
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