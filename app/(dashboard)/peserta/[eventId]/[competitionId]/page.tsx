"use client";

import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link'; // <-- IMPORT LINK UNTUK NAVIGASI DITAMBAHKAN DI SINI 🚀

export default function CompetitionDetailPage({ 
  params 
}: { 
  params: { eventId: string; competitionId: string } 
}) {
  const router = useRouter();

  // Mock data judul lomba
  const competitionTitle = "#C4 - 621 NEXT Piloting Tournament";
  const eventName = "Polythecnic Computer Club";

  return (
    <div className="min-h-screen bg-white pb-20" style={{ fontFamily: '"Google Sans", "Roboto", sans-serif' }}>
      
      {/* Container Utama */}
      <div className="max-w-[1200px] mx-auto px-6 pt-6">
        
        {/* Tombol Kembali */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium py-1.5 px-4 rounded-lg mb-6 transition-all active:scale-95 text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Kembali
        </button>

        {/* HERO SECTION: Banner Gambar & Judul */}
        <div className="relative w-full h-[200px] md:h-[280px] rounded-xl overflow-hidden mb-8 shadow-sm">
          {/* Background Image - Ganti src dengan gambar aslimu (robot Armored Core) */}
          <img 
            src="/images/robot-banner.jpg" 
            alt="Hero" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1615592389070-bcc97e0504e3?q=80&w=2070&auto=format&fit=crop";
            }}
          />
          {/* Overlay Gradient Hitam untuk Text */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center p-8 md:p-10">
            <h1 className="text-white text-2xl md:text-4xl font-bold mb-1 tracking-wide">
              {competitionTitle}
            </h1>
            <p className="text-gray-200 text-sm md:text-base font-medium">
              {eventName}
            </p>
          </div>
        </div>

        {/* MAIN CONTENT: Layout 2 Kolom */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* SISI KIRI: Status & Deskripsi */}
          <div className="flex-1 w-full">
            
            {/* Status Lomba */}
            <div className="flex items-center justify-between mb-4 mt-2">
              <h3 className="text-xl font-bold text-gray-900">Status Lomba :</h3>
              <span className="bg-[#1a73e8] text-white px-6 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                Berlangsung
              </span>
            </div>
            
            {/* Garis Pemisah */}
            <hr className="border-gray-300 mb-6" />

            {/* Deskripsi Lomba */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900">
                Deskripsi Lomba
              </h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-sm md:text-base">
                <p>
                  Lomba NEXT Piloting Tournament adalah lomba yang memungkinkan para peserta untuk mengemudikan NEXT ciptaan
                  Rayleonard inc., Rosenthal, dan MSAC International. Lomba ini mengharuskan para peserta untuk bertarung sambil
                  menjalankan sebuah NEXT dan membunuh satu sama lain.
                </p>
                <p>
                  Peserta yang membunuh paling banyak pilot dan menghancurkan NEXT mereka akan mendapat bayaran terbesar.
                </p>
                <p>Good Luck - And happy Hunting</p>
              </div>
            </div>
          </div>

          {/* SISI KANAN (SIDEBAR): CTAs & Detail Lomba */}
          <div className="w-full lg:w-[380px] shrink-0 flex flex-col gap-4">
            
            {/* ========================================== */}
            {/* TOMBOL AKSI YANG SUDAH DIBUNGKUS LINK 🎯 */}
            {/* ========================================== */}
            <Link href={`/peserta/${params.eventId}/${params.competitionId}/daftar`} className="w-full block">
              <button className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white font-semibold py-3 rounded-lg shadow-sm transition-all active:scale-[0.98]">
                Daftar Lomba
              </button>
            </Link>

            <button className="w-full bg-[#fbbc04] hover:bg-[#f2a600] text-[#202124] font-semibold py-3 rounded-lg shadow-sm transition-all active:scale-[0.98]">
              Petunjuk Teknis
            </button>

            {/* Card Detail Lomba */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-2 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Detail Lomba
              </h3>

              <div className="space-y-3 text-sm md:text-base text-gray-800">
                {/* Gunakan Grid/Flex agar titik dua (:) sejajar sempurna */}
                <div className="flex">
                  <span className="w-32 shrink-0">Kategori Lomba</span>
                  <span className="font-semibold">: Jenis Lomba apalah</span>
                </div>
                
                <div className="flex">
                  <span className="w-32 shrink-0">Tipe Lomba</span>
                  <span className="font-semibold">: Tim</span>
                </div>

                <div className="flex">
                  <span className="w-32 shrink-0">Mulai Lomba</span>
                  <span className="font-semibold">: 10:00 WIB, 26 Maret 2026</span>
                </div>

                <div className="flex">
                  <span className="w-32 shrink-0">Max Tim</span>
                  <span className="font-semibold">: 12 Tim</span>
                </div>
              </div>
            </div>

          </div>
          {/* Selesai Sidebar */}

        </div>
      </div>
    </div>
  );
}