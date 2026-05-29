"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { EntryPaymentModal } from "@/components/ui/EntryPaymentModal";
import {
  Calendar, Hourglass, ChevronRight, ArrowLeft, Home, Flag, History, Trophy, User, Upload,
  Phone, FileText, CheckCircle2, X, AlertTriangle, UploadCloud,
  ClipboardEdit, Sparkles, CreditCard, Copy, UserPlus, RefreshCw, Search
} from "lucide-react";

export default function ParticipantCompetitionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const lombaId = params.lombaId as string; // entry_id

  const [loading, setLoading] = useState(true);
  const [expandedTab, setExpandedTab] = useState<string>("");
  
  // States Data Database
  const [entryData, setEntryData] = useState<any>(null);
  const [competition, setCompetition] = useState<any>(null);
  const [eventData, setEventData] = useState<any>(null);
  const [stages, setStages] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [currentUserRole, setCurrentUserRole] = useState<string>("");
  const [proofImageUrl, setProofImageUrl] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [searchUsername, setSearchUsername] = useState("");

  // States UI Interaktif
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [searchEmail, setSearchEmail] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    fetchDetailLomba();
  }, [lombaId]);

  const fetchDetailLomba = async () => {
    setLoading(true);
    try {
      const { data: userAuth } = await supabase.auth.getUser();
      if (!userAuth.user) return;
      setCurrentUserId(userAuth.user.id);

      const { data: entry, error: entryError } = await supabase
        .from("entries")
        .select(`
        *,
        competitions (
          *,
          events (*),
          entries (count) 
        ),
        entry_members (
          *,
          participants (*) 
        ),
        entry_payments (*)
      `)
      .eq("entry_id", lombaId)
      .single();

      if (entryError || !entry) throw entryError;

      // Kumpulkan semua profile_id dari peserta tim ini
      const profileIds = entry.entry_members
        .map((m: any) => m.participants?.profile_id)
        .filter(Boolean);

      // Fetch data anggota tim dari VIEW public_profiles
      const { data: publicProfiles, error: fetchProfilesError } = await supabase
        .from('public_profiles')
        .select('id, username, profile_image')
        .in('id', profileIds);
        
      if(fetchProfilesError){
         console.error("Gagal memuat profil anggota tim", fetchProfilesError);
      }

      // Merge data dari view kembali ke dalam struktur members
      const membersWithProfiles = entry.entry_members.map((m: any) => {
        const profileData = publicProfiles?.find((p: any) => p.id === m.participants?.profile_id);
        return {
          ...m,
          participants: {
            ...m.participants,
            profiles: profileData || null
          }
        };
      });

      setEntryData(entry);
      setCompetition(entry.competitions);
      setEventData(entry.competitions.events);
      setMembers(membersWithProfiles);

      const payment = entry.entry_payments?.[0] || null;
      setPaymentData(payment);

      // Ambil Signed URL
      if (payment?.proof_image) {
        const leaderRecord = entry.entry_members.find((m: any) => m.participant_id === entry.leader_id);
        const leaderProfileId = leaderRecord?.participants?.profile_id; 
        const fileNameOnly = payment.proof_image.split('/').pop();

        const { data: signedData, error: signedError } = await supabase.storage
          .from('payment_proofs') 
          .createSignedUrl(`entry_payments/${leaderProfileId}/${fileNameOnly}`, 60 * 60); // Kedaluwarsa dalam 1 jam (3600 detik)

        if (signedData) {
          setProofImageUrl(signedData.signedUrl);
        } else {
          console.error("Gagal membuat Signed URL:", signedError);
        }
      }

      const myMemberRecord = membersWithProfiles.find(
        (m: any) => m.participants?.profile_id === userAuth.user?.id
      );
      if (myMemberRecord) setCurrentUserRole(myMemberRecord.role);

      // Fetch Stages
      const { data: stgs, error: stageError } = await supabase
        .from("stages")
        .select("*")
        .eq("competition_id", entry.competitions.competition_id)
        .order("stage_order", { ascending: true });

      if (stageError) throw stageError;

      // Logika penentuan tab aktif berdasarkan status dan tanggal
      const now = new Date();
      const processedStages = (stgs || []).map((stage: any, index: number, arr: any[]) => {
        let isBlue = false;
        
        if (stage.status === 'ongoing') {
          isBlue = true;
        } else if (stage.status === 'completed') {
          const nextStage = arr[index + 1];
          if (nextStage && new Date(nextStage.start_date) > now) {
            isBlue = true; // Tahap selanjutnya belum mulai, tahap ini tetap biru
          } else if (!nextStage) {
            isBlue = true; // Ini adalah tahap paling akhir dan sudah selesai
          }
        }
        return { ...stage, isActiveUI: isBlue };
      });

      setStages(processedStages);
      
      const activeStage = processedStages.find((s: any) => s.isActiveUI);
      if (activeStage) setExpandedTab(activeStage.stage_id);

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'not_started': return "Belum Dimulai";
      case 'ongoing': return "Sedang Berjalan";
      case 'completed': return "Selesai";
      default: return status;
    }
  };

  // --- UI ---
  type DetailItemProps = {
    label: string;
    value: React.ReactNode;
  };

  const DetailItem = ({ label, value }: DetailItemProps) => {
    return (
      <div className="grid grid-cols-[170px_10px_1fr] gap-2">
        <span className="text-gray-500">{label}</span>
        <span>:</span>
        <span className="font-semibold text-gray-800">{value}</span>
      </div>
    );
  };

  // --- ACTIONS ---
  const handleUploadBukti = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      // Cari ID Leader dari state members
      const leaderRecord = members.find((m: any) => m.role === 'leader');
      const leaderProfileId = leaderRecord?.participants?.profiles?.id;
      
      if (!leaderProfileId) throw new Error("Leader tim tidak ditemukan");

      const previewUrl = URL.createObjectURL(file);
      setUploadPreview(previewUrl);

      // Pisahkan Nama File dan Path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `entry_payments/${leaderProfileId}/${fileName}`;

      // Upload File ke Bucket menggunakan filePath
      const { error: uploadError } = await supabase.storage
        .from('payment_proofs')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      // Update/Insert ke Database menggunakan fileName SAJA
      if (paymentData?.payment_id) {
        const { error: updateError } = await supabase
          .from('entry_payments')
          .update({ 
            proof_image: fileName,
            status: 'pending' 
          })
          .eq('payment_id', paymentData.payment_id);

        if (updateError) throw updateError;
      } else {
        const generateOrderId = `INV-${lombaId}-${Date.now()}`;
        const { error: insertError } = await supabase
          .from('entry_payments')
          .insert({
            order_id: generateOrderId,
            competition_id: competition.competition_id,
            entry_id: parseInt(lombaId),
            amount: competition.price || 0,
            proof_image: fileName,
            status: 'pending'
          });

        if (insertError) throw insertError;
      }

      alert("Bukti pembayaran berhasil diunggah!");
      fetchDetailLomba(); 

    } catch (error: any) {
      console.error("Error upload bukti:", error);
      alert(`Gagal mengunggah bukti: ${error.message}`);
      setUploadPreview(null); 
    }
  };

  const searchUsersToInvite = async () => {
    if (!searchUsername) return;

    // 1. Fetch data profil beserta deklarasi variabel profiles dan profileError
    const { data: profiles, error: profileError } = await supabase
      .from('public_profiles')
      .select(`
        id, 
        username, 
        profile_image
      `)
      .eq('role_id', 4)
      .ilike('username', `%${searchUsername}%`)
      .limit(5);

    if (profileError || !profiles || profiles.length === 0) {
      console.error("Error/Kosong mencari profil:", profileError);
      setSearchResults([]);
      return;
    }

    // 2. Ambil participant_id dari tabel participants (Tambahan tipe :any agar TS tidak protes)
    const profileIds = profiles.map((p: any) => p.id);
    
    const { data: participants, error: partError } = await supabase
      .from('participants')
      .select('participant_id, profile_id')
      .in('profile_id', profileIds);

    if (partError) {
      console.error("Error mencari participant ID:", partError);
      return;
    }

    // 3. Gabungkan Data (Merge) (Tambahan tipe :any)
    const formattedData = profiles.map((user: any) => {
      const partData = participants?.find((p: any) => p.profile_id === user.id);
      
      return {
        profile_id: user.id,
        username: user.username,
        profile_image: user.profile_image,
        participant_id: partData?.participant_id
      };
    }).filter((u: any) => u.participant_id);

    setSearchResults(formattedData);
  };

  // Fungsi undang peserta
  const handleInviteMember = async (participantId: number) => {
    // Cek batas anggota
    if (members.length >= competition.team_size_max) {
      return alert("Gagal: Tim sudah mencapai batas maksimal!");
    }

    // Insert langsung ke entry_members
    const { error } = await supabase
      .from('entry_members')
      .insert({
        entry_id: parseInt(lombaId),
        participant_id: participantId,
        role: 'member'
      });

    if (error) {
      alert("Gagal menambahkan peserta.");
      console.error(error);
    } else {
      alert("Peserta berhasil ditambahkan!");
      setIsInviteModalOpen(false);
      fetchDetailLomba();
    }
  };

  // Fungsi Menghapus Peserta (Kick)
  const handleKickMember = async (memberId: number) => {
    if (!window.confirm("Yakin ingin menghapus peserta ini dari tim?")) return;
    
    const { error } = await supabase
      .from('entry_members')
      .delete()
      .eq('member_id', memberId);

    if (error) {
      alert("Gagal menghapus anggota.");
    } else {
      alert("Anggota berhasil dihapus.");
      fetchDetailLomba();
    }
  };

  if (loading) return <div className="p-10 text-center">Memuat detail lomba...</div>;

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen">
      <main className="flex-1 flex flex-col max-w-[1400px] mx-auto w-full">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 w-fit">
          <ArrowLeft size={18} />
          <span className="font-sans text-sm font-medium">Kembali</span>
        </button>

        {/* BANNER */}
        <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-sm mb-6 bg-gray-100 border border-gray-200">
          {eventData?.poster ? (
             <Image 
               src={supabase.storage.from("events").getPublicUrl(`posters/${eventData.poster}`).data.publicUrl}
               alt="Banner Lomba"
               fill
               className="object-cover"
             />
          ) : (
             <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold">Tidak ada banner</div>
          )}
        </div>

        {/* ACCORDION TAHAPAN */}
        <div className="space-y-4 mb-8">
          {stages.map((tahap) => (
            <div key={tahap.stage_id} className="flex flex-col">
              <div
                onClick={() => setExpandedTab(expandedTab === tahap.stage_id ? "" : tahap.stage_id)}
                className={`px-6 py-4 rounded-xl flex justify-between items-center border transition-all cursor-pointer ${
                  tahap.isActiveUI
                    ? "bg-[#1E62FF] text-white border-transparent shadow-md"
                    : "bg-[#E0E0E0] text-gray-500 border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Trophy size={18} className={tahap.isActiveUI ? "text-white" : "text-gray-400"} />
                  <span className="font-sans font-bold text-sm tracking-wide">{tahap.stage_name}</span>
                </div>
                <span className={`font-sans text-xs font-semibold px-3 py-1 rounded-full ${
                  tahap.isActiveUI ? "bg-black/10 text-white" : "bg-gray-300 text-gray-600"
                }`}>
                  {getStatusLabel(tahap.status)}
                </span>
              </div>

              {expandedTab === tahap.stage_id && (
                <div className="mt-6 mb-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* KONTEN PENDAFTARAN */}
                  {tahap.stage_name.toLowerCase().includes("pendaftaran") && (
                    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8">
                      {/* Kiri: Deskripsi & Timeline */}
                      <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                          <h2 className="font-bold text-sm mb-4">Deskripsi Lomba</h2>
                          <p className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">{competition?.description}</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                          <h2 className="font-bold text-[15px] mb-6">Timeline Lomba</h2>
                          <div className="space-y-0">
                            {[
                              {
                                title: "Pendaftaran & registrasi",
                                desc: "peserta melakukan pendaftaran",
                                icon: <CheckCircle2 size={18} strokeWidth={2.5} />,
                                status: "done"
                              },
                              {
                                title: "Pengiriman Bukti",
                                desc: "Mengirimkan Bukti Pembayaran",
                                icon: <UploadCloud size={18} strokeWidth={2.5} />,
                                status: paymentData?.proof_image ? "done" : "current"
                              },
                              {
                                title: "Verifikasi Bukti",
                                desc: "Panitia sedang melakukan verifikasi",
                                icon: <Sparkles size={18} strokeWidth={2.5} />,
                                status: paymentData?.status === 'verified' 
                                  ? "done" 
                                  : (paymentData?.status === 'rejected' 
                                    ? "error" 
                                    : (paymentData?.proof_image ? "current" : "upcoming"))
                              }
                            ].map((item, idx, arr) => {
                              const isLast = idx === arr.length - 1;
                              const isDone = item.status === "done";
                              const isCurrent = item.status === "current";
                              const isUpcoming = item.status === "upcoming";
                              const isError = item.status === "error";

                              // Warna Icon Bulat Sebelah Kiri
                              const iconBg = (isDone || isCurrent) 
                                ? "bg-[#4361EE] text-white shadow-sm" 
                                : "bg-gray-50 text-gray-400 border border-gray-200";
                              
                              // Warna Garis Penghubung
                              const lineColor = (isDone || isCurrent) ? "bg-[#4361EE]" : "bg-transparent";

                              return (
                                <div key={idx} className="flex gap-5 min-h-[85px]">
                                  {/* Bagian Kiri: Icon & Garis */}
                                  <div className="flex flex-col items-center shrink-0">
                                    <div className={`w-[42px] h-[42px] rounded-full flex justify-center items-center z-10 ${iconBg}`}>
                                      {item.icon}
                                    </div>
                                    {!isLast && (
                                      <div className={`w-[3px] flex-1 my-1 rounded-full ${lineColor}`} />
                                    )}
                                  </div>

                                  {/* Bagian Kanan: Teks & Status Badge */}
                                  <div className="flex-1 pt-2 flex justify-between items-start gap-4">
                                    <div>
                                      <h3 className="font-sans font-bold text-[13px] text-gray-900">{item.title}</h3>
                                      <p className="font-sans text-[11px] text-gray-400 mt-0.5">{item.desc}</p>
                                      {isError && <p className="text-[11px] font-bold text-red-500 mt-1">Ditolak - Harap kirim ulang bukti</p>}
                                    </div>
                                    
                                    {/* Status Badge di Paling Kanan */}
                                    <div className="shrink-0 mt-1 flex items-center">
                                      {isDone && (
                                        <CheckCircle2 className="text-[#10B981]" size={22} strokeWidth={2.5} />
                                      )}
                                      {isCurrent && !isError && (
                                        <div className="w-5 h-5 rounded-full bg-[#F59E0B] flex items-center justify-center shadow-sm">
                                          <span className="text-[10px] text-white font-extrabold leading-none pb-1 tracking-widest">...</span>
                                        </div>
                                      )}
                                      {isUpcoming && !isError && (
                                        <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
                                      )}
                                      {isError && (
                                        <X className="text-white bg-red-500 rounded-full p-0.5" size={20} />
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Kanan: Dokumen, Pembayaran, Peserta */}
                      <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                          <h2 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                            <FileText size={18} className="text-black" /> Dokumen
                          </h2>
                          
                          <div 
                            onClick={() => competition?.guidebook_url && window.open(supabase.storage.from("competitions").getPublicUrl(`guidebooks/${competition.guidebook_url}`).data.publicUrl)}
                            className="border border-gray-200 rounded-xl flex justify-between items-stretch hover:shadow-md transition-shadow cursor-pointer overflow-hidden group"
                          >
                            <div className="p-4 flex-1 flex flex-col justify-center">
                              <h3 className="text-[13px] font-bold text-gray-800 underline decoration-gray-400 underline-offset-4 group-hover:text-blue-600 transition-colors">
                                Aturan Lomba {competition?.competition_name || "Lomba"}
                              </h3>
                              <p className="text-[11px] font-semibold text-gray-400 mt-1.5">PDF</p>
                            </div>
                            <div className="w-24 bg-gray-900 relative shrink-0">
                              {/* Placeholder thumbnail dokumen gelap sesuai gambar */}
                              <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                                <FileText className="text-white/20" size={24} />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* --- LOGIKA DEADLINE & STATUS PEMBAYARAN --- */}
                        {(() => {
                          const endDateObj = new Date(tahap.end_date);
                          const today = new Date();
                          today.setHours(0, 0, 0, 0); 
                          
                          const isExpired = today > endDateObj; 
                          const diffTime = endDateObj.getTime() - today.getTime();
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                          
                          const hasProof = !!uploadPreview || !!paymentData?.proof_image;
                          const isVerified = paymentData?.status === 'verified';
                          
                          const isActionDisabled = isExpired || isVerified;

                          return (
                            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                              <h2 className="font-bold text-sm text-blue-600 mb-1">Bayar Pendaftaran</h2>
                              <p className="text-[11px] text-gray-500 mb-4">Silahkan lakukan pembayaran untuk melanjutkan Lomba</p>
                              
                              {/* Kotak Total Harga & Deadline */}
                              {isExpired && !isVerified ? (
                                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 flex items-center justify-center shadow-inner">
                                  <p className="font-bold text-sm text-red-600">Pendaftaran telah ditutup</p>
                                </div>
                              ) : (
                                <div className="bg-[#FFFDF0] border border-[#F0E6A0] rounded-xl p-4 mb-4 relative">
                                  <div className="flex justify-between items-end border-b border-dashed border-[#F0E6A0] pb-3 mb-3 relative">
                                    <div className="absolute -left-5 bottom-[-8px] w-4 h-4 bg-white rounded-full border-r border-[#F0E6A0]"></div>
                                    <div className="absolute -right-5 bottom-[-8px] w-4 h-4 bg-white rounded-full border-l border-[#F0E6A0]"></div>
                                    <div>
                                      <p className="font-bold text-sm text-gray-800">Total</p>
                                      <p className="text-[10px] text-gray-500">Harga Akumulasi</p>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900">
                                      Rp {competition?.price?.toLocaleString('id-ID')}
                                    </h3>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <div>
                                      <p className="font-bold text-xs text-gray-800">Deadline</p>
                                      <p className="text-[10px] text-gray-500">Biaya Harus dibayar sebelum waktu:</p>
                                    </div>
                                    <div className="bg-[#F9F0B3] px-3 py-1.5 rounded-md text-[11px] font-bold text-gray-800 flex items-center gap-1.5">
                                      <Hourglass size={12} className="text-gray-700" /> 
                                      {diffDays > 0 ? `${diffDays} Hari` : 'Hari Ini'} | {endDateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Keterangan Status (Terkirim / Terverifikasi) */}
                              {hasProof && (
                                <div className={`text-[11px] font-medium p-3 rounded-lg mb-4 flex items-start gap-2 border ${
                                  isVerified 
                                    ? 'bg-green-50 text-green-700 border-green-200'
                                    : 'bg-yellow-50 text-yellow-800 border-yellow-200'
                                }`}>
                                  {isVerified ? (
                                    <CheckCircle2
                                      size={14}
                                      className="shrink-0 mt-[1px] text-green-600"
                                    />
                                  ) : (
                                    <Hourglass
                                      size={14}
                                      className="shrink-0 mt-[1px] text-yellow-600"
                                    />
                                  )}
                                  <p>
                                    {isVerified 
                                      ? "Pembayaran telah diverifikasi. Proses pendaftaran selesai."
                                      : "Bukti pembayaran telah terkirim. Panitia akan segera melakukan verifikasi."}
                                  </p>
                                </div>
                              )}

                              {/* Preview Bukti */}
                              {hasProof && (
                                <div className="mb-4">
                                  <p className="text-xs font-semibold mb-2">Preview Bukti:</p>
                                  <div className="w-full h-40 relative bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden p-2">
                                    <img
                                      // Prioritaskan uploadPreview (lokal saat baru pilih file), jika tidak ada, gunakan proofImageUrl (dari DB)
                                      src={uploadPreview || proofImageUrl || ""} 
                                      alt="Bukti Pembayaran" 
                                      className="max-w-full max-h-full object-contain rounded-md"
                                      onError={(e) => {
                                        console.error("Gambar gagal dimuat, URL:", e.currentTarget.src);
                                      }}
                                    />
                                  </div>
                                </div>
                              )}

                              {/* Tombol Aksi (Disable jika expired atau verified) */}
                              <input 
                                type="file" 
                                className="hidden" 
                                ref={fileInputRef} 
                                onChange={handleUploadBukti} 
                                accept="image/*" 
                                disabled={isActionDisabled} 
                              />
                              
                              <div className="grid grid-cols-2 gap-3">
                                <button 
                                  disabled={isActionDisabled}
                                  onClick={() => setIsPaymentModalOpen(true)}
                                  className={`text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                                    isActionDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' : 'bg-[#3B71CA] hover:bg-blue-700 text-white shadow-sm'
                                  }`}
                                >
                                  <CreditCard size={14} /> Bayar Pendaftaran
                                </button>
                                
                                <button 
                                  onClick={() => !isActionDisabled && fileInputRef.current?.click()}
                                  disabled={isActionDisabled}
                                  className={`text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                                    isActionDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' : 'bg-[#3B71CA] hover:bg-blue-700 text-white shadow-sm'
                                  }`}
                                >
                                  {isVerified ? (
                                    <><CheckCircle2 size={14} /> Bukti Diterima</>
                                  ) : (
                                    <><UploadCloud size={14} /> {hasProof ? "Kirim Ulang Bukti" : "Kirim Bukti"}</>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })()}

                        {/* MANAJEMEN ANGGOTA */}
                        {(() => {
                          const endDateObj = new Date(tahap.end_date);
                          const today = new Date();
                          today.setHours(0, 0, 0, 0); 
                          const isRegistrationExpired = today > endDateObj;

                          // Mengurutkan array agar User saat ini selalu di index 0 (Paling Kiri)
                          const sortedMembers = [...members].sort((a, b) => {
                            if (a.participants?.profiles?.id === currentUserId) return -1;
                            if (b.participants?.profiles?.id === currentUserId) return 1;
                            return 0;
                          });

                          return (
                            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                              <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold text-sm">Peserta Tim ({members.length}/{competition?.team_size_max})</h2>
                                
                                {/* Tombol Invite Kuning - Hanya muncul jika dia Ketua */}
                                {currentUserRole === 'leader' && (
                                  <button 
                                    onClick={() => setIsInviteModalOpen(true)} 
                                    disabled={isRegistrationExpired}
                                    className={`text-[12px] font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm ${
                                      isRegistrationExpired 
                                        ? "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200" 
                                        : "bg-[#FFD02F] hover:bg-[#e6ba25] text-gray-900"
                                    }`}
                                  >
                                    <UserPlus size={20} /> Invite Peserta
                                  </button>
                                )}
                              </div>
                              
                              <div className="flex flex-wrap gap-2">
                                {sortedMembers.map((m: any) => (
                                  <div key={m.member_id} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl shadow-sm">
                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 relative">
                                      <Image
                                        src={
                                          m.participants?.profiles?.profile_image
                                            ? supabase.storage
                                                .from("profiles")
                                                .getPublicUrl(
                                                  `participants/${m.participants.profiles.profile_image}`
                                                ).data.publicUrl
                                            : "/images/default-avatar.png"
                                        }
                                        alt="Profil"
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                    
                                    <span className="text-sm font-medium max-w-[120px] truncate text-gray-800">
                                      {m.participants?.profiles?.username || 'Peserta'} {m.role === 'leader' ? '(Ketua)' : ''}
                                    </span>
                                    
                                    {/* Tombol Kick (X) */}
                                    {currentUserRole === 'leader' && m.role !== 'leader' && !isRegistrationExpired && (
                                      <button onClick={() => handleKickMember(m.member_id)} className="text-red-400 hover:text-red-600 ml-1">
                                        <X size={20} />
                                      </button>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })()}

                        {/* INFO TAHAPAN */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                          <h2 className="font-bold text-sm mb-4">Detail Tahapan Lomba</h2>

                          <div className="space-y-3 text-[13px]">

                            <DetailItem
                              label="Tanggal Mulai"
                              value={new Date(tahap.start_date).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            />

                            <DetailItem
                              label="Tanggal Akhir"
                              value={new Date(tahap.end_date).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            />

                            {competition?.type === 'team' && (
                              <>
                                <DetailItem
                                  label="Min Peserta"
                                  value={`${competition.team_size_min} Orang`}
                                />
                                <DetailItem
                                  label="Max Peserta"
                                  value={`${competition.team_size_max} Orang`}
                                />
                              </>
                            )}

                            <DetailItem
                              label="Total Pendaftar Lomba"
                              value={
                                competition?.type === 'team'
                                  ? `${competition?.entries?.[0]?.count || 0} Tim`
                                  : `${competition?.entries?.[0]?.count || 0} Orang`
                              }
                            />

                          </div>
                        </div>

                        <button className="w-full bg-red-500 hover:bg-red-600 text-white border border-red-500 text-xs font-semibold py-3 rounded-xl flex justify-center items-center gap-2 transition">
                          <AlertTriangle size={14} /> Batal Ikut Lomba
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Konten tahap lain bisa ditambahkan menggunakan pola yang sama (Penyisihan, Final, dsb) */}
                  {!tahap.stage_name.toLowerCase().includes("pendaftaran") && (
                     <div className="p-6 text-center text-sm text-gray-500 bg-gray-50 rounded-xl border border-dashed">
                        Konten untuk tahap {tahap.stage_name} akan tersedia saat tahap dimulai.
                     </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* MODAL INVITE */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Tambah Anggota Tim</h3>
              <button onClick={() => setIsInviteModalOpen(false)}><X size={22}/></button>
            </div>
            <div className="flex gap-2 mb-4">
              <input 
                type="text" 
                placeholder="Cari username peserta..." 
                className="flex-1 border border-gray-300 rounded-lg px-3 py-3 text-sm"
                value={searchUsername}
                onChange={(e) => setSearchUsername(e.target.value)}
              />
              <button onClick={searchUsersToInvite} className="bg-[#1E62FF] text-white px-3 py-2 rounded-lg">Cari</button>
            </div>
            
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {searchResults.map(user => {
                const isAlreadyInTeam = members.some((m: any) => m.participants?.profile_id === user.profile_id);
                
                return (
                  <div key={user.profile_id} className="flex justify-between items-center border border-gray-100 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                        {user.profile_image ? (
                          <img src={supabase.storage.from('profiles').getPublicUrl(`participants/${user.profile_image}`).data.publicUrl} alt="Profil" className="w-full h-full object-cover" />
                        ) : (
                          <User size={20} className="m-auto mt-2 text-gray-400"/>
                        )}
                      </div>
                      <p className="text-sm font-bold text-gray-800">{user.username}</p>
                    </div>
                    
                    {isAlreadyInTeam ? (
                      <span className="text-sm font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded">Sudah di Tim</span>
                    ) : (
                      <button 
                        onClick={() => handleInviteMember(user.participant_id)} 
                        className="text-sm bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md font-semibold text-blue-600 transition-colors"
                      >
                        Tambah
                      </button>
                    )}
                  </div>
                );
              })}
              {searchResults.length === 0 && searchUsername && <p className="text-sm text-center text-gray-400 mt-4">Ketik nama dan klik cari</p>}
            </div>
          </div>
        </div>
      )}

      {/* MODAL PENDAFTARAN */}
      <EntryPaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        competitionData={competition}
        eventData={eventData}
        paymentData={paymentData}
      />
    </div>
  );
}