"use client";

import React from 'react';
import { 
  ChevronLeft, 
  CalendarDays, 
  Upload, 
  FileEdit, 
  Trophy, 
  Award,
  CheckCircle2,
  XCircle,
  MessageSquare,
  X
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PendaftaranDashboardPage() {
  const router = useRouter();

  const competitionTitle = "#C4 - 621 NEXT Piloting Tournament";
  const eventName = "Polythecnic Computer Club";

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-20" style={{ fontFamily: '"Google Sans", "Roboto", sans-serif' }}>
      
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

        {/* HERO SECTION */}
        <div className="relative w-full h-[200px] md:h-[240px] rounded-xl overflow-hidden mb-8 shadow-sm">
          <img 
            src="/images/robot-banner.jpg" 
            alt="Hero" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1615592389070-bcc97e0504e3?q=80&w=2070&auto=format&fit=crop";
            }}
          />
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
          
          {/* ================= SISI KIRI ================= */}
          <div className="flex-1 w-full space-y-8">
            
            {/* Deskripsi Lomba */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">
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

            {/* Timeline Lomba Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-8">Timeline Lomba</h3>
              
              <div className="relative pl-4 space-y-8">
                {/* Garis vertikal background timeline */}
                <div className="absolute left-[35px] top-4 bottom-8 w-[2px] bg-gray-200"></div>

                {/* Step 1: Pendaftaran */}
                <div className="relative flex items-start gap-6">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center shrink-0 shadow-sm border-4 border-white">
                    <CalendarDays className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <h4 className="font-bold text-gray-900">Pendaftaran & registrasi</h4>
                    <p className="text-gray-500 text-sm">peserta melakukan pendaftaran melalui website</p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                </div>

                {/* Step 2: Pengiriman Karya */}
                <div className="relative flex items-start gap-6">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center shrink-0 shadow-sm border-4 border-white">
                    <Upload className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <h4 className="font-bold text-gray-900">Pengiriman Karya</h4>
                    <p className="text-gray-500 text-sm">Peserta mengirimkan Karya terbaik mereka ke Website</p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                </div>

                {/* Step 3: Penjurian */}
                <div className="relative flex items-start gap-6">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center shrink-0 shadow-sm border-4 border-white">
                    <FileEdit className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <h4 className="font-bold text-gray-900">Penjurian</h4>
                    <p className="text-gray-500 text-sm">Juri Menilaikan karya dari Peserta yang telah dikirim</p>
                  </div>
                  {/* Ikon kuning 3 titik custom */}
                  <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-white text-xs font-bold leading-none mb-1">...</span>
                  </div>
                </div>

                {/* Step 4: Pengumuman */}
                <div className="relative flex items-start gap-6">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 border-4 border-white">
                    <Trophy className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <h4 className="font-bold text-gray-500">Pengumuman Pemenang</h4>
                    <p className="text-gray-400 text-sm">Pengumuman pemenang Lomba yang ditampilkan di Web</p>
                  </div>
                  <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                </div>

                {/* Step 5: Penghargaan */}
                <div className="relative flex items-start gap-6">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 border-4 border-white">
                    <Award className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <h4 className="font-bold text-gray-500">Pemberi Penghargaan</h4>
                    <p className="text-gray-400 text-sm">Panitia memberikan Penghargaan pemenang Lomba</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ================= SISI KANAN (SIDEBAR) ================= */}
          <div className="w-full lg:w-[420px] shrink-0 space-y-6">
            
            {/* Status Header */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-gray-900">Status Lomba :</h3>
              <span className="bg-[#1a73e8] text-white px-6 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                Berlangsung
              </span>
            </div>
            
            <hr className="border-gray-300" />
            
            <p className="text-gray-600 text-xs leading-relaxed">
              Lomba dengan status <strong>Selesai</strong> tidak bisa diikuti lagi, dan peserta tidak dapat mengupload Karya disaat lomba sudah Selesai
            </p>

            {/* Blue Card: Upload Karya */}
            <div className="bg-[#1a73e8] rounded-xl p-6 text-white shadow-md">
              <h3 className="text-xl font-bold mb-1">Upload karya</h3>
              <p className="text-blue-100 text-sm mb-6">Unggah karya anda sesuai dengan ketentuan lomba</p>
              <button className="bg-white text-[#1a73e8] hover:bg-gray-50 font-bold py-2.5 px-6 rounded-lg text-sm flex items-center gap-2 transition-colors">
                <Upload className="w-4 h-4" />
                Upload Karya
              </button>
            </div>

            {/* Yellow Button: Invite */}
            <button className="w-full bg-[#fbbc04] hover:bg-[#f2a600] text-[#202124] font-bold py-3.5 rounded-xl shadow-sm transition-all active:scale-[0.98]">
              Invite Peserta Lain
            </button>

            {/* Detail Lomba Box */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-5">Detail Lomba</h3>
              <div className="space-y-3 text-sm text-gray-800">
                <div className="flex"><span className="w-36 shrink-0 text-gray-600">Kategori Lomba</span><span className="font-semibold">: Jenis Lomba apalah</span></div>
                <div className="flex"><span className="w-36 shrink-0 text-gray-600">Mulai Lomba</span><span className="font-semibold">: 10:00 WIB, 26 Maret 2026</span></div>
                <div className="flex"><span className="w-36 shrink-0 text-gray-600">Akhir Lomba</span><span className="font-semibold">: 13:00 WIB, 26 Maret 2026</span></div>
                <div className="flex"><span className="w-36 shrink-0 text-gray-600">Max Peserta Lomba</span><span className="font-semibold">: 12 Tim</span></div>
                <div className="flex"><span className="w-36 shrink-0 text-gray-600">Jumlah Peserta Terdaftar</span><span className="font-semibold">: 10 Tim</span></div>
                
                {/* PDF Attachment UI */}
                <div className="flex items-start pt-2">
                  <span className="w-36 shrink-0 text-gray-600 mt-1">Aturan Lomba</span>
                  <div className="flex-1 flex items-start gap-2 border border-gray-200 rounded-lg p-2.5 shadow-sm">
                    <span className="font-semibold mr-1">:</span>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-[#1a73e8] underline cursor-pointer hover:text-blue-800 line-clamp-1">
                        Aturan Lomba NEXT Piloting - Revisi 62...
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5 font-medium">PDF</p>
                    </div>
                    {/* Dummy image for PDF thumbnail */}
                    <div className="w-12 h-8 bg-gray-800 rounded flex-shrink-0 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1615592389070-bcc97e0504e3?w=100" alt="pdf thumb" className="w-full h-full object-cover opacity-50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Butuh Bantuan Box */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Butuh bantuan ?</h3>
              <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                jika ada masalah atau kendala dalam perlombaan, silahkan hubungi Panitia yang bersangkutan melalui kontak berikut
              </p>
              <button className="bg-[#1a73e8] hover:bg-[#1557b0] text-white font-semibold py-2 px-4 rounded-lg text-sm flex items-center gap-2 transition-colors">
                <MessageSquare className="w-4 h-4" />
                Hubungi Panitia
              </button>
            </div>

            {/* Tombol Batal Ikut Lomba */}
            <button className="w-full bg-[#ea4335] hover:bg-red-600 text-white font-bold py-3 rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              <XCircle className="w-5 h-5" />
              Batal Ikut Lomba
            </button>

          </div>
          {/* Akhir Sidebar */}

        </div>
      </div>
    </div>
  );
}