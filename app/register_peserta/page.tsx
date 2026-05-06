"use client";

import { useState } from "react";
import Image from "next/image";
import { User, Users, GraduationCap, Eye, EyeOff, ChevronDown } from "lucide-react";

export default function RegisterPesertaPage() {
  const [role, setRole] = useState("peserta");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tanggalLahir, setTanggalLahir] = useState("");

  return (
<div className="min-h-screen flex bg-white">
      
      {/* SISI KIRI - Gambar (40%) */}
      <div className="hidden lg:flex w-[45%] p-5"> 
        <div className="relative w-full h-full">
          <Image
            src="/bg-login.png" // Pastikan gambar ini tersedia
            alt="Background"
            fill
            className="object-cover rounded-[24px]"
            priority
          />
        </div>
      </div>

      {/* SISI KANAN - Form (60%) */}
      <div className="w-full lg:w-[55%] flex flex-col px-8 lg:px-20 py-12 justify-center">
        
        {/* Kontainer Utama Form - Kita batasi lebarnya agar tidak terlalu melar ke kanan */}
        <div className="w-full max-w-xl">
          
          {/* LOGO - Rata Kiri */}
          <div className="mb-6">
            <Image
              src="/logo.png" // Pastikan logo Arena Karya kamu sesuai
              alt="Logo Arena Karya"
              width={240}
              height={150}
              className="object-contain"
            />
          </div>

          {/* TITLE & SUBTITLE */}
          <div className="mb-8 text-left">
            <h1 className="text-[30px] font-bold text-[#2A2A2A] leading-tight">
              Selamat Datang
            </h1>
            <p className="text-[14px] text-gray-500">
              Daftar dan mulai perjalanan Anda
            </p>
          </div>

          {/* ROLE SELECTOR */}
          <div className="flex gap-4 mb-10 w-full">
            {[
              { id: "penyelenggara", label: "Penyelenggara", icon: <User size={18} /> },
              { id: "juri", label: "Juri", icon: <Users size={18} /> },
              { id: "peserta", label: "Peserta", icon: <GraduationCap size={18} /> },
            ].map((item) => {
              const isDisabled = item.id !== "peserta";

              return (
                <button
                  key={item.id}
                  onClick={() => !isDisabled && setRole(item.id)}
                  disabled={isDisabled}
                  className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl border border-gray-300 transition-all
                  ${
                    role === item.id
                      ? "bg-[#1A73E8] text-white border-[#1A73E8]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="mb-0.5">{item.icon}</div>
                  <span className="font-semibold text-[12px] leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* FORM FIELDS - Menggunakan Grid agar rapi sesuai gambar */}
          <div className="space-y-4">
            
            {/* Nama Lengkap */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-600">Nama Lengkap</label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
              />
            </div>

            {/* Tempat & Tanggal Lahir */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Tempat Lahir</label>
                <input type="text" 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Tanggal Lahir</label>
                <input
                  type="date"
                  value={tanggalLahir}
                  onChange={(e) => setTanggalLahir(e.target.value)}
                  className={`w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all ${
                    tanggalLahir ? "text-black" : "text-gray-400"
                  }`}
                />
              </div>
            </div>

            {/* Jenjang & Nama Sekolah */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Jenjang Pendidikan</label>
                <div className="relative">
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none appearance-none bg-white text-gray-400 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all">
                    <option>Pilih salah satu</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Nama Sekolah</label>
                <div className="relative">
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none appearance-none bg-white text-gray-400 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all">
                    <option>Pilih sekolah</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Email & No Telepon */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                <input type="tel" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all" />
              </div>
            </div>

            {/* Provinsi & Kota */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Provinsi (Sekolah)</label>
                <div className="relative">
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none appearance-none bg-white text-gray-400 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all">
                    <option>Pilih salah satu</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Kota/Kabupaten (Sekolah)</label>
                <div className="relative">
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none appearance-none bg-white text-gray-400 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all">
                    <option>Pilih salah satu</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Kecamatan */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-600">Kecamatan (Sekolah)</label>
              <div className="relative">
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none appearance-none bg-white text-gray-400 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all">
                  <option>Pilih salah satu</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Alamat Lengkap */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-600">Alamat (Sekolah)</label>
              <textarea 
                placeholder="Masukkan alamat lengkap"
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
              />
            </div>

            {/* Password & Konfirmasi */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Konfirmasi Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Konfirmasi password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* REGISTER BUTTON */}
          <div className="mt-10 space-y-4">
            <button className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-2 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100">
              Daftar
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}