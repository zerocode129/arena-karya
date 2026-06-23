import { supabase } from "@/lib/supabase";

export async function fetchJudgeData(mode: 'active' | 'history' | 'all' = 'all') {
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) throw new Error("User tidak terautentikasi")

  // Dapatkan judge_id berdasarkan profile_id (UUID)
  const { data: judgeData, error: judgeError } = await supabase
    .from('judges')
    .select('judge_id')
    .eq('profile_id', user.id)
    .single();

  if (judgeError || !judgeData) throw new Error("Profil juri tidak ditemukan");
  
  const currentJudgeId = judgeData.judge_id;

  // Fetch undangan baru
  let pendingInvitations = 0;
  if (mode === 'active' || mode === 'all') {
    const { count, error: inviteError } = await supabase
      .from('judge_invitations')
      .select('*', { count: 'exact', head: true })
      .eq('judge_id', currentJudgeId)
      .eq('status', 'pending');
      
    if (!inviteError) pendingInvitations = count || 0;
  }

  // Tarik data penugasan menggunakan judge_id
  const { data: assignments, error: assignError } = await supabase
    .from('judge_assignments')
    .select(`
      assignment_id,
      status,
      stages!inner (
        stage_id,
        stage_name,
        competition_id,
        competitions!inner (
          competition_id,
          competition_name,
          type,
          event_id,
          events!inner (
            event_id,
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
    .eq('judge_id', currentJudgeId);

  if (assignError) throw assignError;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  let eventIds = new Set<number>();
  let competitionIds = new Set<number>();
  let activeCount = 0;
  const parsedTasks: any[] = [];

  const expiredAssignmentIds: number[] = [];

  assignments?.forEach((row: any) => {
    const stage = row.stages;
    const comp = stage?.competitions;
    const event = comp?.events;

    const judgingTimeline = stage?.stage_timelines?.find(
      (t: any) => t.timeline_type === 'judging'
    );

    const startDate = judgingTimeline ? new Date(judgingTimeline.start_date) : new Date();
    const endDate = judgingTimeline ? new Date(judgingTimeline.end_date) : new Date();
    const taskEndDate = new Date(endDate);
    taskEndDate.setHours(23, 59, 59, 999);

    const isCancelled = row.status === 'cancelled';
    const isCompleted = now > taskEndDate;

    if (row.status === 'active' && isCompleted) {
      expiredAssignmentIds.push(row.assignment_id);
      row.status = 'completed';
    }

    if (event?.event_id) eventIds.add(event.event_id);
    if (comp?.competition_id) competitionIds.add(comp.competition_id);
    if (row.status === 'active') activeCount++;

    // Filter Active vs History
    let isMatch = false;
    if (mode === 'active') {
      isMatch = row.status === 'active' && !isCompleted && !isCancelled;
    } else if (mode === 'history') {
      isMatch = isCancelled || isCompleted;
    } else {
      isMatch = true;
    }

    if (isMatch) {
      parsedTasks.push({
        id: row.assignment_id,
        eventId: event?.event_id,
        competitionId: comp?.competition_id,
        eventName: event?.event_name || 'Event Tidak Diketahui',
        competitionName: comp?.competition_name || 'Lomba Tidak Diketahui',
        stageName: stage?.stage_name || 'Babak Tidak Diketahui',
        startDate,
        endDate: taskEndDate,
        type: comp?.type === 'team' ? 'Tim' : comp?.type === 'individual' ? 'Individu' : comp?.type,
        location: event?.location || 'Online',
        statusAssignment: row.status,
      });
    }
  });

  // UPDATE KE DATABASE JIKA ADA YANG KEDALUWARSA
  if (expiredAssignmentIds.length > 0) {
    supabase
      .from('judge_assignments')
      .update({ status: 'completed' })
      .in('assignment_id', expiredAssignmentIds)
      .then(({ error: updateError }) => {
        if (updateError) {
          console.error("Gagal mengupdate status tugas yang kedaluwarsa ke database:", updateError);
        } else {
          console.log(`Berhasil mengupdate ${expiredAssignmentIds.length} tugas menjadi completed.`);
        }
      });
  }

  return {
    tasks: parsedTasks,
    stats: {
      totalEvent: eventIds.size,
      karyaDinilai: competitionIds.size,
      tugasAktif: activeCount,
      undanganBaru: pendingInvitations,
    }
  };
}