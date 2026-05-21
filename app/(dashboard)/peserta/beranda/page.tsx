import React from 'react';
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

export default function EventDashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-plex">
      {/* MAIN CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-6 md:p-8 space-y-8">
        
        {/* HERO BANNER */}
        <section className="bg-primary rounded-xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
          {/* Efek dekorasi background simpel mirip garis-garis di desain */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.3) 50%, transparent 52%)', backgroundSize: '2rem 2rem' }}></div>
          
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
          <EventCard />
          <EventCard />
        </section>

      </main>
    </div>
  );
}

{/* REUSABLE EVENT CARD COMPONENT */}
function EventCard({ eventId = "YR2234455" }: { eventId?: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-padded-white overflow-hidden flex flex-col md:flex-row transition-shadow hover:shadow-md">
      
      {/* ... (Bagian Gambar Thumbnail Tetap Sama) ... */}
      <div className="w-full md:w-[300px] min-h-[220px] bg-gradient-to-br from-primary to-blue-900 relative">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.4) 0%, transparent 50%)' }}></div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex flex-col space-y-4">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2 items-center">
              {/* ... (Bagian Badge Berlangsung & Kategori Tetap Sama) ... */}
              <span className="px-3 py-1 text-xs font-semibold text-arka-green bg-green-50 rounded-sm border border-green-200 flex items-center shadow-sm">
                <span className="w-2 h-2 rounded-full bg-arka-green mr-2 animate-pulse"></span>
                Berlangsung <span className="mx-2 text-green-300">|</span> Berakhir dalam 1 hari
              </span>
              <span className="px-3 py-1 text-xs font-semibold text-yellow-800 bg-accent/90 rounded-sm flex items-center shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 mr-1.5" />
                Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas
              </span>
            </div>
            
            {/* INI BAGIAN YANG BERUBAH: <button> menjadi <Link> */}
            {/* Arahkan href ke struktur folder dinamis yang kita bahas sebelumnya */}
            <Link 
  href={`/peserta/beranda/detail_event/${eventId}`} // Tambahkan /beranda di depannya
  className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-md transition-colors flex items-center gap-1 font-sans shadow-sm whitespace-nowrap"
>
  Lihat Detail <ChevronRight className="w-4 h-4 ml-1" />
</Link>
          </div>

          {/* ... (Sisa kode Title, Deskripsi, dan Grid Meta Info tetap sama persis) ... */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold font-sans text-foreground mb-2">
              Hackaton #{eventId}
            </h3>
            <p className="text-sm font-plex text-default-gray leading-relaxed line-clamp-2 max-w-4xl">
              Linux Mint is an operating system for desktop and laptop computers...
            </p>
          </div>
          
          {/* ... */}
        </div>
      </div>
    </div>
  );
}