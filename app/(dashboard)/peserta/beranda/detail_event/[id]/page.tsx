"use client";

import React, { useEffect, useState } from 'react';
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
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

// Helper Format Tanggal
const formatTanggal = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;

  const [event, setEvent] = useState<any>(null);
  const [organizer, setOrganizer] = useState<any>(null);
  const [competitions, setCompetitions] = useState<any[]>([]);
  const [registeredEntries, setRegisteredEntries] = useState<Record<number, any>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!eventId) return;

    const fetchData = async () => {
      try {
        setIsLoading(true);

        // 1. Fetch Event and Competitions
        const { data: eventData, error: eventError } = await supabase
          .from('events')
          .select(`
            *,
            organizers (
              organization_name
            ),
            competitions (
              *,
              entries (
                count
              )
            )
          `)
          .eq('event_id', eventId)
          .single();

        if (eventError) {
          throw new Error(eventError.message);
        }

        if (eventData) {
          setEvent(eventData);
          setOrganizer(Array.isArray(eventData.organizers) ? eventData.organizers[0] : eventData.organizers);
          setCompetitions(eventData.competitions || []);

          // 2. Fetch current user and participant info
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            const { data: participantData } = await supabase
              .from('participants')
              .select('participant_id')
              .eq('profile_id', user.id)
              .single();

            if (participantData) {
              // 3. Fetch user's registered entries in these competitions
              const compIds = (eventData.competitions || []).map((c: any) => c.competition_id);
              if (compIds.length > 0) {
                const { data: membersData } = await supabase
                  .from('entry_members')
                  .select(`
                    entry_id,
                    entries (
                      competition_id,
                      entry_payments (
                        status
                      )
                    )
                  `)
                  .eq('participant_id', participantData.participant_id);

                if (membersData) {
                  const regMap: Record<number, any> = {};
                  membersData.forEach((item: any) => {
                    const entry = item.entries;
                    if (entry && compIds.includes(entry.competition_id)) {
                      regMap[entry.competition_id] = {
                        entry_id: item.entry_id,
                        paymentStatus: Array.isArray(entry.entry_payments)
                          ? entry.entry_payments[0]?.status
                          : entry.entry_payments?.status
                      };
                    }
                  });
                  setRegisteredEntries(regMap);
                }
              }
            }
          }
        }
      } catch (err: any) {
        console.error('Error fetching event details:', err);
        setErrorMsg(err.message || 'Gagal memuat detail event.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [eventId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-500 font-medium text-lg">Memuat detail event...</p>
      </div>
    );
  }

  if (errorMsg || !event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
        <p className="text-red-500 font-semibold text-lg mb-4">{errorMsg || 'Event tidak ditemukan.'}</p>
        <button
          onClick={() => router.push('/beranda')}
          className="bg-primary text-white px-6 py-2 rounded-lg"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const pelaksanaan = `${formatTanggal(event.start_date)} - ${formatTanggal(event.end_date)}`;
  const namaPenyelenggara = organizer?.organization_name || 'Penyelenggara';

  // Get public URL for guidebook
  let juknisUrl = '#';
  if (event.event_guidebook) {
    const { data: guidebookData } = supabase
      .storage
      .from('events')
      .getPublicUrl(`guidebooks/${event.event_guidebook}`);
    juknisUrl = guidebookData?.publicUrl || '#';
  }

  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col font-plex">
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-6">

        {/* BACK BUTTON */}
        <div>
          <Link href="/peserta/beranda" className="inline-flex items-center text-sm font-sans font-medium text-default-gray hover:text-primary transition-colors cursor-pointer">
            <ChevronLeft className="w-4 h-4 mr-1" /> Kembali
          </Link>
        </div>

        {/* HERO HEADER */}
        <section className="bg-white rounded-xl border border-padded-white shadow-sm overflow-hidden flex flex-col">
          <div className="w-full h-48 md:h-64 bg-primary relative">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 0%, transparent 60%)', backgroundSize: '100% 100%' }}></div>
            <div className="absolute inset-0 opacity-30 border-[1px] border-white rounded-full w-[150%] h-[200%] top-[-50%] left-[-25%]"></div>
            {event.poster && (
              <div className="absolute right-8 top-1/2 -translate-y-1/2 h-36 md:h-48 aspect-[3/4] rounded-lg shadow-lg overflow-hidden border-2 border-white hidden sm:block">
                {(() => {
                  const { data: imgData } = supabase.storage.from('events').getPublicUrl(`posters/${event.poster}`);
                  return <img src={imgData.publicUrl} alt={event.event_name} className="w-full h-full object-cover" />;
                })()}
              </div>
            )}
          </div>

          <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-sans text-foreground mb-2">{event.event_name}</h1>
              <div className="flex items-center text-sm font-bold font-sans text-default-gray">
                <div className="w-6 h-6 rounded bg-blue-50 text-primary flex items-center justify-center mr-2">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                {pelaksanaan}
              </div>
            </div>
          </div>
        </section>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* KIRI - KONTEN UTAMA */}
          <div className="lg:col-span-2 space-y-6">

            <section className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <h2 className="text-lg font-bold font-sans mb-2">Deskripsi Event</h2>
              <p className="text-sm font-plex text-default-gray leading-relaxed mb-6 whitespace-pre-line">
                {event.description || 'Tidak ada deskripsi event.'}
              </p>

              <h2 className="text-lg font-bold font-sans mb-4">Informasi Event</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-2">
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><User className="w-3.5 h-3.5" /> Penyelenggara</p>
                  <p className="text-sm font-medium text-foreground font-sans">{namaPenyelenggara}</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><MapPin className="w-3.5 h-3.5" /> Lokasi</p>
                  <p className="text-sm font-medium text-foreground font-sans">{event.location || 'Online'}</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><Trophy className="w-3.5 h-3.5" /> Jumlah Lomba</p>
                  <p className="text-sm font-medium text-foreground font-sans">{competitions.length} Jenis Lomba</p>
                </div>
                <div>
                  <p className="text-xs text-default-gray flex items-center gap-1.5 mb-1"><Flag className="w-3.5 h-3.5" /> Multi Lomba</p>
                  <p className="text-sm font-medium text-foreground font-sans">{event.allow_multi_comp ? 'Ya' : 'Tidak'}</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-4 px-1">
                <h2 className="text-lg font-bold font-sans">Daftar Lomba</h2>
                <span className="text-sm text-default-gray font-plex">{competitions.length} Jenis Lomba</span>
              </div>

              <div className="space-y-4">
                {competitions.map((comp) => {
                  let status: 'belum_terdaftar' | 'menunggu_pembayaran' | 'terdaftar' | 'berakhir' | 'terdaftar_lain' = 'belum_terdaftar';

                  const isRegisteredInEvent = Object.keys(registeredEntries).length > 0;
                  const allowMultiComp = event.allow_multi_comp;

                  if (comp.status === 'end' || comp.status === 'cancelled') {
                    status = 'berakhir';
                  } else if (registeredEntries[comp.competition_id]) {
                    const reg = registeredEntries[comp.competition_id];
                    if (reg.paymentStatus === 'terverifikasi' || Number(comp.price) === 0) {
                      status = 'terdaftar';
                    } else {
                      status = 'menunggu_pembayaran';
                    }
                  } else if (isRegisteredInEvent && !allowMultiComp) {
                    status = 'terdaftar_lain';
                  }

                  return (
                    <LombaCard
                      key={comp.competition_id}
                      comp={comp}
                      status={status}
                      eventId={eventId}
                    />
                  );
                })}
              </div>
            </section>

          </div>

          {/* KANAN - SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <h2 className="text-base font-bold font-sans flex items-center gap-2 border-b border-padded-white pb-3 mb-4">
                <FileText className="w-5 h-5 text-foreground" /> Dokumen
              </h2>
              {event.event_guidebook ? (
                <a
                  href={juknisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-padded-white rounded-lg p-3 flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-medium font-sans text-foreground truncate group-hover:text-primary transition-colors">
                      Juknis - {event.event_name}
                    </p>
                    <p className="text-xs text-default-gray mt-1">PDF</p>
                  </div>
                </a>
              ) : (
                <p className="text-sm text-gray-500">Juknis belum tersedia</p>
              )}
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
function LombaCard({
  comp,
  status,
  eventId
}: {
  comp: any,
  status: 'belum_terdaftar' | 'menunggu_pembayaran' | 'terdaftar' | 'berakhir' | 'terdaftar_lain',
  eventId: string
}) {
  const isEnded = status === 'berakhir';

  const statusConfig = {
    belum_terdaftar: { label: 'Belum Terdaftar', bg: 'bg-gray-100', text: 'text-gray-500' },
    menunggu_pembayaran: { label: 'Menunggu Pembayaran', bg: 'bg-yellow-50', text: 'text-yellow-600' },
    terdaftar: { label: 'Terdaftar', bg: 'bg-green-100', text: 'text-green-600' },
    berakhir: { label: 'Berakhir', bg: 'bg-red-100', text: 'text-red-500' },
    terdaftar_lain: { label: 'Hanya Bisa Daftar Satu Lomba', bg: 'bg-red-50', text: 'text-red-500' },
  };

  const { label, bg, text } = statusConfig[status];

  const registeredCount = Array.isArray(comp.entries) ? comp.entries[0]?.count || 0 : comp.entries?.count || 0;

  let sisaPendaftaran = '';
  if (comp.type === 'individu') {
    sisaPendaftaran = comp.max_participants ? `Sisa ${comp.max_participants - registeredCount}/${comp.max_participants} Peserta` : 'Kuota tidak dibatasi';
  } else {
    sisaPendaftaran = comp.max_teams ? `Sisa ${comp.max_teams - registeredCount}/${comp.max_teams} Tim` : 'Kuota tidak dibatasi';
  }

  const formattedPrice = comp.price && Number(comp.price) > 0
    ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(comp.price))
    : 'Gratis';

  return (
    <div className={`bg-white rounded-xl border p-5 shadow-sm transition-all ${isEnded ? 'border-gray-200 opacity-90' : 'border-padded-white hover:shadow-md'}`}>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-3">
        <div className="flex flex-wrap gap-2 items-center">
          {!isEnded ? (
            <span className="px-2 py-1 text-[10px] font-semibold text-arka-green bg-green-50 rounded border border-green-200 flex items-center shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-arka-green mr-1.5 animate-pulse"></span>
              Berlangsung
            </span>
          ) : (
            <span className="px-2 py-1 text-[10px] font-semibold text-arka-red bg-red-50 rounded border border-red-200 flex items-center shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-arka-red mr-1.5"></span>
              Berakhir
            </span>
          )}

          <span className="px-2 py-1 text-[10px] font-semibold text-yellow-800 bg-accent/90 rounded flex items-center">
            <GraduationCap className="w-3 h-3 mr-1" /> Umum | Sekolah | Universitas
          </span>
          <span className="px-2 py-1 text-[10px] font-semibold text-primary bg-blue-50 rounded flex items-center border border-blue-100">
            <Users className="w-3 h-3 mr-1" /> {sisaPendaftaran}
          </span>
        </div>

        {/* LOGIC TOMBOL DAN ROUTING */}
        {isEnded ? (
          <button
            disabled
            className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-gray-400 text-white cursor-not-allowed"
          >
            Daftar
          </button>
        ) : status === 'terdaftar_lain' ? (
          <button
            disabled
            className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-gray-300 text-gray-500 cursor-not-allowed shadow-sm"
          >
            Daftar
          </button>
        ) : status === 'belum_terdaftar' ? (
          <Link
            href={`/peserta/beranda/detail_event/${eventId}/daftar_lomba_kel/${comp.competition_id}`}
            className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-primary hover:bg-primary-hover text-white shadow-sm"
          >
            Daftar
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        ) : (
          <Link
            href="/peserta/lomba"
            className="px-4 py-1.5 rounded-md text-sm font-sans font-medium flex items-center transition-colors bg-green-600 hover:bg-green-700 text-white shadow-sm"
          >
            Detail Lomba
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        )}
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-bold font-sans text-foreground">{comp.competition_name}</h3>
        <p className="text-xs font-plex text-default-gray mt-1 leading-relaxed whitespace-pre-line">
          {comp.description || 'Tidak ada deskripsi.'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-padded-white/60">
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Trophy className="w-3 h-3" /> Tipe Kompetisi</p>
          <p className="text-xs font-semibold text-foreground font-sans capitalize">{comp.type === 'team' ? 'Kelompok / Tim' : 'Individu'}</p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Users className="w-3 h-3" /> Ketentuan Anggota</p>
          <p className="text-xs font-semibold text-foreground font-sans">
            {comp.type === 'team' ? `Min ${comp.team_size_min || 1} - Max ${comp.team_size_max || 3} Orang` : '1 Orang (Individu)'}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> Biaya Pendaftaran</p>
          <p className="text-xs font-semibold text-[#1A73E8] font-sans">{formattedPrice}</p>
        </div>
        <div>
          <p className="text-[10px] text-default-gray flex items-center gap-1 mb-1"><Flag className="w-3 h-3" /> Status Pendaftaran</p>
          <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-sans uppercase tracking-wider ${bg} ${text}`}>
            {label}
          </span>
        </div>
      </div>

    </div>
  );
}
