"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { Search, Save, ArrowRight } from "lucide-react";
import Link from "next/link";
// Sesuaikan import path Supabase dan komponenmu
import { supabase } from "@/lib/supabase";
import Toast from "@/components/ui/Toast";
import Pagination from "@/components/ui/Pagination";
import EvaluationTable from "@/components/ui/EvaluationTable";

export default function JudgingPage() {
  const params = useParams();
  const router = useRouter();
  const assignmentId = params.assignmentId;

  const [loading, setLoading] = useState(true);
  const [judgeId, setJudgeId] = useState<number | null>(null);
  const [headerInfo, setHeaderInfo] = useState<any>({});
  const [criteria, setCriteria] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);

  // State Form & Filter
  const [scores, setScores] = useState<Record<number, Record<number, number | string>>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // 'all' | 'graded' | 'ungraded'
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Toast State
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (message: string, type: string = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  useEffect(() => {
    fetchData();
  }, [assignmentId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. Ambil Judge ID & Info Assignment
      const { data: assignmentData, error: assignError } = await supabase
        .from("judge_assignments")
        .select(`
          judge_id,
          stage_id,
          stages (
            stage_name,
            competitions (
              competition_name, type,
              events (event_name)
            )
          )
        `)
        .eq("assignment_id", assignmentId)
        .single();

      if (assignError || !assignmentData) throw assignError;
      
      const stgId = assignmentData.stage_id;
      setJudgeId(assignmentData.judge_id);
      setHeaderInfo({
        eventName: assignmentData.stages.competitions.events.event_name,
        compName: assignmentData.stages.competitions.competition_name,
        stageName: assignmentData.stages.stage_name,
        compType: assignmentData.stages.competitions.type,
      });

      // 2. Ambil Kriteria
      const { data: critData } = await supabase
        .from("evaluation_criteria")
        .select("*")
        .eq("stage_id", stgId)
        .order("criteria_id", { ascending: true });
      setCriteria(critData || []);

      // 3. Ambil Submissions + Entry Members + Existing Evaluations
      const { data: subData } = await supabase
        .from("submissions")
        .select(`
          submission_id, file_url, link_url,
          entries (
            entry_name,
            entry_members (
              member_id,
              participants ( profiles ( username ) )
            )
          ),
          evaluations ( criteria_id, score, notes )
        `)
        .eq("stage_id", stgId);

      const formattedSubmissions = subData || [];
      setSubmissions(formattedSubmissions);

      // 4. Map Evaluasi sebelumnya ke state
      const initialScores: any = {};
      const initialNotes: any = {};
      
      formattedSubmissions.forEach((sub: any) => {
        // Filter evaluations hanya milik juri ini (dilakukan via mapping jika backend mengembalikan semua)
        // Idealnya query difilter `.eq('evaluations.judge_id', judgeId)` tapi postgrest bersarang kadang butuh rpc.
        // Kita asumsikan RLS atau kita set via client:
        const myEvals = sub.evaluations || []; 
        
        if (myEvals.length > 0) {
          initialScores[sub.submission_id] = {};
          myEvals.forEach((ev: any) => {
            initialScores[sub.submission_id][ev.criteria_id] = ev.score;
            if (ev.notes && !initialNotes[sub.submission_id]) {
               initialNotes[sub.submission_id] = ev.notes; // Ambil note dari kriteria pertama yang ada
            }
          });
        }
      });
      setScores(initialScores);
      setNotes(initialNotes);

    } catch (err) {
      console.error(err);
      showToast("Gagal memuat data", "error");
    } finally {
      setLoading(false);
    }
  };

  // --- Handlers ---
  const handleScoreChange = (submissionId: number, criteriaId: number, value: string) => {
    // Validasi rentang nilai 0-100
    let numVal = parseFloat(value);
    if (numVal > 100) value = "100";
    if (numVal < 0) value = "0";

    setScores((prev) => ({
      ...prev,
      [submissionId]: {
        ...(prev[submissionId] || {}),
        [criteriaId]: value,
      },
    }));
  };

  const handleNoteChange = (submissionId: number, value: string) => {
    setNotes((prev) => ({ ...prev, [submissionId]: value }));
  };

  const handleSaveAll = async () => {
    if (!judgeId) return;
    
    // Siapkan array data untuk upsert
    const upsertData: any[] = [];
    
    Object.keys(scores).forEach((subIdStr) => {
      const subId = parseInt(subIdStr);
      const subScores = scores[subId];
      const subNote = notes[subId] || null;

      Object.keys(subScores).forEach((critIdStr, idx) => {
        const critId = parseInt(critIdStr);
        const scoreVal = subScores[critId];
        
        if (scoreVal !== "" && scoreVal !== null && scoreVal !== undefined) {
          upsertData.push({
            submission_id: subId,
            judge_id: judgeId,
            criteria_id: critId,
            score: parseFloat(scoreVal.toString()),
            // Simpan note hanya di kriteria pertama untuk submission ini agar tidak redundan
            notes: idx === 0 ? subNote : null 
          });
        }
      });
    });

    if (upsertData.length === 0) {
      showToast("Tidak ada nilai baru untuk disimpan", "warning");
      return;
    }

    try {
      const { error } = await supabase
        .from('evaluations')
        .upsert(upsertData, { onConflict: 'submission_id, judge_id, criteria_id' });

      if (error) throw error;
      showToast("Perubahan berhasil tersimpan!", "success");
    } catch (error) {
      console.error(error);
      showToast("Gagal menyimpan perubahan", "error");
    }
  };

  // --- Handler Buka File (Signed URL) ---
  const handleOpenFile = async (filePath: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('submissions')
        .createSignedUrl(filePath, 60 * 60); // URL berlaku selama 1 jam (3600 detik)

      if (error) throw error;

      if (data?.signedUrl) {
        // Buka file di tab baru
        window.open(data.signedUrl, '_blank');
      }
    } catch (err) {
      console.error("Error generating signed URL:", err);
      showToast("Gagal membuka file karya. Pastikan akses Anda valid.", "error");
    }
  };

  // --- Filter & Pagination Logic ---
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      // 1. Filter Search
      const entryName = sub.entries?.entry_name?.toLowerCase() || "";
      if (searchQuery && !entryName.includes(searchQuery.toLowerCase())) return false;

      // 2. Filter Status Dinilai
      const subScores = scores[sub.submission_id] || {};
      const isGraded = criteria.length > 0 && criteria.every(c => 
        subScores[c.criteria_id] !== undefined && subScores[c.criteria_id] !== ""
      );

      if (filterStatus === "graded" && !isGraded) return false;
      if (filterStatus === "ungraded" && isGraded) return false;

      return true;
    });
  }, [submissions, searchQuery, filterStatus, scores, criteria]);

  // Pagination Slice
  const totalItems = filteredSubmissions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredSubmissions.slice(startIndex, startIndex + itemsPerPage);

  // Reset page when filter changes
  useEffect(() => setCurrentPage(1), [searchQuery, filterStatus, itemsPerPage]);

  if (loading) return <div className="p-8 text-center">Memuat halaman penilaian...</div>;

  return (
    <div className="w-full bg-white text-foreground">
      <Toast show={toast.show} message={toast.message} type={toast.type} />

      {/* HEADER */}
      <div className="bg-white mb-5 px-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <p className="text-xl font-bold text-primary">{headerInfo.eventName}</p>
            <h1 className="text-lg font-semibold text-gray-900">{headerInfo.compName}</h1>
            <p className="text-s text-gray-500 font-medium">Tahap: {headerInfo.stageName}</p>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Telusuri peserta..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Semua Status</option>
              <option value="graded">Sudah Dinilai</option>
              <option value="ungraded">Belum Dinilai</option>
            </select>
          </div>
        </div>
      </div>

      {/* STICKY ACTION BAR TOP */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wide">
            {headerInfo.compType === 'team' ? 'Tim' : 'Individu'}
          </span>
          <span className="text-sm text-gray-500 hidden sm:inline-block">
            Silahkan Simpan Perubahan Tabel Secara Berkala.
          </span>
        </div>
        
        <button
          onClick={handleSaveAll}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-sm font-medium rounded-lg hover:bg-yellow-600 transition"
        >
          <Save className="h-4 w-4" />
          Simpan Perubahan
        </button>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="w-full flex-1 py-6">
        <EvaluationTable 
          submissions={currentItems}
          criteria={criteria}
          competitionType={headerInfo.compType}
          scores={scores}
          notes={notes}
          onScoreChange={handleScoreChange}
          onNoteChange={handleNoteChange}
          onOpenFile={handleOpenFile}
          startIndex={startIndex}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          startIndex={startIndex}
          endIndex={startIndex + itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          itemName="Karya"
        />
      </div>

      {/* STICKY FOOTER NAVIGATION */}
      <div className="sticky bottom-0 z-20 px-6 py-3 flex items-center justify-between">
        <Link 
          href={`/judge/home/${assignmentId}/summary`}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition ml-auto"
        >
          Lanjut ke Rekap
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}