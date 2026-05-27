"use client";

import { useState } from "react";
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
  CreditCard,
  Copy,
  UserPlus 
} from "lucide-react";

export default function DetailLombaPage() {
  // State Logika Alur Modal Pop-up
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false); 
  
  // Ubah default ke 'MENUNGGU_PEMBAYARAN' agar awalnya meminta pembayaran.
  // Setelah upload, state ini akan berubah menjadi 'MENUNGGU_VERIFIKASI'.
  const [paymentStatus, setPaymentStatus] = useState('MENUNGGU_PEMBAYARAN');

  // Struktur Tahap Lomba Utama (Dibuat dinamis mengikuti state paymentStatus)
  const tahap = [
    {
      title: "Tahap : Pendaftaran",
      status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "Menunggu Verifikasi" : "Menunggu Pembayaran",
      active: true,
    },
    {
      title: "Tahap : Penyisihan 1",
      status: "Pending",
      active: false,
    },
    {
      title: "Tahap : Final",
      status: "Pending",
      active: false,
    },
  ];

  // Mengubah Timeline Lomba menyesuaikan isi gambar pendaftaran
  const timeline = [
    { 
      name: "Pendaftaran & registrasi", 
      desc: "peserta melakukan pendaftaran melalui website", 
      status: "done",
      icon: <CheckCircle2 size={18} />
    },
    { 
      name: "Pengiriman Bukti Pembayaran", 
      desc: "Setelah melakukan pembayaran, peserta mengirimkan Karya terbaik mereka ke Website", 
      status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "done" : "pending",
      icon: <UploadCloud size={18} />
    },
    { 
      name: "Verifikasi Bukti Oleh Penyelenggara", 
      desc: "Panitia sedang melakukan verifikasi pada invoice yang Anda unggah", 
      status: paymentStatus === 'MENUNGGU_VERIFIKASI' ? "pending" : "idle", 
      icon: paymentStatus === 'MENUNGGU_VERIFIKASI' ? <Sparkles size={18} /> : <ClipboardEdit size={18} />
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

          {/* ==================== TAHAPAN DI ATAS ==================== */}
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

              {/* Timeline */}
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
                            ? "bg-blue-600 text-white" 
                            : item.status === 'pending'
                            ? "bg-gray-200 text-gray-400"
                            : "bg-gray-200 text-gray-400"
                        }`}>
                          {item.icon}
                        </div>
                        {index !== timeline.length - 1 && (
                          <div className={`w-[3px] flex-1 my-1 ${
                            item.status === 'done' ? "bg-blue-600" : "bg-gray-200"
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
                          <div className="w-5 h-5 rounded-full bg-[#FFB020] flex items-center justify-center shrink-0 mt-0.5">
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

              {/* Bayar Pendaftaran Component (KONDISIONAL BERDASARKAN DESIGN) */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                {paymentStatus === 'MENUNGGU_VERIFIKASI' ? (
                  <>
                    <h2 className="font-sans font-bold text-sm text-gray-900">Bayar Pendaftaran</h2>
                    <p className="font-sans text-xs text-emerald-600 font-medium mt-1">
                      Bukti pembayaran pendaftaran telah berhasil diupload!
                    </p>
                    
                    <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
                      <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                      <div className="font-sans text-xs text-emerald-800">
                        <p className="font-bold">Status: Sudah Terupload</p>
                        <p className="text-[11px] text-emerald-700/90 mt-0.5">Mohon tunggu panitia melakukan verifikasi pada invoice Anda.</p>
                      </div>
                    </div>

                    <button 
                      disabled
                      className="w-full mt-4 bg-gray-100 text-gray-400 font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 cursor-not-allowed border border-gray-200"
                    >
                      <CheckCircle2 size={14} />
                      Sudah Terupload
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="font-sans font-bold text-sm text-gray-900">Bayar Pendaftaran</h2>
                    <p className="font-sans text-xs text-blue-500 mt-1">
                      Silahkan lakukan pembayaran untuk melanjutkan lomba
                    </p>
                    
                    <div className="mt-4 bg-[#FFFDF0] border border-[#FFEAA7] rounded-xl p-4 space-y-3">
                      <div className="flex justify-between items-center border-b border-[#F9E194]/40 pb-2.5">
                        <div>
                          <p className="text-[10px] text-gray-400 font-medium uppercase">Total</p>
                          <p className="text-[11px] text-gray-400 mt-0.5">Harga Akumulasi</p>
                        </div>
                        <span className="text-sm font-bold text-gray-900">Rp 50.000, 00</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] text-red-500 font-semibold uppercase">Deadline</p>
                          <p className="text-[11px] text-gray-400 mt-0.5">Biaya Harus dibayar sebelum waktu :</p>
                        </div>
                        <div className="bg-[#FFF3CD] border border-[#FFE69A] rounded-lg px-2 py-1 flex items-center gap-1.5 text-[10px] font-bold text-[#856404]">
                          <span className="bg-[#FFC107] text-white text-[9px] px-1 py-0.5 rounded">7 Hari</span>
                          <span>14 Maret 2026</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setIsDetailModalOpen(true)}
                      className="w-full mt-4 bg-[#1E62FF] hover:bg-blue-700 text-white font-sans font-semibold text-xs rounded-xl py-3 flex justify-center items-center gap-2 transition-colors shadow-sm"
                    >
                      <CreditCard size={14} />
                      Bayar Dana Pendaftaran
                    </button>
                  </>
                )}
              </div>

              {/* Invite Peserta Lain */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <button 
                  onClick={() => setIsInviteModalOpen(true)}
                  className="w-full bg-[#FFD02F] hover:bg-[#e6ba25] text-gray-900 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center mb-4 shadow-sm transition-colors cursor-pointer"
                >
                  Invite Peserta Lain
                </button>
                
                <div className="flex flex-wrap gap-2">
                  {invitedParticipants.map((name, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 px-2.5 py-1.5 rounded-lg max-w-full">
                      <div className="w-4 h-4 rounded-full bg-blue-400 shrink-0" />
                      <span className="font-sans text-[11px] font-medium text-gray-700 truncate max-w-[120px]">{name}</span>
                      <button className="text-gray-400 hover:text-gray-600 transition-colors shrink-0">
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

          {/* ==================== TAHAPAN DI BAWAH ==================== */}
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

      {/* POP UP 1: DETAIL PEMBAYARAN MODAL */}
      {isDetailModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-[540px] rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-gray-900 text-white p-1.5 rounded-lg">
                  <CreditCard size={16} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-gray-900">Detail Pembayaran</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Lakukan Pembayaran dengan Detail dibawah ini</p>
                </div>
              </div>
              <button 
                onClick={() => setIsDetailModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
              <div>
                <p className="text-xs font-semibold text-gray-400 mb-2">Ringkasan Pembayaran</p>
                <div className="border border-gray-100 rounded-xl p-4 space-y-3 shadow-sm bg-white">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Invoice</span>
                    <span className="font-semibold text-gray-800">INV/2026/05/002812</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Biaya Lomba</span>
                    <span className="font-semibold text-gray-800">Rp 50.000,00</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-b border-gray-50 pb-3">
                    <span className="text-gray-500">Biaya Admin</span>
                    <span className="font-semibold text-gray-800">Rp 3.750,00</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="font-bold text-gray-600">Biaya Total</span>
                    <span className="text-sm font-bold text-gray-900">Rp 53.750,00</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 mb-2">Rekening Transfer</p>
                <div className="border border-blue-200 bg-blue-50/50 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xs shadow-sm">
                      BCA
                    </div>
                    <div>
                      <p className="text-xs font-bold text-blue-700">BCA</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">450 995 5554</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">Rasyankan Wiwok</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-700 transition-colors p-2 bg-white border border-gray-200 rounded-lg shadow-sm">
                    <Copy size={14} />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 mb-2">Lomba Terdaftar</p>
                <div className="border border-gray-100 rounded-xl p-4 bg-white shadow-sm">
                  <p className="text-xs font-bold text-gray-900">Lomba UI/UX Website</p>
                  <p className="text-[11px] text-gray-400 mt-1">17 Mei 2026 - 18 Mei 2026</p>
                  <p className="text-[11px] text-gray-500 font-medium mt-1">Umum</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => {
                  setIsDetailModalOpen(false);
                  setIsUploadModalOpen(true);
                }}
                className="bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POP UP 2: MODAL UPLOAD BUKTI BAYAR */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-[560px] rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-gray-100 text-gray-700 p-1.5 rounded-lg">
                  <Upload size={16} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-gray-900">Upload Bukti Bayar</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Upload Bukti Pembayaran anda disini</p>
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
                <p className="text-xs font-bold text-gray-900">Upload File</p>
                <p className="text-xs text-gray-400 mt-0.5">Screenshot atau gambar dengan keterangan pembayaran Jelas</p>
              </div>

              <div className="border border-dashed border-gray-200 rounded-xl p-8 bg-white flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <UploadCloud size={28} />
                </div>
                
                <p className="text-sm font-bold text-gray-900">Pilih atau Drag file untuk Upload</p>
                <p className="text-[11px] text-gray-400 mt-1">Disarankan PNG, JPG, JPEG</p>
                
                <button className="mt-5 bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors">
                  Pilih File
                </button>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  alert("Bukti pembayaran berhasil diupload!");
                  setPaymentStatus('MENUNGGU_VERIFIKASI'); // DIUBAH: Mengubah status state setelah klik upload
                  setIsUploadModalOpen(false);
                }}
                className="bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== POP UP 3: MODAL INVITE PARTICIPANTS ==================== */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-[520px] rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
            
            {/* Header Modal */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-blue-50 text-[#1E62FF] p-2 rounded-xl">
                  <UserPlus size={18} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-gray-900">Invite Participants</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Cari peserta berdasarkan Nama atau Email</p>
                </div>
              </div>
              <button 
                onClick={() => setIsInviteModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Isi Konten Modal */}
            <div className="p-6 space-y-5">
              
              {/* Input Form Search & Button Invite */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900">Nama / Email Peserta</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Masukkan nama atau email peserta..." 
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-sans outline-none focus:border-blue-500 transition-colors placeholder:text-gray-400 bg-gray-50/50"
                  />
                  <button className="bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm shrink-0">
                    Invite
                  </button>
                </div>
              </div>

              {/* Box Warning / Aturan Limit Anggota */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex gap-3 items-start">
                <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                <div className="font-sans text-[11px] text-amber-800 leading-relaxed">
                  <p className="font-bold">Perhatikan Limit Anggota Kelompok!</p>
                  <p className="mt-0.5 text-amber-700/90">
                    Kelompok minimal beranggotakan <span className="font-bold">2 orang</span> dan maksimal <span className="font-bold">3 orang</span> (Termasuk Ketua Kelompok).
                  </p>
                </div>
              </div>

              {/* Daftar Peserta yang Sudah Di-invite di Dalam Modal */}
              <div>
                <p className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Peserta Ter-invite ({invitedParticipants.length})</p>
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {invitedParticipants.map((name, idx) => (
                    <div key={idx} className="flex justify-between items-center border border-gray-100 rounded-xl p-3 bg-white shadow-sm hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-[10px] shrink-0">
                          {name.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-sans font-bold text-xs text-gray-800 truncate">{name}</p>
                          <p className="font-sans text-[10px] text-gray-400 truncate mt-0.5">Peserta Lomba</p>
                        </div>
                      </div>
                      <button className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors shrink-0">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer Modal */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="bg-[#1E62FF] hover:bg-blue-700 text-white font-sans text-xs font-bold px-6 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Simpan Perubahan
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}