"use client";
import { useRouter } from "next/navigation";
import { FileText, CreditCard, Users, Trophy, Sparkles, ArrowRight } from "lucide-react";

export default function TimelineActionCards({ group, competition, totalEntries, qualifiedParticipants }: any) {
  const router = useRouter();
  const isTeam = competition.type === 'team';
  const participantText = isTeam ? "Tim" : "Peserta";
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Cek apakah aksi bisa dilakukan berdasarkan timeline
  const findTimeline = (type: string) => group.timelines.find((t: any) => t.timeline_type === type);
  
  const regTimeline = findTimeline("registration");
  const annTimeline = findTimeline("announcement");
  const awdTimeline = findTimeline("award");

  const isVerifikasiActive = regTimeline && today >= new Date(regTimeline.start_date);
  const isPengumumanActive = annTimeline && today >= new Date(annTimeline.start_date);
  const isAwardActive = awdTimeline && today >= new Date(awdTimeline.start_date);

  return (
    <div className="space-y-6">
      
      {/* Card Informasi */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center gap-2">
          <FileText size={18} className="text-gray-800" />
          <h3 className="font-bold text-gray-900 text-sm">Informasi</h3>
        </div>
        <div className="p-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            Silahkan pantau dan kelola aksi penyelenggara pada menu di bawah ini. Pastikan untuk melakukan verifikasi pembayaran dari peserta lomba sebelum mengumumkan kelolosan ke babak selanjutnya.
          </p>
        </div>
      </div>

      {/* Card Verifikasi Pembayaran (Muncul jika ada Registration timeline di babak ini) */}
      {regTimeline && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center gap-2">
            <CreditCard size={18} className="text-gray-800" />
            <h3 className="font-bold text-gray-900 text-sm">Verifikasi Pembayaran Peserta Lomba</h3>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-center rounded-lg border border-gray-200 p-4 bg-gray-50/50">
              <span className="text-sm font-semibold text-gray-600">Biaya Lomba</span>
              <span className="text-base font-bold text-gray-900">
                Rp {competition.price?.toLocaleString('id-ID')}
              </span>
            </div>
            <button 
              disabled={!isVerifikasiActive}
              onClick={() => {
                const compName = encodeURIComponent(competition.competition_name);
                router.push(`/organizer/payment?competition=${compName}`);
              }}
              className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-1.5 transition-all ${
                isVerifikasiActive 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Verifikasi Pembayaran <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Card Kelolosan Peserta (Muncul jika BUKAN Final ATAU Jika Final) */}
      {!group.isFinal && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center gap-2">
            <Users size={18} className="text-gray-800" />
            <h3 className="font-bold text-gray-900 text-sm">Kelolosan {participantText}</h3>
          </div>
          <div className="p-5 space-y-4">
            <h4 className="text-sm font-bold text-gray-800">Kapasitas {participantText}</h4>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Jumlah {participantText} Terdaftar:</span>
              <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-1">
                <span className="font-bold">{totalEntries}</span> <Users size={14} className="text-gray-400" />
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Maksimal {participantText} Lolos:</span>
              <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-1 bg-gray-50">
                <span className="font-bold">{group.capacity}</span> <Users size={14} className="text-gray-400" />
              </div>
            </div>
            
            <button 
              disabled={!isPengumumanActive}
              className={`w-full mt-4 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-1.5 transition-all ${
                isPengumumanActive 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Loloskan {participantText} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Card Pengumuman Juara (HANYA Muncul jika Final) */}
      {group.isFinal && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center gap-2">
            <Trophy size={18} className="text-gray-800" />
            <h3 className="font-bold text-gray-900 text-sm">Pengumuman Juara</h3>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 font-semibold">Jumlah {participantText} Tersisa:</span>
              <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-1">
                <span className="font-bold">{qualifiedParticipants}</span> <Users size={14} className="text-gray-400" />
              </div>
            </div>
            <button 
              disabled={!isPengumumanActive}
              className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-1.5 transition-all ${
                isPengumumanActive 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Umumkan Juara <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Card Pemberian Sertifikat (HANYA Muncul jika Final) */}
      {group.isFinal && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center gap-2">
            <Sparkles size={18} className="text-gray-800" />
            <h3 className="font-bold text-gray-900 text-sm">Pemberian Sertifikat</h3>
          </div>
          <div className="p-5 space-y-4">
            <p className="text-sm text-gray-600">
              Pemberian Sertifikat bisa berupa Link Luar atau Unggah File sertifikat kepada pemenang.
            </p>
            <button 
              disabled={!isAwardActive}
              className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-1.5 transition-all ${
                isAwardActive 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Berikan Sertifikat <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}