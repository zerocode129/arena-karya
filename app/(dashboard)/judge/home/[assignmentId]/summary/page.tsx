"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase"; 
import Toast from "@/components/ui/Toast";
import Pagination from "@/components/ui/Pagination";
import SummaryTable from "@/components/ui/SummaryTable";
import ConfirmPopup from "@/components/ui/ConfirmPopup";

export default function SummaryPage() {
  const params = useParams();
  const router = useRouter();
  const assignmentId = params.assignmentId;

  const [loading, setLoading] = useState(true);
  const [judgeId, setJudgeId] = useState<number | null>(null);
  const [headerInfo, setHeaderInfo] = useState<any>({});
  const [criteria, setCriteria] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  
  const [scores, setScores] = useState<Record<number, Record<number, number | string>>>({});
  const [ranks, setRanks] = useState<Record<number, { avg_judge: number; judge_rank: number }>>({});
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  const showToast = (message: string, type: string = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  useEffect(() => {
    fetchSummaryData();
  }, [assignmentId]);

  const fetchSummaryData = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. Ambil Info Assignment
      const { data: assignmentData, error: assignError } = await supabase
        .from("judge_assignments")
        .select(`
          judge_id, stage_id,
          stages (
            stage_name,
            competitions ( competition_name, type, events (event_name) )
          )
        `)
        .eq("assignment_id", assignmentId)
        .single();

      if (assignError || !assignmentData) throw assignError;
      
      const stgId = assignmentData.stage_id;
      const jId = assignmentData.judge_id;
      setJudgeId(jId);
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

      // 3. Ambil Submissions & Scores
      const { data: subData } = await supabase
        .from("submissions")
        .select(`
          submission_id, file_url, link_url,
          entries ( entry_name, entry_members ( member_id, participants ( profiles ( username ) ) ) ),
          evaluations ( criteria_id, score )
        `)
        .eq("stage_id", stgId);

      const formattedSubmissions = subData || [];
      
      // Ambil Ranks dari SQL View
      const { data: rankData } = await supabase
        .from("judge_submission_ranks")
        .select("*")
        .eq("judge_id", jId);

      // Map Scores & Ranks
      const initialScores: any = {};
      const initialRanks: any = {};
      
      formattedSubmissions.forEach((sub: any) => {
        const myEvals = sub.evaluations || [];
        if (myEvals.length > 0) {
          initialScores[sub.submission_id] = {};
          myEvals.forEach((ev: any) => {
            initialScores[sub.submission_id][ev.criteria_id] = ev.score;
          });
        }
      });

      rankData?.forEach((r: any) => {
        initialRanks[r.submission_id] = { avg_judge: r.avg_judge, judge_rank: r.judge_rank };
      });

      // Sort submissions berdasarkan Rank (1, 2, 3...)
      formattedSubmissions.sort((a, b) => {
        const rankA = initialRanks[a.submission_id]?.judge_rank ?? 9999;
        const rankB = initialRanks[b.submission_id]?.judge_rank ?? 9999;
        return rankA - rankB;
      });

      setSubmissions(formattedSubmissions);
      setScores(initialScores);
      setRanks(initialRanks);

    } catch (err) {
      console.error(err);
      showToast("Gagal memuat data rekap", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenFile = async (filePath: string) => {
    try {
      const { data, error } = await supabase.storage.from('submissions').createSignedUrl(filePath, 3600);
      if (error) throw error;
      if (data?.signedUrl) window.open(data.signedUrl, '_blank');
    } catch (err) {
      showToast("Gagal membuka file karya.", "error");
    }
  };

  const handleSelesaiClick = () => {
    // Validasi: Cek apakah semua submission memiliki nilai untuk semua kriteria
    let isIncomplete = false;
    for (const sub of submissions) {
      for (const crit of criteria) {
        if (scores[sub.submission_id]?.[crit.criteria_id] === undefined) {
          isIncomplete = true;
          break;
        }
      }
    }

    if (isIncomplete) {
      showToast("Gagal: Masih ada karya atau kriteria yang belum Anda nilai!", "error");
      return;
    }

    setIsPopupOpen(true);
  };

  const handleConfirmSelesai = async () => {
    setIsCompleting(true);
    try {
      const { error } = await supabase
        .from('judge_assignments')
        .update({ status: 'completed' })
        .eq('assignment_id', assignmentId);

      if (error) throw error;
      
      showToast("Penilaian berhasil diselesaikan!", "success");
      setIsPopupOpen(false);
      
      // Redirect ke riwayat setelah 1.5 detik
      setTimeout(() => {
        router.push('/judge/history');
      }, 1500);

    } catch (error) {
      console.error(error);
      showToast("Terjadi kesalahan sistem.", "error");
      setIsCompleting(false);
    }
  };

  // Pagination Logic
  const totalItems = submissions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = submissions.slice(startIndex, startIndex + itemsPerPage);

  if (loading) return <div className="p-8 text-center">Memuat halaman rekap...</div>;

  return (
    <div className="w-full bg-white text-foreground">
      <Toast show={toast.show} message={toast.message} type={toast.type} />
      
      <ConfirmPopup 
        isOpen={isPopupOpen}
        title={
          <>
            Selesaikan Penilaian Penjurian<br/>
            {headerInfo.stageName} ?
          </>
        }
        message="Nilai akan disimpan permanen ke Sistem dan status penugasan akan diselesaikan."
        onCancel={() => setIsPopupOpen(false)}
        onConfirm={handleConfirmSelesai}
      />

      {/* HEADER */}
      <div className="bg-white mb-5 px-4">
        <div>
          <p className="text-sm font-semibold text-blue-600">{headerInfo.eventName}</p>
          <h1 className="text-2xl font-bold text-gray-900">{headerInfo.compName}</h1>
          <p className="text-gray-500 font-medium">Tahap: {headerInfo.stageName} (Rangkuman Nilai)</p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="w-full flex-1 py-6">
        <SummaryTable 
          submissions={currentItems}
          criteria={criteria}
          competitionType={headerInfo.compType}
          scores={scores}
          ranks={ranks}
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
          href={`/judge/home/${assignmentId}`}
          className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-200 transition border border-gray-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali Menilai
        </Link>

        <button 
          onClick={handleSelesaiClick}
          disabled={isCompleting}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCompleting ? "Memproses..." : "Selesai Menilai"}
          <CheckCircle className="h-4 w-4" />
        </button>

      </div>
    </div>
  );
}