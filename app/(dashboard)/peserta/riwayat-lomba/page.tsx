"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Search,
  Filter,
  ChevronDown,
  History,
  MapPin,
  Users,
  User,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  GraduationCap,
  Calendar,
  Info,
  AlignLeft,
  ExternalLink
} from 'lucide-react';
import Image from 'next/image';

export default function ParticipantHistoryPage() {
  // 1. STATE UNTUK SEMUA FITUR INTERAKTIF
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTipe, setFilterTipe] = useState('Semua');
  const [sortOrder, setSortOrder] = useState('Terbaru');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Kembali ke halaman 1 setiap kali user melakukan pencarian atau mengubah filter
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterTipe, sortOrder, itemsPerPage]);

  interface RiwayatLomba {
    id: number;
    title: string;
    event: string;
    kategori: string;
    penyelenggara: string;
    lokasi: string;
    tanggal: string;
    tipe: string;
    avatars: string[];
    hasil: string;
    hasilColor: string;
  }

  const [dataRiwayat, setDataRiwayat] = useState<RiwayatLomba[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchRiwayat = async () => {
      try {
        const { data: userData } = await supabase.auth.getUser();

        let entryIds: string[] = [];
        const isUserLoggedIn = !!userData?.user;

        if (isUserLoggedIn) {
          const { data: participantData, error: participantError } = await supabase
            .from('participants')
            .select('participant_id')
            .eq('profile_id', userData.user.id)
            .single();

          if (!participantError && participantData) {
            const { data: memberData, error: memberError } = await supabase
              .from('entry_members')
              .select('entry_id')
              .eq('participant_id', participantData.participant_id);

            if (memberData) {
              entryIds = memberData.map(m => m.entry_id);
            }
          }

          if (entryIds.length === 0) {
            setIsLoading(false);
            return;
          }
        }

        let query = supabase
          .from('entries')
          .select(`
            entry_id,
            competitions (
              competition_name,
              type,
              status,
              events (
                event_name,
                location,
                start_date,
                end_date,
                organizers (
                  organization_name
                )
              )
            ),
            awards (
              award_categories (
                category_name
              )
            ),
            entry_members (
              participants (
                profiles (
                  profile_image
                )
              )
            ),
            stage_participants (
              qualification_status
            )
          `);

        if (isUserLoggedIn && entryIds.length > 0) {
          query = query.in('entry_id', entryIds);
        }

        const { data, error } = await query;

        if (error) {
          setErrorMsg('Error fetching entries: ' + error.message);
          throw error;
        }

        if (data) {
          const formatted: RiwayatLomba[] = data.reduce((acc: RiwayatLomba[], item: any) => {
            const comp = item.competitions;
            if (!comp) return acc;

            const sps = item.stage_participants || [];
            const isEliminated = sps.some((sp: any) => sp.qualification_status === 'eliminated');
            const isEnded = comp.status === 'end';
            const hasAward = item.awards && item.awards.length > 0;

            // Hanya tampilkan lomba yang sudah selesai, peserta tereliminasi, atau sudah mendapat juara
            if (!isEnded && !isEliminated && !hasAward) {
              return acc;
            }

            const event = comp.events;
            const organizer = event?.organizers || {};

            const startDate = event?.start_date ? new Date(event.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
            const endDate = event?.end_date ? new Date(event.end_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
            const dateRange = (startDate && endDate) ? `${startDate} - ${endDate}` : (startDate || 'Belum ditentukan');

            let hasil = 'Peserta';
            let hasilColor = 'bg-[#E5E7EB] text-[#4B5563]';
            if (item.awards && item.awards.length > 0) {
              const catName = item.awards[0]?.award_categories?.category_name;
              if (catName) {
                hasil = catName;
                if (catName.toLowerCase().includes('1')) hasilColor = 'bg-[#1A73E8] text-white';
                else if (catName.toLowerCase().includes('2')) hasilColor = 'bg-[#E5E7EB] text-[#4B5563]';
                else hasilColor = 'bg-[rgba(244,180,0,0.49)] text-[#2A2A2A]';
              }
            } else if (isEliminated) {
              hasil = 'Tereliminasi';
              hasilColor = 'bg-red-100 text-red-600';
            }

            const avatars = (item.entry_members || []).map((m: any) => {
            const fileName = m.participants?.profiles?.profile_image;
              if (!fileName) return '/images/default-avatar.png';
              if (fileName.startsWith('http')) return fileName;
              const { data } = supabase.storage
                .from('profiles')
                .getPublicUrl(`participants/${fileName}`);
              return data.publicUrl;
            });

            acc.push({
              id: item.entry_id,
              title: comp.competition_name || 'Tanpa Judul',
              event: event?.event_name || '-',
              kategori: comp.type === 'team' ? 'Tim' : 'Individu',
              penyelenggara: organizer.organization_name || '-',
              lokasi: event?.location || 'Online',
              tanggal: dateRange,
              tipe: comp.type === 'team' ? 'Tim' : 'Pribadi',
              avatars: avatars,
              hasil: hasil,
              hasilColor: hasilColor
            });
            return acc;
          }, [] as RiwayatLomba[]);

          setDataRiwayat(formatted);
        }
      } catch (error: any) {
        console.error('Error fetching riwayat:', error);
        if (!errorMsg) setErrorMsg(error?.message || 'Unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRiwayat();
  }, []);

  // LOGIKA FILTERING & SORTING
  const filteredAndSortedData = dataRiwayat
    .filter((lomba) => {
      // Pencarian text
      const matchesSearch =
        lomba.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lomba.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lomba.penyelenggara.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter Tipe (Tim / Pribadi / Semua)
      const matchesTipe = filterTipe === 'Semua' || lomba.tipe === filterTipe;

      return matchesSearch && matchesTipe;
    })
    .sort((a, b) => {
      // Sorting Terbaru/Terlama berdasarkan ID
      if (sortOrder === 'Terbaru') {
        return b.id - a.id;
      } else {
        return a.id - b.id;
      }
    });

  // LOGIKA PAGINATION
  const totalPages = Math.max(1, Math.ceil(filteredAndSortedData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredAndSortedData.slice(startIndex, endIndex);

  // Fungsi Handler Tombol Pagination
  const goToFirstPage = () => setCurrentPage(1);
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setCurrentPage(totalPages);

  return (
    <div className="w-full bg-white text-foreground">

      {/* JURUS ULTIMATE: Memaksa scrollbar hilang lewat tag style */}
      <style>{`
        ::-webkit-scrollbar { display: none !important; }
        * { -ms-overflow-style: none !important; scrollbar-width: none !important; }
      `}</style>

      {/* --- BANNER HEADER --- */}
      <div className="bg-[#1A73E8] rounded-xl p-6 md:p-8 mb-8 relative overflow-hidden flex flex-col justify-between min-h-[160px]">

        {/* Gambar Background bg.png */}
        <div className="absolute inset-0 z-0 bg-[url('/images/bg.png')] bg-cover bg-center pointer-events-none"></div>

        <div className="relative z-10 flex flex-col mb-4">
          <div className="flex items-center gap-3 mb-1">
            <History className="h-7 w-7 text-white" />
            <h1 className="text-2xl font-bold text-white tracking-wide">Riwayat Lomba</h1>
          </div>
          <p className="text-white/80 text-sm ml-10">Rekap Ulang Lomba-lomba yang pernah anda Ikuti</p>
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
            <div className="flex items-center bg-white rounded-md px-3 py-2 shadow-sm border border-padded-white hover:bg-gray-50 transition-colors relative">
              <Filter className="h-4 w-4 text-default-gray mr-2" />
              <select
                className="bg-transparent outline-none text-sm text-foreground appearance-none pr-6 cursor-pointer relative z-10"
                value={filterTipe}
                onChange={(e) => setFilterTipe(e.target.value)}
              >
                <option value="Semua">Semua Tipe</option>
                <option value="Tim">Tim</option>
                <option value="Pribadi">Pribadi</option>
              </select>
              <ChevronDown className="h-4 w-4 text-default-gray absolute right-3 z-0 pointer-events-none" />
            </div>

            <div className="flex items-center bg-white rounded-md px-3 py-2 shadow-sm border border-padded-white hover:bg-gray-50 transition-colors relative">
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

      {/* --- TABEL RIWAYAT --- */}
      <div className="overflow-x-auto border border-padded-white rounded-xl shadow-sm">
        <table className="w-full text-left border-collapse bg-white">
          <thead>
            <tr className="border-b border-padded-white text-[#777777] text-sm">
              <th className="px-6 py-4 font-semibold w-16 text-center">No</th>
              <th className="px-6 py-4 font-semibold">
                <div className="flex items-center gap-2">
                  <AlignLeft className="w-4 h-4" /> Event dan Lomba
                </div>
              </th>
              <th className="px-6 py-4 font-semibold">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> Penyelenggara
                </div>
              </th>
              <th className="px-6 py-4 font-semibold">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Lokasi
                </div>
              </th>
              <th className="px-6 py-4 font-semibold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Tanggal Pelaksanaan
                </div>
              </th>
              <th className="px-6 py-4 font-semibold border-l border-padded-white">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> Tim/Pribadi
                </div>
              </th>
              <th className="px-6 py-4 font-semibold">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4" /> Hasil Lomba
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-padded-white">

            {isLoading ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500 font-medium">
                  Loading data...
                </td>
              </tr>
            ) : errorMsg ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-red-500 font-medium">
                  {errorMsg}
                </td>
              </tr>
            ) : currentData.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500 font-medium">
                  Lomba tidak ditemukan. Coba ubah kata kunci atau filter pencarian Anda.
                </td>
              </tr>
            ) : (
              currentData.map((row, index) => (
                <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">

                  <td className="px-6 py-6 align-top text-sm font-bold text-[#2A2A2A] text-center">
                    {startIndex + index + 1}
                  </td>

                  <td className="px-6 py-6 align-top min-w-[320px]">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap gap-2 mb-1">
                        <span className="flex items-center gap-1 bg-[rgba(244,180,0,0.49)] text-[#2A2A2A] text-[10px] font-medium px-2 py-0.5 rounded border border-[#F4B400]/30">
                          <GraduationCap className="h-3 w-3" /> Umum | SD/MI | SMP/MTS | SMA/SMK | Universitas/Politeknik
                        </span>
                      </div>
                      <h4 className="text-[14px] font-bold text-[#2A2A2A] leading-snug">{row.title}</h4>
                      <span className="text-[12px] font-semibold text-[#777777] uppercase">{row.event}</span>
                    </div>
                  </td>

                  <td className="px-6 py-6 align-top">
                    <span className="text-[14px] font-medium text-[#2A2A2A]">{row.penyelenggara}</span>
                  </td>

                  <td className="px-6 py-6 align-top">
                    {row.lokasi.toLowerCase() !== 'online' ? (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(row.lokasi)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F4F4] border border-[#D8D7D7] rounded-md text-[12px] text-[#777777] font-medium hover:bg-gray-200 transition-colors max-w-[200px] text-left"
                      >
                        <span className="truncate">{row.lokasi}</span> <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-[14px] font-medium text-[#2A2A2A]">{row.lokasi}</span>
                    )}
                  </td>

                  <td className="px-6 py-6 align-top">
                    <span className="text-[14px] font-medium text-[#2A2A2A]">{row.tanggal}</span>
                  </td>

                  <td className="px-6 py-6 align-top border-l border-padded-white">
                    <div className="flex flex-col gap-2">
                      <span className="text-[14px] font-medium text-[#2A2A2A]">{row.tipe}</span>

                      {row.avatars.filter((url: string) => url && (url.startsWith('/') || url.startsWith('http'))).length > 0 && (
                        <div className="flex -space-x-4">
                          {/* Hanya merender maksimal 5 gambar */}
                          {row.avatars.slice(0, 5).map((avatar: string, i: number) => {
                            const isLastImage = i === 4 && row.avatars.length > 5;
                            const remainingCount = row.avatars.length - 4; 
                            return (
                              <div key={i} className="w-12 h-12 rounded-full border border-white overflow-hidden bg-gray-200 relative z-10">
                                {/* Gambar Profil */}
                                <img 
                                  src={avatar} 
                                  alt={`Peserta ${i + 1}`} 
                                  className="w-full h-full object-cover"
                                  onError={(e) => { (e.target as HTMLImageElement).src = '/images/default-avatar.png'; }} 
                                />
                                {/* Overlay Gelap dengan Angka (Hanya muncul di gambar ke-5 jika sisa peserta masih ada) */}
                                {isLastImage && (
                                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold">
                                    +{remainingCount}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-6 align-top">
                    <span className={`inline-block px-4 py-1.5 rounded-md text-[13px] font-semibold ${row.hasilColor}`}>
                      {row.hasil}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* --- FOOTER / PAGINATION --- */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-8 py-4">

        {/* Info Data Terkini */}
        <div className="text-sm text-[#777777] font-medium">
          Menampilkan <span className="font-bold text-[#2A2A2A]">{filteredAndSortedData.length === 0 ? 0 : startIndex + 1}</span> hingga <span className="font-bold text-[#2A2A2A]">{Math.min(endIndex, filteredAndSortedData.length)}</span> dari total <span className="font-bold text-[#2A2A2A]">{filteredAndSortedData.length}</span> lomba
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#777777] font-medium">Item per Halaman</span>
            <div className="relative">
              <select
                className="appearance-none border border-[#D8D7D7] rounded px-4 py-1.5 pr-8 text-sm font-bold bg-white focus:outline-none relative z-10 cursor-pointer"
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777] pointer-events-none z-0" />
            </div>
          </div>

          {/* Tombol Navigasi dengan Logic Disabled */}
          <div className="flex items-center gap-2">
            <button
              onClick={goToFirstPage}
              disabled={currentPage === 1}
              className={`p-1 rounded transition-colors ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-[#2A2A2A] hover:bg-gray-100'}`}
            >
              <ChevronsLeft size={20} strokeWidth={2.5} />
            </button>
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className={`p-1 rounded transition-colors ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-[#2A2A2A] hover:bg-gray-100'}`}
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>

            <div className="px-3 py-1 bg-gray-100 rounded text-sm font-bold text-[#2A2A2A]">
              {currentPage} / {totalPages}
            </div>

            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`p-1 rounded transition-colors ${currentPage === totalPages || totalPages === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-[#2A2A2A] hover:bg-gray-100'}`}
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>
            <button
              onClick={goToLastPage}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`p-1 rounded transition-colors ${currentPage === totalPages || totalPages === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-[#2A2A2A] hover:bg-gray-100'}`}
            >
              <ChevronsRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}