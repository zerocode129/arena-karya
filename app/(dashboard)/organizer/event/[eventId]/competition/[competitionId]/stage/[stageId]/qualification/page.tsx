"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Toast from "@/components/ui/Toast";
import QualificationTable from "@/components/competition/organizer/QualificationTable";
import CompetitionHeaderCard from "@/components/competition/organizer/CompetitionHeaderCard";

export default function QualificationPage() {
  const params = useParams();
  const router = useRouter();
  const competitionId = params.competitionId as string;
  const stageId = params.stageId as string; // Pastikan stageId didapat dari URL/Props

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // Data State
  const [competition, setCompetition] = useState<any>(null);
  const [stage, setStage] = useState<any>(null);
  const [judges, setJudges] = useState<any[]>([]);
  const [awardCategories, setAwardCategories] = useState<any[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  
  // Input State
  const [selectedQualifications, setSelectedQualifications] = useState<Record<number, boolean>>({});
  const [selectedAwards, setSelectedAwards] = useState<Record<number, number | "">>({});

  const showToast = (message: string, type: string = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Competition & Event (untuk organizer_id)
        const { data: compData } = await supabase
          .from("competitions")
          .select("*, events (event_name, organizer_id)")
          .eq("competition_id", competitionId)
          .single();
        setCompetition(compData);

        // 2. Fetch Stage & Timelines
        const { data: stageData } = await supabase
          .from("stages")
          .select("*, stage_timelines(*)")
          .eq("stage_id", stageId)
          .single();
        setStage(stageData);

        // 3. Fetch Juri yang ditugaskan ke babak ini[cite: 9]
        const { data: judgeData } = await supabase
          .from("judge_assignments")
          .select(`
            judge_id,
            judges ( institution, profiles ( username, profile_image ) )
          `)
          .eq("stage_id", stageId)
          .eq("status", "active")
          .limit(5); // Maksimal 5 juri sesuai request
        setJudges(judgeData || []);

        // 4. Fetch Gelar Juara (jika final)
        if (stageData?.stage_type === 'final') {
          const { data: awardData } = await supabase
            .from("award_categories")
            .select("*")
            .eq("organizer_id", compData.events.organizer_id)
            .order("order", { ascending: true });
          setAwardCategories(awardData || []);
        }

        // 5. Fetch Stage Participants + Entries + Submissions + Evaluations
        const { data: participants } = await supabase
          .from("stage_participants")
          .select(`
            stage_participant_id,
            qualification_status,
            entries (
              entry_id,
              entry_name,
              submissions (
                submission_id, file_url, link_url,
                evaluations ( judge_id, score )
              )
            )
          `)
          .eq("stage_id", stageId);

        // --- MENGOLAH DATA MATEMATIKA ---
        let processedRows: any[] = [];
        
        participants?.forEach(p => {
          // Cari submission milik stage ini (diasumsikan submission terakhir/pertama adalah milik stage ini)
          const submission = p.entries?.submissions?.[0]; 
          const evals = submission?.evaluations || [];

          // Kalkulasi rata-rata per juri
          const judgeScores: Record<number, number> = {};
          const judgeEvalCounts: Record<number, number> = {};

          evals.forEach((ev: any) => {
            if (!judgeScores[ev.judge_id]) {
              judgeScores[ev.judge_id] = 0;
              judgeEvalCounts[ev.judge_id] = 0;
            }
            judgeScores[ev.judge_id] += ev.score;
            judgeEvalCounts[ev.judge_id] += 1;
          });

          let totalScoreAllJudges = 0;
          let judgesCount = 0;

          Object.keys(judgeScores).forEach(jId => {
            const avgForJudge = judgeScores[Number(jId)] / judgeEvalCounts[Number(jId)];
            judgeScores[Number(jId)] = avgForJudge; // Replace sum with average
            
            totalScoreAllJudges += avgForJudge;
            judgesCount += 1;
          });

          // Skor Akhir = Rata-rata dari skor rata-rata semua juri
          const finalScore = judgesCount > 0 ? (totalScoreAllJudges / judgesCount) : 0;

          processedRows.push({
            participantId: p.stage_participant_id,
            entryId: p.entries?.entry_id,
            entryName: p.entries?.entry_name || "Tanpa Nama",
            fileUrl: submission?.file_url,
            linkUrl: submission?.link_url,
            judgeScores,
            finalScore,
            rank: 0, // Akan dihitung setelah di-sort
            dbStatus: p.qualification_status
          });
        });

        // Sorting by Final Score Descending
        processedRows.sort((a, b) => b.finalScore - a.finalScore);

        // Terapkan Rank & Auto-Check Logic
        const initialChecks: Record<number, boolean> = {};
        const isFinal = stageData?.stage_type === 'final';
        const maxQualified = stageData?.max_qualified || 0;

        processedRows.forEach((row, index) => {
          row.rank = index + 1;
          
          // Logika Kelulusan: Jika status di DB sudah 'qualified', tetapkan true
          if (row.dbStatus === 'qualified') {
            initialChecks[row.participantId] = true;
          } 
          // Logika Auto-Check: Jika belum final, dan masuk kuota ranking teratas
          else if (!isFinal && maxQualified > 0 && row.rank <= maxQualified && row.finalScore > 0) {
            initialChecks[row.participantId] = true;
          } else {
            initialChecks[row.participantId] = false;
          }
        });

        setRows(processedRows);
        setSelectedQualifications(initialChecks);

      } catch (error: any) {
        showToast(error.message || "Gagal memuat data", "error");
      } finally {
        setLoading(false);
      }
    };

    if (competitionId && stageId) fetchData();
  }, [competitionId, stageId]);

  // --- Handlers ---
  const handleToggleQualification = (participantId: number) => {
    setSelectedQualifications(prev => ({
      ...prev,
      [participantId]: !prev[participantId]
    }));
  };

  const handleAwardChange = (participantId: number, categoryId: number | "") => {
    setSelectedAwards(prev => ({
      ...prev,
      [participantId]: categoryId
    }));
    
    // Auto qualified jika dapat juara
    if (categoryId !== "") {
      setSelectedQualifications(prev => ({ ...prev, [participantId]: true }));
    }
  };

  const handleOpenFile = async (filePath: string) => {
    try {
      const { data, error } = await supabase.storage.from('submissions').createSignedUrl(filePath, 3600);
      if (error) throw error;
      if (data?.signedUrl) window.open(data.signedUrl, '_blank');
    } catch (err) {
      showToast("Gagal membuka file", "error");
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const isFinal = stage.stage_type === 'final';
      
      // 1. Update Qualification Status di stage_participants
      const updatePromises = rows.map(row => {
        const isQualified = selectedQualifications[row.participantId];
        return supabase
          .from("stage_participants")
          .update({ 
            qualification_status: isQualified ? 'qualified' : 'eliminated',
            final_score: row.finalScore,
            rank_position: row.rank
          })
          .eq("stage_participant_id", row.participantId);
      });

      await Promise.all(updatePromises);

      // 2. Jika Final, Simpan Gelar Juara ke tabel awards
      if (isFinal) {
        // Untuk tabel awards, constraint 'decided_by' membutuhkan judge_id[cite: 3].
        // Karena organizer yang mengeksekusi, kita harus mem-bypass dengan mengambil judge_id pertama sebagai perwakilan, 
        // atau pastikan database mengizinkan organizer mengisinya.
        const representativeJudgeId = judges.length > 0 ? judges[0].judge_id : null;

        const awardInserts: any[] = [];
        rows.forEach(row => {
          const awardId = selectedAwards[row.participantId];
          if (awardId && representativeJudgeId) {
            awardInserts.push({
              category_id: awardId,
              entry_id: row.entryId,
              decided_by: representativeJudgeId
            });
          }
        });

        if (awardInserts.length > 0) {
          // Hapus award lama untuk stage ini jika perlu (opsional, tergantung logic bisnis)
          await supabase.from("awards").insert(awardInserts);
        }
      }

      showToast(isFinal ? "Juara berhasil diumumkan!" : "Kelulusan berhasil disimpan!", "success");
      
      // Redirect kembali ke timeline setelah 2 detik
      setTimeout(() => router.back(), 2000);
      
    } catch (error: any) {
      showToast(error.message || "Terjadi kesalahan saat menyimpan", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-gray-50">Memuat data...</div>;

  const isFinal = stage?.stage_type === 'final';

  return (
    <div className="min-h-screen bg-white">
      <Toast show={toast.show} message={toast.message} type={toast.type} />

      <div className="flex justify-between items-center mb-6">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black">
          <ChevronLeft className="text-xl" />
          Kembali ke babak {stage?.title || ''}
        </button>
      </div>

      <CompetitionHeaderCard 
        competitionName={competition?.competition_name}
        status={competition?.status}
        activeStageName={`Babak ${stage?.stage_name}`}
        activeTimelineType={isFinal ? "award" : "announcement"}
        participantCount={rows.length}
      />

      <div className="mt-8 mb-4 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{isFinal ? "Pengumuman Juara" : "Kelulusan Peserta"}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {isFinal ? "Tetapkan gelar juara berdasarkan hasil akhir penjurian." : "Tentukan peserta yang berhak lolos ke babak selanjutnya."}
          </p>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={18} />
          {saving ? "Menyimpan..." : (isFinal ? "Umumkan Juara" : "Loloskan Peserta")}
        </button>
      </div>

      <QualificationTable 
        isFinal={isFinal}
        judges={judges}
        rows={rows}
        awardCategories={awardCategories}
        selectedQualifications={selectedQualifications}
        selectedAwards={selectedAwards}
        onToggleQualification={handleToggleQualification}
        onAwardChange={handleAwardChange}
        onOpenFile={handleOpenFile}
      />
    </div>
  );
}