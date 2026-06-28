"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { Icon } from "@iconify/react";
import { supabase } from "@/lib/supabase"; 
import { useSearchParams } from "next/navigation";
import DashboardBannerHeader from "@/components/ui/DashboardBannerHeader";
import FilterDropdown from "@/components/ui/FilterDropdown";
import Toast from "@/components/ui/Toast";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Pagination from "@/components/ui/Pagination";
import { getStudentIdCardUrl } from "@/services/url/getStudentIdCardUrl";

type VerificationStatus = "pending" | "verified" | "rejected";

interface MemberItem {
  memberId: number;
  participantId: number;
  username: string;
  eventName: string;
  eventStatus: string;
  competitionName: string;
  competitionStatus: string;
  entryType: "team" | "individual";
  entryName: string;
  role: string;
  institution: string;
  studentId: string;
  studentIdPhoto: string | null;
  status: VerificationStatus;
  createdAt: string;
}

function getStatusConfig(status: VerificationStatus) {
  switch (status) {
    case "verified":
      return { label: "Terverifikasi", bg: "bg-[#C9E0FF]", text: "text-[#1A73E8]" };
    case "rejected":
      return { label: "Ditolak", bg: "bg-[#D04B33]/20", text: "text-[#D04B33]" };
    case "pending":
    default:
      return { label: "Pending", bg: "bg-[#FFF1C8]", text: "text-[#B28507]" };
  }
}

