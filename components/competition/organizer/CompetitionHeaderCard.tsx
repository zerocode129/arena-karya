"use client";

import { Flag, List, Users } from "lucide-react";

interface CompetitionHeaderCardProps {
  competitionName: string;
  status: string;
  minStartDate?: string | null;
  maxEndDate?: string | null;
  activeStageName?: string | null;
  activeTimelineType?: string | null;
  participantCount: number;
}

// Helpers
const formatDate = (dateString?: string | null) => {
  if (!dateString) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
};

const translateTimeline = (type: string) => {
  const map: Record<string, string> = {
    registration: "Pendaftaran",
    submission: "Pengumpulan",
    judging: "Penjurian",
    announcement: "Pengumuman",
    award: "Penghargaan",
  };
  return map[type] || type;
};

// Map Stage Name ke Romawi
const formatStageToRoman = (stageName?: string | null) => {
  if (!stageName) return "-";
  const lowerName = stageName.toLowerCase();
  
  if (lowerName === "pendaftaran") return "I";
  if (lowerName.startsWith("babak ")) return stageName.substring(6).trim();
  
  return stageName;
};

export default function CompetitionHeaderCard({
  competitionName,
  status,
  minStartDate,
  maxEndDate,
  activeStageName,
  activeTimelineType,
  participantCount,
}: CompetitionHeaderCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-gray-900">{competitionName}</h1>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current"></span>
            {status === 'active' ? 'Aktif' : 'Selesai'}
          </span>
        </div>
        <p className="text-sm text-gray-500">
          {formatDate(minStartDate)} - {formatDate(maxEndDate)}
        </p>
      </div>

      <div className="flex items-center gap-2 divide-x divide-gray-200">
        <div className="flex items-center gap-3 pl-0 md:pl-6 px-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <Flag className="text-xl" />
          </div>
          <div>
            <p className="text-base font-bold text-gray-900">{formatStageToRoman(activeStageName)}</p>
            <p className="text-xs text-gray-500">Babak</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 pl-6 px-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <List className="text-xl" />
          </div>
          <div>
            <p className="text-base font-bold text-gray-900">
              {activeTimelineType ? translateTimeline(activeTimelineType) : "-"}
            </p>
            <p className="text-xs text-gray-500">Tahapan</p>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <Users className="text-xl" />
          </div>
          <div>
            <p className="text-base font-bold text-gray-900">{participantCount}</p>
            <p className="text-xs text-gray-500">Jumlah Peserta</p>
          </div>
        </div>
      </div>
    </div>
  );
}