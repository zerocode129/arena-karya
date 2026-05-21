import React from 'react';
import { 
  ChevronLeft, 
  Calendar, 
  User, 
  MapPin, 
  Trophy, 
  Flag, 
  GraduationCap, 
  Users, 
  FileText,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function EventDetailPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-plex">
      
      {/* HEADER */}
      <header className="flex justify-between items-center py-4 px-8 bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm hidden md:flex">
        <div className="w-full h-8 bg-gray-100 rounded animate-pulse opacity-50"></div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        
        {/* BACK BUTTON */}
        <div>
          <Link href="/beranda" className="inline-flex items-center text-sm font-sans font-medium text-default-gray hover:text-primary transition-colors cursor-pointer">
            <ChevronLeft className="w-4 h-4 mr-1" /> Kembali
          </Link>
        </div>

        {/* HERO HEADER */}
        <section className="bg-white rounded-xl border border-padded-white shadow-sm overflow-hidden flex flex-col">
          <div className="w-full h-48 md:h-64 bg-primary relative">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 0%, transparent 60%)', backgroundSize: '100% 100%' }}></div>
             <div className="absolute inset-0 opacity-30 border-[1px] border-white rounded-full w-[150%] h-[200%] top-[-50%] left-[-25%]"></div>
          </div>
          
          <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-sans text-foreground mb-2">Hackaton #YR2234455</h1>
              <div className="flex items-center text-sm font-bold font-sans text-default-gray">
                <div className="w-6 h-6 rounded bg-blue-50 text-primary flex items-center justify-center mr-2">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                17 Mei 2026 - 18 Mei 2026
              </div>
            </div>
            <button className="w-full md:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-2.5 rounded-md font-sans font-medium transition-colors shadow-sm">
              Daftar Sekarang
            </button>
          </div>
        </section>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* KIRI - KONTEN UTAMA */}
          <div className="lg:col-span-2 space-y-6">
            
            <section className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <h2 className="text-lg font-bold font-sans mb-2">Deskripsi Event</h2>
              <p className="text-sm font-plex text-default-gray leading-relaxed mb-6">
                Event Hackaton New Year+ adalah Event yang diadakan oleh Polytechnic Computer Club yang bertujuan untuk mengasah kemampuan para peserta dengan lomba dan kompetisi Ethical Hacking, dll. terdapat 5 Jenis lomba yang bisa peserta ikuti
              </p>

              <h2 className="text-lg font-bold font-sans mb-4">Informasi Event</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-2">
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><User className="w-3.5 h-3.5" /> Penyelenggara</p>
                  <p className="text-sm font-medium text-foreground font-sans">Politeknik Negeri Semarang</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><MapPin className="w-3.5 h-3.5" /> Lokasi</p>
                  <p className="text-sm font-medium text-foreground font-sans">Jl. Samaritan Pejuang, RT4/RW3</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><Trophy className="w-3.5 h-3.5" /> Jumlah Lomba</p>
                  <p className="text-sm font-medium text-foreground font-sans">5 Jenis Lomba</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><Flag className="w-3.5 h-3.5" /> Multi Lomba</p>
                  <p className="text-sm font-medium text-foreground font-sans">Ya</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-4 px-1">
                <h2 className="text-lg font-bold font-sans">Daftar Lomba</h2>
                <span className="text-sm text-default-gray font-plex">3 Jenis Lomba</span>
              </div>
              
              <div className="space-y-4">
                {/* Melempar data ID Lomba tiruan agar URL-nya dinamis saat diklik */}
                <LombaCard status="belum_terdaftar" eventId="YR2234455" lombaId="LMB001" />
                <LombaCard status="menunggu_pembayaran" eventId="YR2234455" lombaId="LMB002" />
                <LombaCard status="terdaftar" eventId="YR2234455" lombaId="LMB003" />
                <LombaCard status="berakhir" eventId="YR2234455" lombaId="LMB004" />
              </div>
            </section>

          </div>

          {/* KANAN - SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <h2 className="text-base font-bold font-sans flex items-center gap-2 border-b border-padded-white pb-3 mb-4">
                <FileText className="w-5 h-5 text-foreground" /> Dokumen
              </h2>
              <div className="border border-padded-white rounded-lg p-3 flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-medium font-sans text-foreground truncate group-hover:text-primary transition-colors">
                    Aturan Lomba NEXT Piloting - Revi...
                  </p>
                  <p className="text-xs text-default-gray mt-1">PDF</p>
                </div>
                <div className="w-16 h-12 bg-gray-900 rounded flex-shrink-0 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-40 text-[8px] text-white p-1 break-words font-mono">
                     RULESET NEXT PILOTING v1.0
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

// ==========================================
// KOMPONEN REUSABLE: LombaCard
// ==========================================
// Ditambahkan prop eventId dan lombaId untuk membentuk URL dinamis
function LombaCard({ 
  status, 
  eventId = "YR2234455", 
  lombaId = "LMB001" 
}: { 
  status: 'belum_terdaftar' | 'menunggu_pembayaran' | 'terdaftar' | 'berakhir',
  eventId?: string,
  lombaId?: string
}) {
  const isEnded = status === 'berakhir';

  const statusConfig = {
    belum_terdaftar: { label: 'Belum Terdaftar', bg: 'bg-gray-100', text: 'text-gray-500' },
    menunggu_pembayaran: { label: 'Menunggu Pembayaran', bg: 'bg-yellow-50', text: 'text-yellow-600' },
    terdaftar: { label: 'Terdaftar', bg: 'bg-green-100', text: 'text-green-600' },
    berakhir: { label: 'Berakhir', bg: 'bg-red-100', text: 'text-red-500' },
  };

  const { label, bg, text } = statusConfig[status];

  return (
    <div className={`bg-white rounded-xl border p-5 shadow-sm transition-all ${isEnded ? 'border-gray-200 opacity-90' : 'border-padded-white hover:shadow-md'}`}>
      
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-3">
        <div className="flex flex-wrap gap-2 items-center">
          {!isEnded ? (
            <span className="px-2 py-1 text-[10px] font-semibold text-arka-green bg-green-50 rounded border border-green-200 flex items-center shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-arka-green mr-1.5 animate-pulse"></span>
              Berlangsung <span className="mx-1 text-green-300">|</span> Berakhir dalam 1 hari
            </span>
          ) : (
            <span className="px-2 py-1 text-[10px] font-semibold text-arka-red bg-red-50 rounded border border-red-200 flex items-center shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-arka-red mr-1.5"></span>
              Berakhir <span className="mx-1 text-red-300">|</span> Telah berakhir 2 hari yang lalu
            </span>
          )}
          
          <span className="px-2 py-1 text-[10px] font-semibold text-yellow-800 bg-accent/90 rounded flex items-center">
            <GraduationCap className="w-3 h-3 mr-1" /> Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas
          </span>
          <span className="px-2 py-1 text-[10px] font-semibold text-primary bg-blue-50 rounded flex items-center border border-blue-100">
            <Users className="w-3 h-3 mr-1" /> Sisa 3/12 Tim
          </span>
        </div>

        {/* LOGIC TOMBOL DAN ROUTING ADA DI SINI */}
        {isEnded ? (
          <button 
            disabled
            className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-gray-400 text-white cursor-not-allowed"
          >
            Daftar
          </button>
        ) : (
          <Link 
  // Tambahkan /peserta di paling depan!
  href={`/peserta/beranda/detail_event/${eventId}/daftar_lomba_kel/${lombaId}`}
  className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-primary hover:bg-primary-hover text-white shadow-sm"
>
  {status === 'belum_terdaftar' ? 'Daftar' : 'Detail'}
  <ChevronRight className="w-4 h-4 ml-1" />
</Link>
        )}
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-bold font-sans text-foreground">Lomba UI/UX Website</h3>
        <p className="text-xs font-plex text-default-gray mt-1 leading-relaxed">
          Linux Mint is an operating system for desktop and laptop computers. It is designed to work 'out of the box' and comes fully equipped with the apps most people need.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-padded-white/60 mb-4">
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><User className="w-3 h-3" /> Penyelenggara</p>
          <p className="text-xs font-semibold text-foreground font-sans">Politeknik Negeri Semarang</p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Trophy className="w-3 h-3" /> Event</p>
          <p className="text-xs font-semibold text-foreground font-sans">Hackaton #{eventId}</p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Flag className="w-3 h-3" /> Tahap</p>
          <p className="text-xs font-semibold text-foreground font-sans">
            {status === 'terdaftar' ? 'Penyisihan' : status === 'berakhir' ? 'Final' : 'Pendaftaran'}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Users className="w-3 h-3" /> Ketentuan Peserta</p>
          <p className="text-xs font-semibold text-foreground font-sans">Tim (Max 3 Orang)</p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> Biaya</p>
          <p className="text-xs font-semibold text-foreground font-sans">Rp100.000</p>
        </div>
      </div>

      <div className="flex justify-between items-center bg-gray-50/50 -mx-5 -mb-5 px-5 py-3 rounded-b-xl border-t border-padded-white">
        <div className="flex items-center text-xs font-bold font-sans text-foreground">
          <div className="w-6 h-6 rounded bg-blue-50 text-primary flex items-center justify-center mr-2">
            <Calendar className="w-3 h-3" />
          </div>
          17 Mei 2026 - 18 Mei 2026
        </div>
        
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold font-sans uppercase tracking-wider ${bg} ${text}`}>
          {label}
        </span>
      </div>

    </div>
  );
}