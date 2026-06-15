"use client"

import { supabase } from "@/lib/supabase";

// Tambahkan keyword 'export' di depannya
export async function fetchJudgeAssignments() {
    const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) throw new Error("User tidak terautentikasi")

  // 2. Query data tugas juri beserta relasinya
  const { data: assignments, error } = await supabase
    .from('judge_assignments')
    .select(`
      assignment_id,
      status,
      judges!inner ( profile_id ),
      stages!inner (
        stage_name,
        competitions!inner (
          competition_name,
          type,
          events!inner (
            event_name,
            location
          )
        ),
        stage_timelines (
          timeline_type,
          start_date,
          end_date
        )
      )
    `)
    .eq('judges.profile_id', user.id)
    .eq('status', 'active'); // Sesuai syarat: tampilkan yang statusnya active

  if (error) {
    console.error("Error fetching assignments:", error);
    return [];
  }

  return assignments;
}