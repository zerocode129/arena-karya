"use client";

import arenaKaryaBlackLogo from "@/public/logo/arena_karya_black.png";
import bannerLomba from "@/public/images/banner-lomba.png";
import Image from "next/image";
import {
  Menu,
  ChevronRight,
  ArrowLeft,
  Clock3,
  FileText,
  LayoutGrid,
  Phone,
  Plus,
  Check,
} from "lucide-react";

import { useState } from "react";

export default function DaftarEventPage() {
  const [members, setMembers] = useState([
    {
      id: 1,
      nama: "Yosan Sonjaya",
      email: "yosan.sonjaya@arka.ac.id",
    },
    {
      id: 2,
      nama: "Novia Nastiti",
      email: "novia.nastiti@arka.ac.id",
    },
    {
      id: 3,
      nama: "Alif Hakim",
      email: "alif.hakim@arka.ac.id",
    },
  ]);

  // FUNCTION TAMBAH ANGGOTA
  const handleAddMember = () => {
    const newMember = {
      id: members.length + 1,
      nama: `Anggota ${members.length + 1}`,
      email: `anggota${members.length + 1}@mail.com`,
    };

    setMembers([...members, newMember]);
  };

  const handleSubmit = () => {
  alert("Pendaftaran berhasil!");
};

const handleCancel = () => {
};

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex">
      {/* SIDEBAR */}
      <aside className="w-[78px] bg-white border-r border-[#E5E7EB] flex flex-col items-center py-6">
        <button className="mb-10">
          <Menu size={28} className="text-[#2A2A2A]" />
        </button>

        <div className="flex flex-col items-center gap-8 mt-4">
          <button className="text-[#2A2A2A]">
            <svg
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z" />
            </svg>
          </button>

          <button className="text-[#2A2A2A]">
            <svg
              width="26"
              height="26"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />
            </svg>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1">
        {/* TOPBAR */}
        <div className="h-[78px] bg-white border-b border-[#E5E7EB] px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={arenaKaryaBlackLogo}
              alt="logo"
              width={100}
              height={40}
              className="object-contain"
            />

            <ChevronRight size={20} className="text-[#666]" />

            <h1 className="font-google text-[20px] font-semibold text-[#2A2A2A]">
              Hackaton New Year+
            </h1>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-8 flex gap-8">
          {/* LEFT */}
          <div className="flex-1">
            {/* BUTTON BACK */}
            <button className="flex items-center gap-2 bg-[#1A73E8] text-white px-5 py-2 rounded-xl font-inter font-semibold text-[15px] mb-5">
              <ArrowLeft size={18} />
              Kembali
            </button>

            {/* HERO */}
            <div className="relative w-full h-[170px] rounded-2xl overflow-hidden">
              <Image
                src={bannerLomba}
                alt="banner"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/35" />

              <div className="absolute left-8 top-1/2 -translate-y-1/2 text-white">
                <h1 className="font-google text-[30px] font-semibold leading-tight">
                  #C4 - 621 NEXT Piloting Tournament
                </h1>

                <p className="font-inter text-[18px] font-medium mt-1">
                  Polytechnic Computer Club
                </p>
              </div>
            </div>

            {/* FORM TITLE */}
            <div className="mt-7">
              <h2 className="font-google text-[38px] font-semibold text-[#1A73E8]">
                Form Pendaftaran
              </h2>

              <p className="font-inter text-[20px] text-[#4B5563] mt-1">
                Lengkapi data di bawah ini untuk mendaftar lomba
              </p>
            </div>

            {/* FORM */}
            <div className="mt-8 space-y-6">
              {/* NAMA TIM */}
              <div>
                <label className="block font-google text-[16px] text-[#2A2A2A] mb-2">
                  Nama Tim <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="Next Hunter"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition"
                />

                <p className="text-[13px] text-[#9CA3AF] mt-2 font-inter">
                  Masukkan nama tim yang akan didaftarkan.
                </p>
              </div>

              {/* GRID */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-google text-[16px] mb-2">
                    Ketua Tim <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Yosan Sonjaya"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition"
                  />
                </div>

                <div>
                  <label className="block font-google text-[16px] mb-2">
                    Email Ketua Tim{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    placeholder="yosan.sonjaya@arka.ac.id"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition"
                  />
                </div>
              </div>

              {/* GRID */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-google text-[16px] mb-2">
                    Institusi / Sekolah / Universitas{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition">
                    <option>Politeknik Negeri Semarang</option>
                  </select>
                </div>

                <div>
                  <label className="block font-google text-[16px] mb-2">
                    No WhatsApp <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="0813-9223-8696"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition"
                  />
                </div>
              </div>

              {/* JUMLAH */}
              <div className="max-w-[50%]">
                <label className="block font-google text-[16px] mb-2">
                  Jumlah Anggota Tim (termasuk ketua){" "}
                  <span className="text-red-500">*</span>
                </label>

                <select className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8] transition">
                  <option>3 Orang</option>
                </select>
              </div>

              {/* TABLE */}
              <div>
                <h3 className="font-google text-[18px] font-semibold mb-4">
                  Anggota Tim
                </h3>

                <div className="border border-[#D1D5DB] rounded-2xl overflow-hidden">
                  {members.map((member, index) => (
                    <div
                      key={member.id}
                      className="h-[72px] bg-white border-b last:border-b-0 border-[#E5E7EB] flex items-center justify-between px-5"
                    >
                      <div className="flex items-center gap-4">
                        {/* NUMBER */}
                        <div className="w-8 h-8 rounded-full bg-[#1A73E8] text-white flex items-center justify-center font-semibold text-[14px]">
                          {index + 1}
                        </div>

                        {/* NAME */}
                        <div>
                          <div className="flex items-center gap-3">
                            <p className="font-inter font-semibold text-[16px]">
                              {member.nama}
                            </p>

                            {index === 0 && (
                              <span className="bg-[#DBEAFE] text-[#1A73E8] text-[12px] px-2 py-1 rounded-md font-semibold">
                                Ketua Tim
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* EMAIL */}
                      <p className="text-[15px] text-[#2A2A2A] font-medium">
                        {member.email}
                      </p>
                    </div>
                  ))}

                  {/* BUTTON */}
                  <div className="p-4">
                    <button
                      onClick={handleAddMember}
                      className="flex items-center gap-2 border border-[#1A73E8] text-[#1A73E8] px-4 py-2 rounded-xl font-semibold text-[14px] hover:bg-[#1A73E8] hover:text-white transition"
                    >
                      <Plus size={16} />
                      Tambah Anggota
                    </button>
                  </div>
                </div>
              </div>

              {/* CHECKBOX */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded border border-[#1A73E8] bg-[#1A73E8] flex items-center justify-center mt-0.5">
                  <Check size={14} className="text-white" />
                </div>

                <p className="text-[14px] text-[#4B5563] leading-relaxed">
                  Saya menyatakan bahwa seluruh data yang saya isi adalah
                  benar dan saya telah membaca serta menyetujui{" "}
                  <span className="text-[#1A73E8] font-semibold">
                    Syarat dan Ketentuan lomba.
                  </span>
                </p>
              </div>

              {/* BUTTON */}
              <div className="flex items-center gap-4 pt-2">
                <button 
                  onClick={handleCancel}
                  className="w-[130px] h-[50px] rounded-xl border border-[#1A73E8] text-[#1A73E8] font-semibold">
                  
                  Batal
                </button>

                <button 
                  onClick={handleSubmit}
                  className="w-[190px] h-[50px] rounded-xl bg-[#1A73E8] text-white font-semibold shadow-lg shadow-blue-200">
                  
                  Daftar Sekarang
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="w-[360px] flex flex-col gap-6">
            {/* CARD */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
              <div className="border-b border-[#E5E7EB] px-6 py-5">
                <h3 className="font-google text-[24px] font-semibold text-[#2A2A2A]">
                  Informasi Lomba
                </h3>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex gap-4">
                  <LayoutGrid className="text-[#1A73E8]" />
                  <div>
                    <p className="text-[14px] text-[#6B7280]">
                      Kategori Lomba
                    </p>
                    <h4 className="font-semibold text-[18px]">
                      Next Piloting
                    </h4>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock3 className="text-[#1A73E8]" />
                  <div>
                    <p className="text-[14px] text-[#6B7280]">
                      Batas Waktu Pendaftaran
                    </p>
                    <h4 className="font-semibold text-[18px]">
                      10:00 WIB 26 Maret 2026
                    </h4>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FileText className="text-[#1A73E8]" />
                  <div>
                    <p className="text-[14px] text-[#6B7280]">
                      Ukuran Maksimal
                    </p>
                    <h4 className="font-semibold text-[18px]">
                      100 mb
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* PANDUAN */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="font-google text-[24px] font-semibold mb-6">
                Panduan Singkat
              </h3>

              <div className="space-y-6">
                {[
                  "Lengkapi data tim dan anggota.",
                  "Pastikan semua data sudah benar.",
                  "Setujui syarat dan ketentuan lomba.",
                  "Klik “Daftar Sekarang” untuk menyelesaikan pendaftaran.",
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1A73E8] text-white flex items-center justify-center font-semibold text-[14px] shrink-0">
                      {index + 1}
                    </div>

                    <p className="text-[15px] text-[#4B5563] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* BANTUAN */}
            <div className="bg-[#1A73E8] rounded-2xl p-6 text-white">
              <h3 className="font-google text-[30px] font-semibold">
                Butuh Bantuan ?
              </h3>

              <p className="text-[16px] mt-2 leading-relaxed">
                Hubungi kamu jika terdapat kesulitan saat mendaftar lomba.
              </p>

              <button className="mt-6 bg-white text-[#1A73E8] rounded-xl px-5 py-3 flex items-center gap-3 font-semibold">
                <Phone size={18} />
                0813-9223-8696
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}