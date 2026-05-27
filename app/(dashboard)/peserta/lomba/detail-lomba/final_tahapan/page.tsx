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
} from "lucide-react";

export default function DetailLombaPage() {
  const tahap = [
    {
      title: "Tahap : Pendaftaran",
      status: "Selesai",
      active: false,
    },
    {
      title: "Tahap : Penyisihan 1",
      status: "Selesai",
      active: false,
    },
    {
      title: "Tahap : Final",
      status: "Menunggu Penghargaan",
      active: true,
    },
  ];

  const timeline = [
    { 
      name: "Pengiriman Karya", 
      desc: "Peserta mengirimkan Karya terbaik mereka ke Website", 
      status: "done",
      icon: <UploadCloud size={20} />
    },
    { 
      name: "Penjurian", 
      desc: "Juri Menilaikan karya dari Peserta yang telah dikirim", 
      status: "done",
      icon: <ClipboardEdit size={20} />
    },
    { 
      name: "Pengumuman Pemenang", 
      desc: "Pengumuman pemenang Lomba yang ditampilkan di Web", 
      status: "done",
      icon: <Trophy size={18} />
    },
    { 
      name: "Pemberi Penghargaan", 
      desc: "Panitia memberikan Penghargaan pemenang Lomba", 
      status: "pending",
      icon: <Sparkles size={18} />
    },
  ];

  const invitedParticipants = [
    "Aldio Diuzat2",
    "Johan Doe",
    "Roselda Mutia Al Hafizah",
    "Ciel"
  ];

  // Anggap file karya yang sudah diunggah sebelumnya pada tahap penyisihan
  const submittedProjectName = "Karya_Terbaik_Team_Pilot_Final.pdf";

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

          {/* TAHAP COMPONENT */}
          <div className="space-y-3 mb-8">
            {tahap.map((item, index) => (
              <div
                key={index}
                className={`px-6 py-4 rounded-xl flex justify-between items-center border transition-all ${
                  item.active
                    ? "bg-[#1E62FF] text-white border-transparent shadow-md shadow-blue-100"
                    : "bg-[#E0E0E0] text-gray-700 border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Trophy size={18} className={item.active ? "text-white" : "text-gray-500"} />
                  <span className="font-sans font-bold text-sm tracking-wide">
                    {item.title}
                  </span>
                </div>
                <span className="font-sans text-xs font-semibold uppercase tracking-wider bg-black/10 px-3 py-1 rounded-full">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          {/* TWO COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start w-full">
            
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
                      {/* Timeline Line Graphic */}
                      <div className="flex flex-col items-center shrink-0">
                        <div className={`w-10 h-10 rounded-full flex justify-center items-center font-bold text-sm ${
                          item.status === 'done' ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400 border border-gray-200"
                        }`}>
                          {item.icon}
                        </div>
                        {index !== timeline.length - 1 && (
                          <div className={`w-[2px] flex-1 my-2 ${
                            item.status === 'done' ? "bg-blue-600" : "bg-gray-200"
                          }`} />
                        )}
                      </div>

                      {/* Timeline Content */}
                      <div className="flex-1 pt-1 flex justify-between items-start gap-4">
                        <div>
                          <h3 className="font-sans font-bold text-xs text-gray-900">{item.name}</h3>
                          <p className="font-sans text-[10px] text-gray-500 mt-1">{item.desc}</p>
                        </div>
                        {item.status === 'done' ? (
                          <CheckCircle2 className="text-[#2ECC71] shrink-0" size={20} />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-[#FFB020] flex items-center justify-center shrink-0">
                            <span className="text-[10px] text-white font-bold">...</span>
                          </div>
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

              {/* AREA UPLOAD KARYA - DINONAKTIFKAN & TIDAK BISA DIGANTI */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-sans font-bold text-sm text-gray-900 flex items-center gap-2">
                  Upload Karya
                </h2>
                <p className="font-sans text-xs text-blue-600 font-medium mt-1">
                  Sesuai dengan kesepakatan pendaftaran tahapan penyisihan, karya yang sudah dikirimkan bersifat permanen dan tidak dapat diubah kembali setelah tahap penjurian!
                </p>

                {/* Box Status Berkas Terkunci */}
                <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
                  <CheckCircle2 className="text-[#1E62FF] shrink-0" size={20} />
                  <div className="font-sans text-xs text-blue-900 min-w-0 flex-1">
                    <p className="font-bold">Status: Karya Terupload</p>
                    <p className="text-[10px] text-blue-900 mt-0.5 truncate">{submittedProjectName}</p>
                  </div>
                </div>

                {/* Tombol disabled / cursor-not-allowed */}
                <div className="w-full mt-4 bg-[#E0E0E0] text-gray-500 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center gap-2 shadow-sm cursor-not-allowed select-none">
                  <Upload size={14} />
                  Upload Karya
                </div>
              </div>

              {/* Invite Peserta Lain */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-full bg-[#E0E0E0] text-gray-500 font-sans font-bold text-xs rounded-xl py-3 flex justify-center items-center shadow-sm mb-4 cursor-not-allowed">
                  Invite Peserta Lain
                </div>
                
                {/* Daftar tag peserta di bawahnya */}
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
                    { label: "Nama Tahapan", value: "Penyisihan" },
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

        </div>
      </main>
    </div>
  );
}