"use client";

import React from 'react';
import { 
  ChevronLeft, 
  Flag, 
  Trophy, 
  Users, 
  Calendar, 
  Info 
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Komponen Kecil untuk Tombol di Timeline
interface TimelineButtonProps {
  title: string;
  subtitle?: string;
  icon?: React.ElementType;
  href: string;
}

const TimelineButton: React.FC<TimelineButtonProps> = ({ title, subtitle, icon: Icon = Flag, href }) => (
  <Link 
    href={href}
    className="w-full text-left bg-[#f4f6f8] hover:bg-[#eaedf1] transition-all duration-200 rounded-xl p-4 flex items-center gap-4 mb-3 group shadow-sm block"
  >
    <div className="bg-white p-2.5 rounded-lg shadow-sm border border-gray-100 group-hover:scale-105 transition-transform">
      <Icon className="w-5 h-5 text-gray-600" />
    </div>
    <div className="flex-1">
      <h4 className="font-bold text-gray-900 text-sm md:text-base leading-tight">{title}</h4>
      {subtitle && <p className="text-gray-500 text-xs md:text-sm mt-1 flex items-center gap-1">
        <Users className="w-3 h-3" /> {subtitle}
      </p>}
    </div>
  </Link>
);

export default function EventDetailPage({ params }: { params: { eventId: string } }) {
  const router = useRouter();

  // Mock data berdasarkan ID
  const eventName = "Hackaton New Year+";
  const eventId = params.eventId;

  return (
    <div className="min-h-screen bg-white pb-20" style={{ fontFamily: '"Google Sans", "Roboto", sans-serif' }}>
      
      <div className="max-w-[1100px] mx-auto px-6 pt-8">
        
        {/* Tombol Kembali */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium py-2 px-4 rounded-lg mb-8 transition-all shadow-sm active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
          Kembali
        </button>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
          {/* SISI KIRI: POSTER & CTAs */}
          <div className="w-full lg:w-[350px] shrink-0">
            <div className="border border-blue-100 rounded-2xl p-2.5 bg-white shadow-md mb-6">
              <div className="relative w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden border border-gray-50">
                <img 
                  src="/images/picture1.png" 
                  alt={eventName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/400x500?text=Poster+Event";
                  }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white font-bold py-3.5 rounded-xl shadow-sm transition-colors text-sm md:text-base">
                Daftar Event
              </button>
              <button className="w-full bg-[#fbbc04] hover:bg-[#f2a600] text-[#202124] font-bold py-3.5 rounded-xl shadow-sm transition-colors text-sm md:text-base">
                Lihat Petunjuk Teknis
              </button>
            </div>
          </div>

          {/* SISI KANAN: INFO & TIMELINE */}
          <div className="flex-1 w-full">
            
            <div className="border border-[#1a73e8]/30 rounded-2xl p-6 md:p-8 mb-10 bg-white shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#1a73e8]"></div>
              
              <p className="text-[#1a73e8] font-bold text-sm uppercase tracking-wider mb-2">Polythecnic Computer Club</p>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#1a73e8] mb-3 tracking-tight">
                {eventName}
              </h1>
              
              <div className="flex flex-wrap gap-4 text-[#1a73e8] font-semibold text-sm mb-6 opacity-90">
                <span className="flex items-center gap-1.5"><Info className="w-4 h-4" /> 5 Jenis Lomba</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> 26 Maret - 27 Maret 2026</span>
                <span className="bg-blue-50 px-3 py-0.5 rounded-full text-xs border border-blue-100 uppercase">Gratis</span>
              </div>
              
              <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
              
              <p className="text-[#444746] leading-relaxed text-sm md:text-base italic">
                &quot;Event {eventName} adalah Event yang diadakan oleh Polythecnic Computer Club yang bertujuan untuk
                mengasah kemampuan para peserta dengan lomba dan kompetisi Ethical Hacking, dll. terdapat 5 Jenis lomba
                yang bisa peserta ikuti.&quot;
              </p>
            </div>

            {/* SECTION TIMELINE (Sudah Diperbaiki 100% Mirip Foto) */}
            <div className="relative pl-6 md:pl-8 border-l-[4px] border-gray-200 ml-4 py-2">
              
              {/* Grup Tanggal 26 */}
              <div className="mb-8 relative">
                {/* Titik abu-abu kecil presisi di tengah garis */}
                <div className="absolute -left-[32px] md:-left-[40px] top-[7px] w-3 h-3 rounded-full bg-gray-300"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                   26 Maret 2026
                </h3>
                <div className="space-y-1">
                  <TimelineButton 
                    title="#C4 - 621 NEXT Piloting Tournament" 
                    subtitle="Tim" 
                    href={`/peserta/${eventId}/c4-next-piloting`} 
                  />
                  <TimelineButton 
                    title="Capture the Flag kalangan Kuliah" 
                    subtitle="Individu" 
                    href={`/peserta/${eventId}/ctf-kuliah`} 
                  />
                </div>
              </div>

              {/* Grup Tanggal 27 */}
              <div className="mb-8 relative">
                <div className="absolute -left-[32px] md:-left-[40px] top-[7px] w-3 h-3 rounded-full bg-gray-300"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">27 Maret 2026</h3>
                <div className="space-y-1">
                  <TimelineButton 
                    title="Capture the Flag kalangan Kuliah (Finalis)" 
                    subtitle="Individu" 
                    href={`/peserta/${eventId}/ctf-kuliah-final`} 
                  />
                  <TimelineButton 
                    title="Lomba UI/UX kalangan SMP SMA" 
                    subtitle="Individu/Tim" 
                    href={`/peserta/${eventId}/ui-ux-sekolah`} 
                  />
                  <TimelineButton 
                    title="Tadarusan sak Polines" 
                    subtitle="Umum" 
                    href={`/peserta/${eventId}/tadarusan-polines`} 
                  />
                </div>
              </div>

              {/* Grup Tanggal 28 */}
              <div className="relative">
                <div className="absolute -left-[32px] md:-left-[40px] top-[7px] w-3 h-3 rounded-full bg-gray-300"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">28 Maret 2026</h3>
                <TimelineButton 
                  title="Pengumuman Pemenang" 
                  subtitle="Semua Peserta" 
                  icon={Trophy} 
                  href={`/peserta/${eventId}/pengumuman`} 
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}