function VerificationContent() {
  const searchParams = useSearchParams();

  const [members, setMembers] = useState<MemberItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<MemberItem | null>(null);
  
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState(searchParams.get("event") || "");
  const [competitionFilter, setCompetitionFilter] = useState(searchParams.get("competition") || "");
  const [statusFilter, setStatusFilter] = useState(searchParams.get("status") || "pending"); 
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  
  const [showApprovePopup, setShowApprovePopup] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "success", message: "" });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const showToast = (message: string, type: "success" | "error" | "warning" = "success") => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: "success", message: "" }), 3000);
  };

  const truncateText = (text: string, maxLength: number = 15) => {
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const { data: userData, error: authError } = await supabase.auth.getUser();
        if (authError || !userData?.user?.id) throw new Error("Gagal mengambil data akun");

        const userId = userData.user.id;

        const { data, error } = await supabase
          .from("entry_members")
          .select(`
            member_id,
            participant_id,
            role,
            status,
            joined_at,
            entries!inner (
              entry_name,
              entry_type,
              competitions!inner (
                competition_name,
                status,
                events!inner (
                  event_name,
                  status,
                  organizers!inner (
                    profile_id
                  )
                )
              )
            ),
            participants!inner (
              participant_id,
              profile_id,
              participant_education (
                institution_name,
                student_id,
                student_id_photo
              )
            )
          `)
          .eq("entries.competitions.events.organizers.profile_id", userId);

        if (error) throw error;

        // Fetch usernames from public_profiles
        const profileIds = [...new Set(data.map((d: any) => d.participants?.profile_id).filter(Boolean))];
        let profilesMap: Record<string, string> = {};
        
        if (profileIds.length > 0) {
          const { data: publicProfiles, error: profileError } = await supabase
            .from("public_profiles")
            .select("id, username")
            .in("id", profileIds);
            
          if (!profileError && publicProfiles) {
            profilesMap = publicProfiles.reduce((acc: any, curr: any) => {
              acc[curr.id] = curr.username;
              return acc;
            }, {});
          }
        }

        const formattedData: MemberItem[] = data.map((item: any) => {
          const edu = Array.isArray(item.participants?.participant_education)
            ? item.participants.participant_education[0]
            : item.participants?.participant_education;

          return {
            memberId: item.member_id,
            participantId: item.participant_id,
            username: profilesMap[item.participants?.profile_id] || "Unknown",
            eventName: item.entries?.competitions?.events?.event_name || "Unknown Event",
            eventStatus: item.entries?.competitions?.events?.status || "draft",
            competitionName: item.entries?.competitions?.competition_name || "Unknown Competition",
            competitionStatus: item.entries?.competitions?.status || "draft",
            entryType: item.entries?.entry_type || "individual",
            entryName: item.entries?.entry_name || "Unknown Entry",
            role: item.role,
            institution: edu?.institution_name || "-",
            studentId: edu?.student_id || "-",
            studentIdPhoto: edu?.student_id_photo || null,
            status: item.status || "pending",
            createdAt: item.joined_at,
          };
        });

        setMembers(formattedData);
      } catch (error: any) {
        showToast(error.message, "error");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMembers();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, eventFilter, competitionFilter, statusFilter, sortOrder]);

  const handleUpdateStatus = async (memberId: number, newStatus: VerificationStatus) => {
    try {
      const { error } = await supabase
        .from("entry_members")
        .update({
          status: newStatus
        })
        .eq("member_id", memberId);

      if (error) throw error;
      
      setMembers((prev) =>
        prev.map((item) =>
          item.memberId === memberId ? { ...item, status: newStatus } : item
        )
      );

      // Reset pilihan agar detail kembali kosong jika difilter berdasarkan status saat ini
      if (selectedMember?.memberId === memberId) {
        setSelectedMember(null);
      }

      showToast(`Peserta berhasil ${newStatus === "verified" ? "diverifikasi" : "ditolak"}`, newStatus === "verified" ? "success" : "error");
    } catch (error: any) {
      showToast(error.message, "error");
    } finally {
      setShowApprovePopup(false);
      setShowRejectPopup(false);
    }
  };

  const eventOptions = useMemo(() => {
    const activeEvents = members.filter((item) => item.eventStatus === "active").map((item) => item.eventName);
    return [{ label: "Semua Event", value: "" }, ...[...new Set(activeEvents)].map((v) => ({ label: v, value: v }))];
  }, [members]);

  const competitionOptions = useMemo(() => {
    const activeComps = members.filter((item) => item.competitionStatus === "active").map((item) => item.competitionName);
    return [{ label: "Semua Lomba", value: "" }, ...[...new Set(activeComps)].map((v) => ({ label: v, value: v }))];
  }, [members]);

  const statusOptions = [
    { label: "Pending", value: "pending" },
    { label: "Terverifikasi", value: "verified" },
    { label: "Ditolak", value: "rejected" },
  ];

  const sortOptions = [
    { label: "Terbaru", value: "desc" },
    { label: "Terlama", value: "asc" },
  ];

  // LOGIKA FILTER TABEL
  const filteredMembers = useMemo(() => {
    let result = members.filter((member) => {
      const kw = search.toLowerCase();
      const matchSearch = member.username.toLowerCase().includes(kw) || member.eventName.toLowerCase().includes(kw) || member.competitionName.toLowerCase().includes(kw) || member.studentId.toLowerCase().includes(kw);
      const matchEvent = !eventFilter || member.eventName === eventFilter;
      const matchCompetition = !competitionFilter || member.competitionName === competitionFilter;
      const matchStatus = !statusFilter || member.status === statusFilter;

      return matchSearch && matchEvent && matchCompetition && matchStatus;
    });

    result.sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === "desc" ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [members, search, eventFilter, competitionFilter, statusFilter, sortOrder]);

  const totalItems = filteredMembers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMembers = filteredMembers.slice(startIndex, endIndex);

  const totalMembers = members.length;
  const verifiedCount = members.filter((i) => i.status === "verified").length;
  const pendingCount = members.filter((i) => i.status === "pending").length;
  const rejectedCount = members.filter((i) => i.status === "rejected").length;

  return (
    <div className="min-screen-h bg-white">
      <DashboardBannerHeader
        title="Verifikasi Data Peserta"
        subtitle="Verifikasi kartu identitas (NISN/NIM/Student ID) peserta lomba."
        searchQuery={search}
        onSearchChange={(e: any) => setSearch(e.target.value)}
        searchPlaceholder="Cari peserta, ID, event, atau lomba..."
        customFilters={
          <>
            <FilterDropdown 
              value={eventFilter} 
              onChange={setEventFilter} 
              options={eventOptions} 
              label={truncateText(eventFilter || "Semua Event", 20)} 
            />
            <FilterDropdown 
              value={competitionFilter} 
              onChange={setCompetitionFilter} 
              options={competitionOptions} 
              label={truncateText(competitionFilter || "Semua Lomba", 20)} 
            />
            <FilterDropdown 
              value={statusFilter} 
              onChange={setStatusFilter} 
              options={statusOptions} 
              label={statusOptions.find(o => o.value === statusFilter)?.label || ""} 
            />
            <FilterDropdown value={sortOrder} onChange={(val) => setSortOrder(val as any)} options={sortOptions} label={sortOrder === "desc" ? "Terbaru" : "Terlama"} />
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-6 mx-6">
        <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
          <p className="text-sm text-[#777777]">Total Peserta</p>
          <h2 className="text-3xl font-bold mt-2 text-[#2A2A2A]">{totalMembers}</h2>
        </div>
        <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
          <p className="text-sm text-[#777777]">Terverifikasi</p>
          <h2 className="text-3xl font-bold mt-2 text-[#1A73E8]">{verifiedCount}</h2>
        </div>
        <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
          <p className="text-sm text-[#777777]">Pending</p>
          <h2 className="text-3xl font-bold mt-2 text-[#B28507]">{pendingCount}</h2>
        </div>
        <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
          <p className="text-sm text-[#777777]">Ditolak</p>
          <h2 className="text-3xl font-bold mt-2 text-[#D04B33]">{rejectedCount}</h2>
        </div>
      </div>

      <div className="grid grid-cols-[1.6fr_1fr] gap-6 mx-6 pb-6">
        <div className="bg-white border border-[#ECECEC] rounded-xl overflow-hidden min-h-[500px]">
          <div className="grid grid-cols-[50px_1.5fr_1.8fr_1fr_1fr] px-5 py-4 border-b border-[#ECECEC] bg-[#FAFAFA]">
            <div className="text-sm font-medium text-[#777777]">No</div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#777777]"><Icon icon="mdi:account" /> Peserta</div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#777777]"><Icon icon="mdi:shape-outline" /> Event / Lomba</div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#777777]"><Icon icon="mdi:card-account-details" /> ID Card</div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#777777]"><Icon icon="mdi:information-outline" /> Status</div>
          </div>

          <div className="p-3">
            {isLoading ? (
              <div className="flex justify-center py-20 text-[#777777]">Loading...</div>
            ) : paginatedMembers.length === 0 ? (
              <div className="flex justify-center py-20 text-[#777777]">Tidak ada data peserta yang perlu diproses.</div>
            ) : (
              paginatedMembers.map((member, index) => {
                const selected = selectedMember?.memberId === member.memberId;
                const status = getStatusConfig(member.status);
                const nomorUrut = startIndex + index + 1;

                return (
                  <div
                    key={member.memberId}
                    onClick={() => setSelectedMember(member)}
                    className={`mb-2 cursor-pointer transition-all duration-200 grid grid-cols-[50px_1.5fr_1.8fr_1fr_1fr] px-4 py-4 rounded-xl border items-center ${selected ? "border-[#1A73E8] shadow-md bg-[#F9FBFF]" : "border-transparent hover:bg-[#FAFAFA]"}`}
                  >
                    <div className="flex items-center text-sm text-[#777777]">{nomorUrut}</div>
                    <div className="flex flex-col">
                      <p className="font-medium text-[#2A2A2A]">{member.username}</p>
                      <p className="text-xs text-[#777777] truncate mt-0.5">{member.institution}</p>
                    </div>
                    <div>
                      <p className="font-medium text-[#2A2A2A] truncate pr-2">{member.eventName}</p>
                      <p className="text-sm text-[#777777] mt-1 truncate pr-2">{member.competitionName}</p>
                      <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#1A73E8] bg-[#C9E0FF] px-3 py-1 text-xs text-[#1A73E8]">
                        {member.entryType === "team" ? (
                          <><span>{member.entryName}</span><span className="w-[3px] h-[3px] rounded-full bg-current" /><span>{member.role === 'leader' ? 'Ketua' : 'Anggota'}</span></>
                        ) : (<span>Individu</span>)}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="rounded-md bg-[#F4F4F4] px-3 py-1.5 text-sm font-mono text-[#2A2A2A] truncate max-w-[120px]" title={member.studentId}>
                        {member.studentId}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${status.bg} ${status.text}`}>
                        <span className="w-[5px] h-[5px] rounded-full bg-current" />
                        <span className="text-sm font-medium">{status.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 pb-5 border-t border-[#ECECEC]">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                startIndex={startIndex}
                endIndex={endIndex}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={(items) => {
                  setItemsPerPage(items);
                  setCurrentPage(1);
                }}
                itemName="peserta"
              />
            </div>
          )}
        </div>

        <div className="bg-white border border-[#ECECEC] rounded-xl p-5 min-h-[500px]">
          {!selectedMember ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-24">
              <Icon icon="mdi:account-box-outline" className="text-7xl text-[#D8D7D7]" />
              <h3 className="mt-5 text-lg font-semibold text-[#2A2A2A]">Pilih Peserta</h3>
              <p className="mt-2 text-sm text-[#777777] max-w-[260px]">Klik salah satu baris peserta untuk memeriksa kartu identitas.</p>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-[16px] text-[#2A2A2A] font-semibold">Foto Kartu Identitas</h3>
                  <p className="text-[14px] text-[#777777] mt-1">NISN/NIM: <span className="text-[#1A73E8] font-medium">{selectedMember.studentId}</span></p>
                </div>
                {selectedMember.studentIdPhoto && (
                  <a href={getStudentIdCardUrl(selectedMember.studentIdPhoto)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-[#1A73E8] text-white px-4 py-2 text-sm hover:bg-[#155BB5] transition-colors">
                    <Icon icon="mdi:open-in-new" className="text-lg" /><span>Buka Penuh</span>
                  </a>
                )}
              </div>

              <div className="border border-[#ECECEC] rounded-xl overflow-hidden bg-[#F8F8F8] flex items-center justify-center min-h-[300px]">
                {!selectedMember.studentIdPhoto ? (
                  <div className="text-[#777777] text-sm flex flex-col items-center">
                    <Icon icon="mdi:image-off-outline" className="text-4xl mb-2 text-[#D8D7D7]" /> 
                    Peserta belum mengunggah foto kartu identitas.
                  </div>
                ) : (
                  <img src={getStudentIdCardUrl(selectedMember.studentIdPhoto)} alt="ID Card Proof" className="w-full max-h-[400px] object-contain bg-[#F8F8F8]" />
                )}
              </div>

              {selectedMember.status === "pending" && (
                <div className="mt-6">
                  <div className="flex flex-col gap-3 mt-4">
                    <button onClick={() => setShowApprovePopup(true)} className="h-[48px] rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors">
                      Terima (Verify)
                    </button>
                    <button onClick={() => setShowRejectPopup(true)} className="h-[48px] rounded-xl border border-red-600 text-red-600 font-semibold hover:bg-red-50 transition-colors">
                      Tolak Peserta (Reject)
                    </button>
                  </div>
                </div>
              )}

              {selectedMember.status === "verified" && (
                <div className="mt-6 text-center py-4 bg-green-50 rounded-xl border border-green-100">
                  <p className="font-semibold text-[16px] text-green-600 flex items-center justify-center gap-2"><Icon icon="mdi:check-circle" className="text-xl" /> Peserta Telah Diverifikasi</p>
                </div>
              )}

              {selectedMember.status === "rejected" && (
                <div className="mt-6 text-center py-4 bg-red-50 rounded-xl border border-red-100">
                  <p className="font-semibold text-[16px] text-[#D04B33] flex items-center justify-center gap-2"><Icon icon="mdi:close-circle" className="text-xl" /> Verifikasi Peserta Ditolak</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ConfirmPopup isOpen={showApprovePopup} title="Terima Peserta?" message={`Apakah Anda yakin identitas peserta ${selectedMember?.username} valid?`} onCancel={() => setShowApprovePopup(false)} onConfirm={() => selectedMember && handleUpdateStatus(selectedMember.memberId, "verified")} />
      <ConfirmPopup isOpen={showRejectPopup} title="Tolak Peserta?" message={`Apakah Anda yakin ingin menolak peserta ${selectedMember?.username}? Identitas tidak valid.`} onCancel={() => setShowRejectPopup(false)} onConfirm={() => {
          if (!selectedMember) return;
          handleUpdateStatus(selectedMember.memberId, "rejected");
      }} />
      <Toast show={toast.show} type={toast.type as any} message={toast.message} />
    </div>
  );
}

export default function OrganizerVerificationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Memuat data...</div>}>
      <VerificationContent />
    </Suspense>
  );
}