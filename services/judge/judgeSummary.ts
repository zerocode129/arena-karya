import { supabase } from "@/lib/supabase";

export async function getAssignmentSummary(assignmentId: string | number) {
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Anda belum login");

  // Ambil Info Assignment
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

  if (assignError || !assignmentData) {
    throw new Error("Gagal mengambil data penugasan atau penugasan tidak ditemukan.");
  }

  const stageId = assignmentData.stage_id;
  const judgeId = assignmentData.judge_id;
  
  const headerInfo = {
    eventName: assignmentData.stages.competitions.events.event_name,
    compName: assignmentData.stages.competitions.competition_name,
    stageName: assignmentData.stages.stage_name,
    compType: assignmentData.stages.competitions.type,
  };

  // Ambil Kriteria
  const { data: criteria, error: critError } = await supabase
    .from("evaluation_criteria")
    .select("*")
    .eq("stage_id", stageId)
    .order("criteria_id", { ascending: true });

  if (critError) throw critError;

  // Ambil Submissions & Scores
  const { data: subData, error: subError } = await supabase
    .from("submissions")
    .select(`
      submission_id, file_url, link_url,
      entries ( entry_name, entry_members ( member_id, participants ( profiles ( username ) ) ) ),
      evaluations ( criteria_id, score )
    `)
    .eq("stage_id", stageId);

  if (subError) throw subError;
  const rawSubmissions = subData || [];

  // Ambil Ranks dari SQL View
  const { data: rankData, error: rankError } = await supabase
    .from("judge_submission_ranks")
    .select("*")
    .eq("judge_id", judgeId);

  if (rankError) throw rankError;

  // Map Scores & Ranks
  const scores: Record<number, Record<number, number | string>> = {};
  const ranks: Record<number, { avg_judge: number; judge_rank: number }> = {};

  rawSubmissions.forEach((sub: any) => {
    const myEvals = sub.evaluations || [];
    if (myEvals.length > 0) {
      scores[sub.submission_id] = {};
      myEvals.forEach((ev: any) => {
        scores[sub.submission_id][ev.criteria_id] = ev.score;
      });
    }
  });

  rankData?.forEach((r: any) => {
    ranks[r.submission_id] = { avg_judge: r.avg_judge, judge_rank: r.judge_rank };
  });

  // Sort submissions berdasarkan Rank (1, 2, 3...)
  rawSubmissions.sort((a, b) => {
    const rankA = ranks[a.submission_id]?.judge_rank ?? 9999;
    const rankB = ranks[b.submission_id]?.judge_rank ?? 9999;
    return rankA - rankB;
  });

  return {
    judgeId,
    stageId,
    headerInfo,
    criteria: criteria || [],
    submissions: rawSubmissions,
    scores,
    ranks,
  };
}