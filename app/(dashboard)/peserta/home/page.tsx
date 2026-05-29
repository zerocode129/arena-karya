"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronRight, ArrowLeft, Home, Flag, History, Trophy, User, Upload,
  Phone, FileText, CheckCircle2, X, AlertTriangle, UploadCloud,
  ClipboardEdit, Sparkles, CreditCard, Copy, UserPlus, RefreshCw
} from "lucide-react";

// ============================================================================
// 1. DUMMY DATA & TYPES
// ============================================================================

const DUMMY_PARTICIPANTS = [
  "Aldio Diuzat2", "Johan Doe", "Roselda Mutia Al Hafizah", "Ciel"
];

const TAHAPAN_DB = [
  {
    id: "REGISTRASI",
    title: "Tahap : Pendaftaran",
    statusBadge: "Selesai",
    active: false,        // Tetap Abu-abu sesuai file aslimu
    isActionable: false,  // Read-Only (Aksi dikunci)
    namaTahapan: "Pendaftaran",
  },
  {
    id: "PENYISIHAN",
    title: "Tahap : Penyisihan 1",
    statusBadge: "Sedang Berjalan",
    active: true,         // Tetap Biru sesuai file aslimu
    isActionable: true,   // Bisa Upload / Interaksi
    namaTahapan: "Penyisihan 1",
  },
  {
    id: "FINAL",
    title: "Tahap : Final",
    statusBadge: "Pending",
    active: false,        // Tetap Abu-abu sesuai file aslimu
    isActionable: false,  // Read-Only (Aksi dikunci)
    namaTahapan: "Final",
  },
];

// ============================================================================
// 2. REUSABLE UI COMPONENTS
// ============================================================================

const DeskripsiLomba = () => (
  <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
    <h2 className="font-sans font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
      Deskripsi Lomba
    </h2>
    <div className="font-sans text-xs text-gray-600 leading-relaxed space-y-4">
      <p>
        Lomba NEXT Piloting Tournament adalah lomba yang memungkinkan para peserta untuk mengemudikan NEXT ciptaan Rayleonard Inc., Rosenthal, dan MSAC International. Lomba ini mengharuskan para peserta untuk bertarung sambil menjalankan sebuah NEXT dan membunuh satu sama lain.
      </p>
      <p>
        Peserta yang membunuh paling banyak pilot dan menghancurkan NEXT mereka akan mendapat bayaran terbesar.
      </p>
      <p className="font-semibold text-blue-600 pt-1 text-xs">Good Luck - And happy Hunting</p>
    </div>
  </div>
);

