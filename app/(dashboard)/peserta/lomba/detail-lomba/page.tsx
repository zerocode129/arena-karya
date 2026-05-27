"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  ChevronRight, ArrowLeft, Home, Flag, History, Trophy, User, Upload,
  Phone, FileText, CheckCircle2, X, AlertTriangle, UploadCloud,
  ClipboardEdit, Sparkles, CreditCard, Copy, UserPlus, ChevronDown, ChevronUp, RefreshCw
} from "lucide-react";

// Tipe Data untuk Tahapan
type StageType = 'PENDAFTARAN' | 'PENYISIHAN' | 'FINAL';
type StageStatus = 'ACTIVE' | 'DONE' | 'PENDING';

export default function DetailLombaUnifiedPage() {
  // === STATE ACCORDION ===
  const [expandedStage, setExpandedStage] = useState<StageType>('PENDAFTARAN');

  // === STATE STATUS ALUR (Dari ke-3 file) ===
  const [paymentStatus, setPaymentStatus] = useState<'MENUNGGU_PEMBAYARAN' | 'MENUNGGU_VERIFIKASI'>('MENUNGGU_PEMBAYARAN');
  const [submissionStatus, setSubmissionStatus] = useState<'BELUM_UPLOAD' | 'SUDAH_UPLOAD'>('BELUM_UPLOAD');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // === STATE MODAL ===
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isUploadPaymentModalOpen, setIsUploadPaymentModalOpen] = useState(false);
  const [isUploadProjectModalOpen, setIsUploadProjectModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) setUploadedFileName(e.target.files[0].name);
  };

  const invitedParticipants = ["Aldio Diuzat2", "Johan Doe", "Roselda Mutia Al Hafizah", "Ciel"];

  // === DATA TAHAPAN DINAMIS ===
  const stagesData = [
    {
      id: 'PENDAFTARAN' as StageType,
      title: "Tahap : Pendaftaran",
      statusLabel: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "Menunggu Verifikasi" : "Menunggu Pembayaran",
      status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? 'DONE' : 'ACTIVE', // Simplifikasi warna biru
      timeline: [
        { name: "Pendaftaran & registrasi", desc: "peserta melakukan pendaftaran melalui website", status: "done", icon: <CheckCircle2 size={18} /> },
        { name: "Pengiriman Bukti Pembayaran", desc: "Mengirimkan bukti pembayaran ke Website", status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "done" : "pending", icon: <UploadCloud size={18} /> },
        { name: "Verifikasi Bukti", desc: "Panitia melakukan verifikasi invoice", status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "pending" : "idle", icon: paymentStatus === 'MENUNGGU_VERIFIKASI' ? <Sparkles size={18} /> : <ClipboardEdit size={18} /> },
      ],
      details: [
        { label: "Nama Tahapan", value: "Pendaftaran" },
        { label: "Batas Waktu", value: "13:00 WIB, 26 Maret 2026", highlight: true },
        { label: "Min Peserta", value: "2 Orang", highlight: true }
      ]
    },
    {
      id: 'PENYISIHAN' as StageType,
      title: "Tahap : Penyisihan 1",
      statusLabel: "Belum Dimulai",
      status: 'PENDING', // Ubah ke ACTIVE jika ingin disimulasikan biru
      timeline: [
        { name: "Pengiriman Karya", desc: submissionStatus === 'BELUM_UPLOAD' ? "Kirimkan berkas karya terbaik" : `Karya terkirim: ${uploadedFileName}`, status: submissionStatus === 'BELUM_UPLOAD' ? "pending" : "done", icon: <UploadCloud size={18} /> },
        { name: "Penjurian", desc: "Juri sedang melakukan penilaian", status: submissionStatus === 'SUDAH_UPLOAD' ? "pending" : "idle", icon: <ClipboardEdit size={18} /> },
      ],
      details: [
        { label: "Nama Tahapan", value: "Penyisihan 1" },
        { label: "Pengumpulan Berkas", value: "10 April 2026", highlight: true }
      ]
    },
    {
      id: 'FINAL' as StageType,
      title: "Tahap : Final",
      statusLabel: "Pending",
      status: 'PENDING',
      timeline: [
        { name: "Live Presentation", desc: "Peserta mempresentasikan karya", status: "idle", icon: <Sparkles size={18} /> },
        { name: "Pengumuman Pemenang", desc: "Pengumuman akhir", status: "idle", icon: <Trophy size={18} /> },
      ],
      details: [
        { label: "Nama Tahapan", value: "Final" },
        { label: "Pelaksanaan", value: "20 Mei 2026", highlight: true }
      ]
    }
  ];

  // === RENDER KOMPONEN KANAN BERDASARKAN TAHAP ===
  const renderActionCard = (stageId: StageType, isPending: boolean) => {
    if (stageId === 'PENDAFTARAN') {
      return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-sans font-bold text-sm text-gray-900">Bayar Pendaftaran</h2>
          {paymentStatus === 'MENUNGGU_VERIFIKASI' ? (
            <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <div className="flex gap-3">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                <div>
                  <p className="font-bold text-xs text-emerald-800">Status: Sudah Terupload</p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">Menunggu verifikasi panitia.</p>
                </div>
              </div>
            </div>
          ) : (
            <button
              disabled={isPending}
              onClick={() => setIsDetailModalOpen(true)}
              className={`w-full mt-4 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 transition-colors ${isPending ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-[#1E62FF] hover:bg-blue-700 text-white shadow-sm'}`}
            >
              <CreditCard size={14} /> Bayar Pendaftaran
            </button>
          )}
        </div>
      );
    }

    if (stageId === 'PENYISIHAN') {
      return (
        <div className={`rounded-2xl p-6 shadow-sm border ${submissionStatus === 'BELUM_UPLOAD' && !isPending ? 'bg-[#1E62FF] text-white border-transparent' : 'bg-white border-gray-100'}`}>
          <h2 className={`font-sans font-bold text-sm flex items-center gap-2 ${submissionStatus === 'BELUM_UPLOAD' && !isPending ? 'text-white' : 'text-gray-900'}`}>Upload Karya</h2>
          {submissionStatus === 'BELUM_UPLOAD' ? (
            <button
              disabled={isPending}
              onClick={() => setIsUploadProjectModalOpen(true)}
              className={`w-full mt-5 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 transition-colors ${isPending ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white text-[#1E62FF] hover:bg-blue-50 shadow-sm'}`}
            >
              <Upload size={14} /> Upload Karya
            </button>
          ) : (
            <div className="mt-4 space-y-4">
               <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
                  <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
                  <div className="font-sans text-xs text-blue-900 flex-1 min-w-0">
                    <p className="font-bold">Status: Karya Terupload</p>
                    <p className="text-[11px] truncate mt-0.5">{uploadedFileName}</p>
                  </div>
               </div>
               {!isPending && (
                 <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => setSubmissionStatus('BELUM_UPLOAD')} className="bg-white border border-red-200 text-red-600 font-semibold text-xs rounded-xl py-2 flex justify-center items-center gap-1.5"><X size={13} /> Batal</button>
                    <button onClick={() => setIsUploadProjectModalOpen(true)} className="bg-blue-50 border border-blue-200 text-blue-600 font-semibold text-xs rounded-xl py-2 flex justify-center items-center gap-1.5"><RefreshCw size={13} /> Re-upload</button>
                 </div>
               )}
            </div>
          )}
        </div>
      );
    }

    if (stageId === 'FINAL') {
        return (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="font-sans font-bold text-sm text-gray-900 mb-2">Upload Karya Final</h2>
              <div className="w-full mt-2 bg-[#E0E0E0] text-gray-500 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center gap-2 cursor-not-allowed">
                  <Upload size={14} /> Terkunci
              </div>
            </div>
        )
    }
  };

  return (
    <div className="min-h-screen bg-white flex text-[#1A1A1A]">      
      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto p-8 max-w-[1400px] w-full mx-auto space-y-6">
          <div className="relative h-[200px] rounded-2xl overflow-hidden shadow-sm">
            <Image src="/images/alea_ecta_est.png" alt="Banner" fill className="object-cover" />
          </div>

          {/* === RENDER ACCORDION TAHAPAN === */}
          {stagesData.map((stage) => {
            const isExpanded = expandedStage === stage.id;
            const isBlueBar = stage.status !== 'PENDING';

            return (
              <div key={stage.id} className="space-y-4">
                {/* HEADER ACCORDION (Clickable) */}
                <button
                  onClick={() => setExpandedStage(isExpanded ? null : stage.id as any)}
                  className={`w-full px-6 py-4 rounded-xl flex justify-between items-center border transition-all ${
                    isBlueBar ? "bg-[#1E62FF] text-white border-transparent" : "bg-[#E0E0E0] text-gray-500 border-gray-300 hover:bg-[#d5d5d5]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Trophy size={18} className={isBlueBar ? "text-white" : "text-gray-400"} />
                    <span className="font-sans font-bold text-sm tracking-wide">{stage.title}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-semibold uppercase px-3 py-1 rounded-full ${isBlueBar ? "bg-black/10 text-white" : "bg-gray-300 text-gray-600"}`}>
                      {stage.statusLabel}
                    </span>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {/* CONTENT ACCORDION */}
                {isExpanded && (
                  <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start animate-in slide-in-from-top-2 duration-200">
                    
                    {/* LEFT COL */}
                    <div className="space-y-6">
                      <div className="bg-white rounded-2xl p-6 border border-gray-100">
                        <h2 className="font-bold text-sm mb-3">Deskripsi Lomba</h2>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          Lomba NEXT Piloting Tournament memungkinkan para peserta untuk mengemudikan NEXT. Peserta bertarung dan mengumpulkan poin eliminasi tertinggi.
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl p-6 border border-gray-100">
                        <h2 className="font-bold text-sm mb-4">Timeline Tahapan</h2>
                        <div className="space-y-2">
                          {stage.timeline.map((item, idx) => (
                            <div key={idx} className="flex gap-4">
                              <div className="flex flex-col items-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.status === 'done' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                  {item.icon}
                                </div>
                                {idx !== stage.timeline.length - 1 && <div className={`w-[2px] h-8 ${item.status === 'done' ? 'bg-blue-600' : 'bg-gray-200'}`} />}
                              </div>
                              <div className="pt-1 flex-1">
                                <h3 className="font-bold text-xs">{item.name}</h3>
                                <p className="text-[10px] text-gray-500 mt-1">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* RIGHT COL */}
                    <div className="space-y-5">
                      <div className="bg-white rounded-2xl p-6 border border-gray-100 flex justify-between items-center cursor-pointer hover:bg-gray-50">
                        <div>
                          <h3 className="font-semibold text-xs text-gray-800">Aturan Lomba - Revisi 11</h3>
                          <p className="text-[10px] font-bold text-red-500 mt-0.5">PDF</p>
                        </div>
                        <FileText className="text-gray-400" size={20} />
                      </div>

                      {/* ACTION CARD (Pembayaran/Upload tergantung tahap) */}
                      {renderActionCard(stage.id, stage.status === 'PENDING')}

                      {/* Detail Section */}
                      <div className="bg-white rounded-2xl p-6 border border-gray-100">
                        <h2 className="font-bold text-sm mb-4">Detail Tahapan Lomba</h2>
                        <div className="space-y-2 text-xs">
                          {stage.details.map((row, idx) => (
                            <div key={idx} className="flex justify-between border-b border-gray-50 pb-2">
                              <span className="text-gray-500">{row.label}</span>
                              <span className={row.highlight ? "font-bold text-gray-800" : "font-medium"}>{row.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* --- MODAL (Bisa dipisahkan ke komponen tersendiri untuk lebih rapi) --- */}
      {/* Modal Upload Bukti Bayar dan Project ditaruh disini dengan logic onClick yang sama seperti file asli */}
      {/* ... */}
    </div>
  );
}