"use client";

import { useState } from "react";
import Image from "next/image";
import { User, Users, GraduationCap, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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

          {/* INPUT FIELDS */}
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="block text-[14px] font-medium text-gray-600">Email</label>
              <input
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[14px] font-medium text-gray-600">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* LOGIN BUTTON & FOOTER */}
          <div className="mt-20 space-y-4">
            <button className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-2 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100">
              Masuk
            </button>
            <p className="text-center text-[13px] text-gray-500">
              Belum Punya Akun?{" "}
              <span className="text-[#1A73E8] font-bold cursor-pointer hover:underline">
                Daftar Sekarang
              </span>
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}