const TimelineLomba = ({ timeline }: { timeline: any[] }) => (
  <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
    <h2 className="font-sans font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
      Timeline Lomba
    </h2>
    <div className="space-y-1">
      {timeline.map((item, index) => (
        <div key={index} className="flex gap-6 min-h-[90px]">
          <div className="flex flex-col items-center shrink-0">
            <div className={`w-11 h-11 rounded-full flex justify-center items-center font-bold shadow-sm ${
              item.status === 'done'
                ? "bg-[#1E62FF] text-white"
                : item.status === 'pending'
                ? "bg-gray-100 text-gray-400 border border-gray-200"
                : "bg-gray-100 text-gray-400 border border-gray-200"
            }`}>
              {item.icon}
            </div>
            {index !== timeline.length - 1 && (
              <div className={`w-[3px] flex-1 my-1 ${
                item.status === 'done' ? "bg-[#1E62FF]" : "bg-gray-200"
              }`} />
            )}
          </div>
          <div className="flex-1 pt-1 flex justify-between items-start gap-4">
            <div>
              <h3 className="font-sans font-bold text-xs text-gray-900">{item.name}</h3>
              <p className="font-sans text-[10px] text-gray-500 mt-1">{item.desc}</p>
            </div>
            {item.status === 'done' ? (
              <CheckCircle2 className="text-[#2ECC71] shrink-0" size={20} />
            ) : item.status === 'pending' ? (
              <div className="w-5 h-5 rounded-full bg-[#FFB020] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                <span className="text-[10px] text-white font-bold leading-none">...</span>
              </div>
            ) : (
              <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-0.5" />
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DokumenLomba = () => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
    <h2 className="font-sans font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
      <FileText size={16} className="text-gray-400" /> Dokumen
    </h2>
    <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition-colors">
      <div className="min-w-0 flex-1 pr-3">
        <h3 className="font-sans font-semibold text-xs text-gray-800 truncate">
          Aturan Lomba NEXT Piloting - Revisi 11
        </h3>
        <p className="font-sans text-[10px] font-bold text-red-500 mt-0.5">PDF</p>
      </div>
      <FileText className="text-gray-400 shrink-0" size={22} />
    </div>
  </div>
);

const InvitePeserta = ({ isReadOnly }: { isReadOnly: boolean }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
    <button
      disabled={isReadOnly}
      className={`w-full font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center mb-4 shadow-sm transition-colors ${
        isReadOnly ? "bg-[#E0E0E0] text-gray-500 cursor-not-allowed select-none" : "bg-[#FFD02F] hover:bg-[#e6ba25] text-gray-900 cursor-pointer"
      }`}
    >
      Invite Peserta Lain
    </button>
    <div className="flex flex-wrap gap-2">
      {DUMMY_PARTICIPANTS.map((name, idx) => (
        <div key={idx} className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 px-2.5 py-1.5 rounded-lg max-w-full">
          <div className="w-4 h-4 rounded-full bg-blue-400 shrink-0" />
          <span className="font-sans text-[11px] font-medium text-gray-700 truncate max-w-[120px]">{name}</span>
          <button disabled={isReadOnly} className={`shrink-0 ${isReadOnly ? "text-gray-300 cursor-not-allowed" : "text-gray-400 hover:text-gray-600"}`}>
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  </div>
);

const DetailTahapanComponent = ({ namaTahapan }: { namaTahapan: string }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
    <h2 className="font-sans font-bold text-sm text-gray-900 mb-4">Detail Tahapan Lomba</h2>
    <div className="space-y-3 font-sans text-xs">
      {[
        { label: "Nama Tahapan", value: namaTahapan },
        { label: "Mulai Tahapan", value: "10:00 WIB, 26 Maret 2026" },
        { label: "Akhir Tahapan", value: "13:00 WIB, 26 Maret 2026" },
        { label: "Min Peserta", value: "2 Orang per Tim", highlight: true },
        { label: "Max Peserta", value: "3 Orang per Tim", highlight: true },
        { label: "Total Peserta", value: "10 Tim", highlight: true },
      ].map((row, idx) => (
        <div key={idx} className="flex justify-between items-start gap-4 border-b border-gray-50 pb-2 last:border-0 last:pb-0">
          <span className="text-gray-500 shrink-0">{row.label}</span>
          <span className="text-right font-medium text-gray-700">: &nbsp;<span className={row.highlight ? "text-gray-700 " : ""}>{row.value}</span></span>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================================
// 3. ACTION SECTIONS (KONTEN UTAMA YANG DI-RENDER SAAT ACCORDION DIBUKA)
// ============================================================================

const PendaftaranSection = ({ isReadOnly }: { isReadOnly: boolean }) => {
  const timelineData = [
    { name: "Pendaftaran & registrasi", desc: "peserta melakukan pendaftaran", status: "done", icon: <CheckCircle2 size={18} /> },
    { name: "Pengiriman Bukti", desc: "Mengirimkan Bukti Pembayaran", status: "done", icon: <UploadCloud size={18} /> },
    { name: "Verifikasi Bukti", desc: "Panitia sedang melakukan verifikasi", status: "pending", icon: <Sparkles size={18} /> },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start w-full">
      <div className="space-y-8 w-full">
        <DeskripsiLomba />
        <TimelineLomba timeline={timelineData} />
      </div>
      <div className="space-y-5 w-full">
        <DokumenLomba />
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-sans font-bold text-sm text-gray-900">Bayar Pendaftaran</h2>
          <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
            <div className="font-sans text-xs text-emerald-800">
              <p className="font-bold">Status: Sudah Terupload</p>
              <p className="text-[11px] text-emerald-700/90 mt-0.5">Invoice terverifikasi otomatis oleh sistem.</p>
            </div>
          </div>
          <button disabled className="w-full mt-4 bg-gray-100 text-gray-400 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 cursor-not-allowed border border-gray-200">
            <CheckCircle2 size={14} /> Sudah Terupload
          </button>
        </div>
        <InvitePeserta isReadOnly={isReadOnly} />
        <DetailTahapanComponent namaTahapan="Pendaftaran" />
      </div>
    </div>
  );
};

const PenyisihanSection = ({ isReadOnly }: { isReadOnly: boolean }) => {
  const [submissionStatus, setSubmissionStatus] = useState<'BELUM_UPLOAD' | 'SUDAH_UPLOAD'>('BELUM_UPLOAD');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  
  const timelineData = [
    { name: "Pengiriman Karya", desc: submissionStatus === 'BELUM_UPLOAD' ? "Kirimkan karya sebelum batas waktu" : `Terkirim: ${uploadedFileName}`, status: submissionStatus === 'BELUM_UPLOAD' ? "pending" : "done", icon: <UploadCloud size={18} /> },
    { name: "Penjurian", desc: submissionStatus === 'SUDAH_UPLOAD' ? "Karya dinilai" : "Menunggu unggahan", status: submissionStatus === 'SUDAH_UPLOAD' ? "pending" : "idle", icon: <ClipboardEdit size={18} /> },
    { name: "Pengumuman", desc: "Pengumuman pemenang", status: "idle", icon: <Trophy size={18} /> },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start w-full">
      <div className="space-y-8 w-full">
        <DeskripsiLomba />
        <TimelineLomba timeline={timelineData} />
      </div>
      <div className="space-y-5 w-full">
        <DokumenLomba />
        {submissionStatus === 'BELUM_UPLOAD' ? (
          <div className="bg-[#1E62FF] rounded-2xl p-6 text-white shadow-md shadow-blue-100">
            <h2 className="font-sans font-bold text-base mb-2">Upload karya</h2>
            <p className="font-sans text-xs text-blue-100">Unggah karya terbaik tim anda sesuai dengan ketentuan.</p>
            <button 
              disabled={isReadOnly}
              onClick={() => { setSubmissionStatus('SUDAH_UPLOAD'); setUploadedFileName("karya_final_tim.zip") }}
              className={`w-full mt-5 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 shadow-sm transition-colors ${
                isReadOnly ? "bg-blue-400 text-blue-200 cursor-not-allowed select-none" : "bg-white text-[#1E62FF] hover:bg-blue-50 cursor-pointer"
              }`}
            >
              <Upload size={14} /> {isReadOnly ? "Upload Terkunci" : "Upload Karya"}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-sans font-bold text-sm text-gray-900">Upload karya</h2>
            <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
              <div className="font-sans text-xs text-blue-900 min-w-0 flex-1">
                <p className="font-bold">Status: Karya Terupload</p>
                <p className="text-[11px] text-gray-500 truncate mt-0.5">{uploadedFileName}</p>
              </div>
            </div>
            {!isReadOnly && (
              <button onClick={() => setSubmissionStatus('BELUM_UPLOAD')} className="mt-4 w-full bg-white border border-red-200 text-red-600 text-xs py-2.5 rounded-xl">
                Batalkan Upload
              </button>
            )}
          </div>
        )}
        <InvitePeserta isReadOnly={isReadOnly} />
        <DetailTahapanComponent namaTahapan="Penyisihan 1" />
      </div>
    </div>
  );
};

const FinalSection = ({ isReadOnly }: { isReadOnly: boolean }) => {
  const timelineData = [
    { name: "Pengiriman Karya", desc: "Peserta mengirimkan Karya terbaik", status: "done", icon: <UploadCloud size={20} /> },
    { name: "Penjurian", desc: "Juri Menilai karya", status: "done", icon: <ClipboardEdit size={20} /> },
    { name: "Pengumuman Pemenang", desc: "Pengumuman ditampilkan", status: "done", icon: <Trophy size={18} /> },
    { name: "Pemberian Penghargaan", desc: "Penghargaan pemenang Lomba", status: "pending", icon: <Sparkles size={18} /> },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start w-full">
      <div className="space-y-8 w-full">
        <DeskripsiLomba />
        <TimelineLomba timeline={timelineData} />
      </div>
      <div className="space-y-5 w-full">
        <DokumenLomba />
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-sans font-bold text-sm text-gray-900 flex items-center gap-2">Upload Karya</h2>
          <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
            <div className="font-sans text-xs text-blue-900">
              <p className="font-bold">Status: Karya Terupload</p>
              <p className="text-[10px] text-blue-900 mt-0.5">Karya_Terbaik_Team_Pilot_Final.pdf</p>
            </div>
          </div>
          <div className="w-full mt-4 bg-[#E0E0E0] text-gray-500 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center gap-2 cursor-not-allowed select-none">
            <Upload size={14} /> Upload Terkunci
          </div>
        </div>
        <InvitePeserta isReadOnly={isReadOnly} />
        <DetailTahapanComponent namaTahapan="Final" />
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN PAGE COMPONENT
// ============================================================================

export default function DetailLombaPage() {
  // State untuk mengontrol tab mana yang sedang DIBUKA kontentnya
  // Default diatur ke "PENYISIHAN" karena sedang berjalan
  const [expandedTab, setExpandedTab] = useState<string>("PENYISIHAN");

  return (
    <div className="w-full bg-white text-foreground">
      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto max-w-[1400px] w-full mx-auto">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group transition-colors">
            <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="font-sans text-sm font-medium">Kembali</span>
          </button>

          <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-sm mb-6 bg-gray-800">
             <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-2xl font-bold">Banner Area</div>
          </div>

          {/* SYSTEM ACCORDION TAHAPAN */}
          <div className="space-y-4 mb-8">
            {TAHAPAN_DB.map((tahap) => (
              <div key={tahap.id} className="flex flex-col">
                
                {/* BANNER TAB KONTROL (WARNA BERDASARKAN STATUS TAHAPAN, BUKAN BUKA/TUTUP) */}
                <div
                  onClick={() => setExpandedTab(expandedTab === tahap.id ? "" : tahap.id)}
                  className={`px-6 py-4 rounded-xl flex justify-between items-center border transition-all cursor-pointer ${
                    tahap.active
                      ? "bg-[#1E62FF] text-white border-transparent shadow-md shadow-blue-100" // Biru jika tahap sedang berjalan
                      : "bg-[#E0E0E0] text-gray-500 border-gray-300 hover:bg-gray-300"          // Abu-abu jika tahap pasif/selesai/pending
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Trophy size={18} className={tahap.active ? "text-white" : "text-gray-400"} />
                    <span className="font-sans font-bold text-sm tracking-wide">{tahap.title}</span>
                  </div>
                  <span className={`font-sans text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                    tahap.active ? "bg-black/10 text-white" : "bg-gray-300 text-gray-600"
                  }`}>
                    {tahap.statusBadge}
                  </span>
                </div>

                {/* AREA KONTEN (TERBUKA JIKA DIKLIK, MESKIPUN WARNA TAB-NYA ABU-ABU) */}
                {expandedTab === tahap.id && (
                  <div className="mt-6 mb-4 animate-in fade-in slide-in-from-top-2 duration-200">
                    
                    {/* Render Konten sesuai ID, Mengirimkan props isReadOnly jika tahapan tersebut pasif */}
                    {tahap.id === 'REGISTRASI' && <PendaftaranSection isReadOnly={!tahap.isActionable} />}
                    {tahap.id === 'PENYISIHAN' && <PenyisihanSection isReadOnly={!tahap.isActionable} />}
                    {tahap.id === 'FINAL' && <FinalSection isReadOnly={!tahap.isActionable} />}

                    {/* Section Bantuan Global & Batalkan Keikutsertaan */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 mt-5">
                       <div className="hidden lg:block"></div>
                       <div className="space-y-5">
                         <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                           <h2 className="font-sans font-bold text-sm text-gray-900">Butuh bantuan ?</h2>
                           <p className="font-sans text-xs text-gray-500 mt-1">Jika ada kendala silahkan hubungi Panitia.</p>
                           <button className="w-full mt-4 bg-[#1E62FF] hover:bg-blue-700 text-white text-xs font-bold py-3 rounded-xl flex justify-center items-center gap-2">
                             <Phone size={14} /> Hubungi Panitia
                           </button>
                         </div>
                         <button className="w-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white text-xs font-bold py-3 rounded-xl flex justify-center items-center gap-2">
                           <AlertTriangle size={14} /> Batal Ikut Lomba
                         </button>
                       </div>
                    </div>

                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}