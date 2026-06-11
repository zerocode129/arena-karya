"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchJudgeAssignments } from '@/services/judge/judgeAssignments'

export default function JudgeHomePage() {
  type Assignment = {
    assignment_id: number;
    status: string;
    stages: any;
  };

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Panggil fungsi fetch data di atas
    fetchJudgeAssignments().then(data => {
      setAssignments(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Memuat tugas...</p>;
  if (assignments.length === 0) return <p>Belum ada tugas penjurian aktif.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {assignments.map((task) => {
        // Ambil timeline khusus untuk penjurian
        const judgingTimeline = task.stages.stage_timelines.find(
          (t) => t.timeline_type === 'judging'
        );

        // Logika pengecekan tombol "Nilai"
        const now = new Date();
        const startDate = judgingTimeline ? new Date(judgingTimeline.start_date) : null;
        const endDate = judgingTimeline ? new Date(judgingTimeline.end_date) : null;
        
        const isJudgingTime = startDate && endDate && (now >= startDate && now <= endDate);
        const canGrade = isJudgingTime && task.status === 'active';

        // Format tipe lomba
        const competitionType = task.stages.competitions.type === 'team' ? 'Tim' : 'Individu';

        return (
          <div key={task.assignment_id} className="border rounded-lg p-5 shadow-sm bg-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-blue-600 mb-1">
                {task.stages.competitions.events.event_name}
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                {task.stages.competitions.competition_name}
              </h3>
              <p className="text-sm font-medium text-gray-600 mb-4">
                Babak: {task.stages.stage_name}
              </p>

              <div className="text-sm text-gray-500 space-y-1 mb-4">
                <p>📍 {task.stages.competitions.events.location || 'Online/Belum ditentukan'}</p>
                <p>👥 Tipe: {competitionType}</p>
                {startDate && endDate ? (
                  <p>📅 {startDate.toLocaleDateString('id-ID')} - {endDate.toLocaleDateString('id-ID')}</p>
                ) : (
                  <p className="text-red-500">Jadwal belum diatur</p>
                )}
              </div>
            </div>

            {/* Tombol Nilai dengan validasi */}
            {canGrade ? (
              <Link 
                href={`/judge/home/${task.assignment_id}`} 
                className="w-full text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              >
                Nilai Karya
              </Link>
            ) : (
              <button 
                disabled 
                className="w-full bg-gray-200 text-gray-500 py-2 rounded cursor-not-allowed"
                title="Penjurian belum dimulai atau sudah ditutup"
              >
                {now < startDate ? 'Penjurian Belum Dimulai' : 'Penjurian Ditutup'}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}