"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  ChevronRight,
  ArrowLeft,
  Home,
  Flag,
  History,
  Trophy,
  User,
  Upload,
  Phone,
  FileText,
  CheckCircle2,
  X,
  AlertTriangle,
  UploadCloud, 
  ClipboardEdit, 
  Sparkles,
  RefreshCw 
} from "lucide-react";

export default function PenyisihanTahapanPage() {
  // State Utama Status Alur Submission Karya (Bagian MASUK_PENJURIAN telah dihapus)
  const [submissionStatus, setSubmissionStatus] = useState<'BELUM_UPLOAD' | 'SUDAH_UPLOAD'>('BELUM_UPLOAD');
  
  // State Kontrol Modal & File
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Ref untuk menghubungkan tombol UI dengan input file bawaan browser
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handler saat user memilih file dari browser lokal
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  // Trigger klik pada input file tersembunyi
  const triggerChooseFile = () => {
    fileInputRef.current?.click();
  };

  // Struktur Tahap Lomba Utama Atas
  const tahap = [
    {
      title: "Tahap : Pendaftaran",
      status: "Selesai",
      active: false,
    },
    {
      title: "Tahap : Penyisihan 1",
      status: "Sedang Berjalan",
      active: true,
    },
    {
      title: "Tahap : Final",
      status: "Pending",
      active: false,
    },
  ];

  // =========================================================================
  // TIMELINE OTOMATIS DENGAN WARNA LOGO BIRU SAAT DONE ('SUDAH SELESAI')
  // =========================================================================
  const timeline = [
    { 
      name: "Pengiriman Karya", 
      desc: submissionStatus === 'BELUM_UPLOAD' 
        ? "Kirimkan berkas atau link karya terbaik tim Anda sebelum batas waktu berakhir" 
        : `Karya berhasil dikirimkan: ${uploadedFileName || "karya_final_tim.zip"}`, 
      status: submissionStatus === 'BELUM_UPLOAD' ? "pending" : "done",
      icon: <UploadCloud size={18} />
    },
    { 
      name: "Penjurian", 
      desc: submissionStatus === 'SUDAH_UPLOAD'
        ? "Karya Anda telah diterima! Juri sedang melakukan penilaian berkas."
        : "Menunggu Anda mengunggah karya terlebih dahulu.", 
      status: submissionStatus === 'SUDAH_UPLOAD' ? "pending" : "idle",
      icon: <ClipboardEdit size={18} />
    },
    { 
      name: "Pengumuman Pemenang", 
      desc: "Pengumuman finalis atau pemenang babak penyisihan 1", 
      status: "idle",
      icon: <Trophy size={18} />
    },
    { 
      name: "Pemberi Penghargaan", 
      desc: "Distribusi sertifikat digital keikutsertaan babak penyisihan", 
      status: "idle",
      icon: <Sparkles size={18} />
    },
  ];

  const invitedParticipants = [
    "Aldio Diuzat2",
    "Johan Doe",
    "Roselda Mutia Al Hafizah",
    "Ciel"
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex text-[#1A1A1A]">

      {/* SIDEBAR */}
      <aside className="w-[240px] bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="px-7 pt-8 pb-8">
          <Image
            src="/logo/arena_karya_black.png"
            alt="logo"
            width={120}
            height={40}
            className="h-auto w-auto"
          />
        </div>

        <div className="px-6 flex-1">
          <p className="font-sans text-[12px] font-semibold text-gray-400 uppercase tracking-wider mb-6">
            Menu Peserta
          </p>

          <nav className="space-y-2">
            {[
              { icon: <Home size={18} />, label: "Dashboard" },
              { icon: <Flag size={18} />, label: "Lomba yang Diikuti" },
              { icon: <History size={18} />, label: "Riwayat Lomba" },
              { icon: <Trophy size={18} />, label: "Penghargaan" },
              { icon: <User size={18} />, label: "Profile" }
            ].map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-sm font-medium transition-colors ${
                  index === 1 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* CONTROLLER SIMULATOR PANEL */}
        <div className="m-4 p-3 bg-gray-900 rounded-xl text-white space-y-2 text-[10px]">
          <p className="font-bold text-amber-400 border-b border-gray-700 pb-1 mb-1">🔧 SIMULATOR TESTING PANEL</p>
          <button onClick={() => { setSubmissionStatus('BELUM_UPLOAD'); setUploadedFileName(null); }} className={`w-full text-left p-1 rounded ${submissionStatus === 'BELUM_UPLOAD' ? 'bg-blue-600' : 'bg-gray-800'}`}>1. Reset Belum Upload</button>
          <button onClick={() => { setSubmissionStatus('SUDAH_UPLOAD'); if(!uploadedFileName) setUploadedFileName("karya_uiux_final.zip"); }} className={`w-full text-left p-1 rounded ${submissionStatus === 'SUDAH_UPLOAD' ? 'bg-blue-600' : 'bg-gray-800'}`}>2. Sudah Upload (Bisa Reset)</button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col min-w-0">

        {/* TOPBAR */}
        <header className="bg-white border-b border-gray-200 h-[70px] px-8 flex items-center justify-between shrink-0">
          <div className="flex gap-2 items-center text-gray-500 text-sm">
            <span className="font-sans font-medium hover:text-gray-900 cursor-pointer">Hackaton New Year+</span>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="font-sans font-semibold text-gray-900">#C4 - 621 NEXT Piloting Tournament</span>
          </div>

          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 border border-gray-300">
            <Image
              src="/images/default-avatar.png"
              alt="Avatar"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
        </header>

        {/* CONTENT BODY */}
        <div className="flex-1 overflow-y-auto p-8 max-w-[1400px] w-full mx-auto">
          
          {/* Back Button */}
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group transition-colors">
            <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="font-sans text-sm font-medium">Kembali</span>
          </button>

          {/* BANNER */}
          <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-sm mb-6">
            <Image
              src="/images/alea_ecta_est.png"
              alt="Tournament Banner"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* TAHAPAN DI ATAS */}
          <div className="space-y-3 mb-8">
            {tahap
              .filter((item) => item.status !== "Pending")
              .map((item, index) => (
                <div
                  key={index}
                  className={`px-6 py-4 rounded-xl flex justify-between items-center border transition-all ${
                    item.active
                      ? "bg-[#1E62FF] text-white border-transparent shadow-md shadow-blue-100"
                      : "bg-[#E0E0E0] text-gray-500 border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Trophy size={18} className={item.active ? "text-white" : "text-gray-400"} />
                    <span className="font-sans font-bold text-sm tracking-wide">
                      {item.title}
                    </span>
                  </div>
                  <span className={`font-sans text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                    item.active ? "bg-black/10 text-white" : "bg-gray-300 text-gray-600"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
          </div>

          {/* TWO COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start w-full mb-8">
            
            {/* LEFT COLUMN */}
            <div className="space-y-8 w-full">
              {/* Deskripsi */}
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

              {/* Timeline Dinamis */}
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
                          <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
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
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-5 w-full">
              
              {/* Dokumen */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-sans font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                  <FileText size={16} className="text-gray-400" /> Dokumen
                </h2>
                <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="min-w-0 flex-1 pr-3">
                    <h3 className="font-sans font-semibold text-xs text-gray-800 truncate">
                      Aturan Lomba NEXT Piloting - Revisi 11
                    </h3>
                    <p className="font-sans text-[10px] font-bold text-red-500 mt-0.5">
                      PDF
                    </p>
                  </div>
                  <FileText className="text-gray-400 shrink-0" size={22} />
                </div>
              </div>

              {/* CARD AREA UPLOAD KARYA */}
              {submissionStatus === 'BELUM_UPLOAD' ? (
                <div className="bg-[#1E62FF] rounded-2xl p-6 text-white shadow-md shadow-blue-100">
                  <h2 className="font-sans font-bold text-base mb-2 flex items-center gap-2">Upload karya</h2>
                  <p className="font-sans text-xs text-blue-100 leading-relaxed">
                    Unggah karya terbaik tim anda sesuai dengan ketentuan aturan penulisan berkas dan struktur yang ada.
                  </p>
                  <button 
                    onClick={() => setIsUploadModalOpen(true)}
                    className="w-full mt-5 bg-white text-[#1E62FF] hover:bg-blue-50 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <Upload size={14} />
                    Upload Karya
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="font-sans font-bold text-sm text-gray-900">Upload karya</h2>
                <p className="font-sans text-xs text-blue-600 font-medium mt-1">
                  Sesuai dengan kesepakatan pendaftaran tahapan penyisihan, karya yang sudah dikirimkan bersifat permanen dan tidak dapat diubah kembali setelah tahap penjurian!
                </p>
                  
                  <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
                    <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
                    <div className="font-sans text-xs text-blue-900 min-w-0 flex-1">
                      <p className="font-bold">Status: Karya Terupload</p>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5 font-mono">{uploadedFileName}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <button 
                      onClick={() => {
                        if(confirm("Apakah Anda yakin ingin membatalkan pengiriman berkas karya ini?")) {
                          setSubmissionStatus('BELUM_UPLOAD');
                          setUploadedFileName(null);
                        }
                      }}
                      className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-sans font-semibold text-xs rounded-xl py-2.5 flex justify-center items-center gap-1.5 transition-colors"
                    >
                      <X size={13} />
                      Batal Upload
                    </button>
                    <button 
                      onClick={() => setIsUploadModalOpen(true)}
                      className="bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100 font-sans font-semibold text-xs rounded-xl py-2.5 flex justify-center items-center gap-1.5 transition-colors"
                    >
                      <RefreshCw size={13} />
                      Upload Ulang
                    </button>
                  </div>
                </div>
              )}

              {/* Invite Peserta Lain */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-full bg-[#E0E0E0] text-gray-500 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center shadow-sm mb-4 cursor-not-allowed">
                  Invite Peserta Lain
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {invitedParticipants.map((name, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 px-2.5 py-1.5 rounded-lg max-w-full">
                      <div className="w-4 h-4 rounded-full bg-blue-400 shrink-0" />
                      <span className="font-sans text-[11px] font-medium text-gray-700 truncate max-w-[120px]">{name}</span>
                      <button disabled className="text-gray-400 cursor-not-allowed shrink-0">
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detail Tahapan Lomba */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-sans font-bold text-sm text-gray-900 mb-4">
                  Detail Tahapan Lomba
                </h2>
                <div className="space-y-3 font-sans text-xs">
                  {[
                    { label: "Nama Tahapan", value: "Pendaftaran" },
                    { label: "Mulai Tahapan", value: "10:00 WIB, 26 Maret 2026" },
                    { label: "Akhir Tahapan", value: "13:00 WIB, 26 Maret 2026" },
                    { label: "Min Peserta Lomba", value: "2 Orang per Tim", highlight: true },
                    { label: "Max Peserta Lomba", value: "3 Orang per Tim", highlight: true },
                    { label: "Jumlah Peserta Terdaftar", value: "10 Tim", highlight: true },
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-start gap-4 border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                      <span className="text-gray-500 shrink-0">{row.label}</span>
                      <span className="text-right font-medium text-gray-700">
                        : &nbsp;<span className={row.highlight ? "text-gray-700 " : ""}>{row.value}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Butuh Bantuan */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-sans font-bold text-sm text-gray-900">Butuh bantuan ?</h2>
                <p className="font-sans text-xs text-gray-500 mt-1 leading-relaxed">
                  Jika ada masalah atau kendala dalam perlombaan, silahkan hubungi Panitia yang bersangkutan melalui kontak berikut
                </p>
                <button className="w-full mt-4 bg-[#1E62FF] hover:bg-blue-700 text-white font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 transition-colors">
                  <Phone size={14} />
                  Hubungi Panitia
                </button>
              </div>

              {/* Batal Ikut Lomba */}
              <button className="w-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 shadow-sm transition-colors">
                <AlertTriangle size={14} />
                Batal Ikut Lomba
              </button>

            </div>
          </div>

          {/* TAHAPAN DI BAWAH */}
          <div className="space-y-3 mt-6">
            {tahap
              .filter((item) => item.status === "Pending")
              .map((item, index) => (
                <div
                  key={index}
                  className="px-6 py-4 rounded-xl flex justify-between items-center border bg-[#E0E0E0] text-gray-500 border-gray-300"
                >
                  <div className="flex items-center gap-3">
                    <Trophy size={18} className="text-gray-400" />
                    <span className="font-sans font-bold text-sm tracking-wide">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-gray-300 text-gray-600">
                    {item.status}
                  </span>
                </div>
              ))}
          </div>

        </div>
      </main>

      {/* MODAL UPLOAD KARYA */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-[560px] rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-gray-100 text-gray-700 p-1.5 rounded-lg">
                  <Upload size={16} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-gray-900">Upload Berkas Karya</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Unggah link atau file karya final babak penyisihan tim Anda</p>
                </div>
              </div>
              <button 
                onClick={() => setIsUploadModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-900">Upload File Anda</p>
                <p className="text-xs text-gray-400 mt-0.5">Satu berkas bundel kompresi aplikasi atau dokumen proposal lengkap</p>
              </div>

              {/* REAL INPUT FILE (HIDDEN) */}
              <input 
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".zip,.rar,.pdf"
                className="hidden" 
              />

              {/* Area Box Dropzone Interaktif */}
              <div className="border border-dashed border-gray-200 rounded-xl p-8 bg-white flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <UploadCloud size={28} />
                </div>
                
                <p className="text-sm font-bold text-gray-900">Pilih berkas dari penyimpanan lokal</p>
                <p className="text-[11px] text-gray-400 mt-1">Disarankan berupa format archive (.ZIP, .RAR, atau .PDF)</p>
                
                <button 
                  onClick={triggerChooseFile}
                  className={`mt-5 font-sans text-xs font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors ${
                    uploadedFileName ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-[#1E62FF] text-white hover:bg-blue-700"
                  }`}
                >
                  {uploadedFileName ? "✓ Berkas Berhasil Dipilih" : "Pilih Berkas"}
                </button>
                
                {uploadedFileName && (
                  <p className="mt-3 text-xs font-mono text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg max-w-full truncate">
                    📄 {uploadedFileName}
                  </p>
                )}
              </div>
            </div>

            {/* Footer Modal */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsUploadModalOpen(false);
                  if (submissionStatus === 'BELUM_UPLOAD') setUploadedFileName(null);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  if(!uploadedFileName) {
                    alert("Silakan pilih file dari komputer Anda terlebih dahulu!");
                    return;
                  }
                  setSubmissionStatus('SUDAH_UPLOAD');
                  setIsUploadModalOpen(false);
                }}
                className="bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Kirim Karya
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}