'use client'; 

import React from 'react';
import { 
  ChevronLeft, 
  Calendar, 
  Users, 
  Clock, 
  Flag, 
  FileText, 
  Info, 
  User,
  Plus,
  Minus,
  Phone
} from 'lucide-react';
import { useRouter } from 'next/navigation'; // Import useRouter untuk tombol kembali cerdas

export default function DaftarLombaKelompokPage() {
  const router = useRouter(); // Inisialisasi router

  return (
    <div className="min-h-screen bg-background text-foreground font-plex pb-12">
      
      {/* HEADER KEMBALI */}
      <div className="max-w-7xl mx-auto pt-6 px-4 md:px-8">
        {/* Tombol kembali sekarang menggunakan router.back() agar dinamis */}
        <button 
          onClick={() => router.back()} 
          className="inline-flex items-center text-sm font-sans font-bold text-foreground hover:text-primary transition-colors cursor-pointer mb-6"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Kembali
        </button>
      </div>

      <main className="w-full max-w-7xl mx-auto px-4 md:px-8">
        
        {/* GRID LAYOUT (Kiri: Form, Kanan: Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          
          {/* KOLOM KIRI: FORM PENDAFTARAN */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Banner Image */}
            <div className="w-full h-48 md:h-64 rounded-xl overflow-hidden bg-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop" 
                alt="Banner Lomba" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title Section */}
            <div>
              <h1 className="text-2xl font-bold font-sans text-foreground mb-1">Form Pendaftaran</h1>
              <p className="text-sm text-foreground font-sans font-medium">
                Silahkan Daftar diri anda sebelum dapat melakukan Perlombaan
              </p>
            </div>

            {/* Main Form Elements */}
            <form className="space-y-6">
              
              {/* Input: Nama Tim */}
              <div className="space-y-2">
                <label className="block text-sm font-sans font-medium text-foreground">Nama Tim</label>
                <input 
                  type="text" 
                  placeholder="Nama dari Tim yang akan mengikuti Lomba"
                  className="w-full border border-padded-white rounded-md px-4 py-2.5 font-plex text-sm text-foreground placeholder:text-default-gray focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white"
                />
              </div>

              {/* Grid 2 Kolom untuk Input Baris ke-2 & ke-3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Input: Nama Ketua Tim */}
                <div className="space-y-2">
                  <label className="block text-sm font-sans font-medium text-foreground">Nama Ketua Tim</label>
                  <input 
                    type="text" 
                    placeholder="Nama dari ketua Tim"
                    className="w-full border border-padded-white rounded-md px-4 py-2.5 font-plex text-sm text-foreground placeholder:text-default-gray focus:outline-none focus:border-primary bg-white"
                  />
                </div>

                {/* Input: Email Ketua Tim */}
                <div className="space-y-2">
                  <label className="block text-sm font-sans font-medium text-foreground">Email Ketua Tim</label>
                  <input 
                    type="email" 
                    placeholder="Email aktif dari Ketua Tim"
                    className="w-full border border-padded-white rounded-md px-4 py-2.5 font-plex text-sm text-foreground placeholder:text-default-gray focus:outline-none focus:border-primary bg-white"
                  />
                </div>

                {/* Select: Institusi */}
                <div className="space-y-2">
                  <label className="block text-sm font-sans font-medium text-foreground">Institusi/Sekolah/Universitas</label>
                  <select className="w-full border border-padded-white rounded-md px-4 py-2.5 font-plex text-sm text-default-gray focus:outline-none focus:border-primary bg-white appearance-none cursor-pointer" style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}>
                    <option value="" disabled selected>Nama Institusi yang anda Tempati</option>
                    <option value="polines">Politeknik Negeri Semarang</option>
                    <option value="undip">Universitas Diponegoro</option>
                  </select>
                </div>

                {/* Input: Nomor Whatsapp */}
                <div className="space-y-2">
                  <label className="block text-sm font-sans font-medium text-foreground">Nomor Whatsapp</label>
                  <input 
                    type="tel" 
                    placeholder="Nomor Whatsapp aktif Institusi"
                    className="w-full border border-padded-white rounded-md px-4 py-2.5 font-plex text-sm text-foreground placeholder:text-default-gray focus:outline-none focus:border-primary bg-white"
                  />
                </div>

              </div>

              {/* Input: Jumlah Anggota Tim (Custom Counter) */}
              <div className="space-y-2">
                <label className="block text-sm font-sans font-medium text-foreground">Jumlah Anggota Tim (Termasuk Ketua)</label>
                <div className="flex items-center gap-2">
                  <div className="relative w-32 border border-padded-white rounded-md bg-white overflow-hidden flex items-center">
                    <User className="w-4 h-4 text-foreground absolute left-3" />
                    <input 
                      type="text" 
                      value="4" 
                      readOnly
                      className="w-full pl-9 pr-3 py-2 font-plex text-sm text-foreground focus:outline-none bg-transparent"
                    />
                  </div>
                  <button type="button" className="w-10 h-10 flex items-center justify-center border border-padded-white rounded-md bg-white hover:bg-gray-50 text-foreground transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                  <button type="button" className="w-10 h-10 flex items-center justify-center border border-padded-white rounded-md bg-white hover:bg-gray-50 text-foreground transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* List Anggota Tim */}
              <div className="space-y-2 pt-2">
                <label className="block text-sm font-sans font-medium text-foreground">Anggota Tim</label>
                <div className="border border-padded-white rounded-lg p-2 bg-white">
                  
                  <div className="grid grid-cols-12 gap-2 p-3 text-sm font-plex text-primary border-b border-padded-white/50">
                    <div className="col-span-1 font-sans font-semibold">1</div>
                    <div className="col-span-4 font-medium truncate">Yosan Sonjayas</div>
                    <div className="col-span-3">Ketua Tim</div>
                    <div className="col-span-4 truncate">yosansonphoenix@gmail.com</div>
                  </div>
                  
                  <div className="grid grid-cols-12 gap-2 p-3 text-sm font-plex text-foreground border-b border-padded-white/50">
                    <div className="col-span-1 font-sans text-default-gray">2</div>
                    <div className="col-span-4 truncate">Muhammad Aulia Radzaky</div>
                    <div className="col-span-3">Anggota Tim</div>
                    <div className="col-span-4 truncate text-default-gray">auliaraadzaky@gmail.com</div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 p-3 text-sm font-plex text-foreground border-b border-padded-white/50">
                    <div className="col-span-1 font-sans text-default-gray">3</div>
                    <div className="col-span-4 truncate">Novia Nastiti</div>
                    <div className="col-span-3">Anggota Tim</div>
                    <div className="col-span-4 truncate text-default-gray">auliaraadzaky@gmail.com</div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 p-3 text-sm font-plex text-foreground">
                    <div className="col-span-1 font-sans text-default-gray">4</div>
                    <div className="col-span-4 truncate">Alif Hakim</div>
                    <div className="col-span-3">Anggota Tim</div>
                    <div className="col-span-4 truncate text-default-gray">auliaraadzaky@gmail.com</div>
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <button type="button" className="px-6 py-2.5 rounded-md border border-primary text-primary font-sans font-medium text-sm hover:bg-blue-50 transition-colors">
                  Batal
                </button>
                <button type="submit" className="px-6 py-2.5 rounded-md bg-primary text-white font-sans font-medium text-sm hover:bg-primary-hover transition-colors shadow-sm">
                  Daftar Sekarang
                </button>
              </div>

            </form>
          </div>

          {/* KOLOM KANAN: SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            
            <div className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-bold font-sans text-foreground">Informasi Lomba</h2>
                <Info className="w-5 h-5 text-foreground" />
              </div>
              
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-default-gray mt-0.5" />
                  <div>
                    <p className="text-xs text-default-gray font-plex mb-0.5">Tanggal Pelaksanaan</p>
                    <p className="text-sm font-bold font-sans text-foreground">26 Maret 2026</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-default-gray mt-0.5" />
                  <div>
                    <p className="text-xs text-default-gray font-plex mb-0.5">Tipe Lomba</p>
                    <p className="text-sm font-bold font-sans text-foreground">Kelompok</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-default-gray mt-0.5" />
                  <div>
                    <p className="text-xs text-default-gray font-plex mb-0.5">Batas waktu Pendaftaran</p>
                    <p className="text-sm font-bold font-sans text-foreground">25 Maret 2026</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Flag className="w-5 h-5 text-default-gray mt-0.5" />
                  <div>
                    <p className="text-xs text-default-gray font-plex mb-0.5">Pelaksanaan Lomba</p>
                    <p className="text-sm font-bold font-sans text-foreground">Online</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-padded-white p-6 shadow-sm">
              <h2 className="text-base font-bold font-sans flex items-center gap-2 border-b border-padded-white pb-4 mb-4">
                <FileText className="w-5 h-5 text-foreground" /> Dokumen
              </h2>
              
              <div className="border border-padded-white rounded-lg p-3 flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-medium font-sans text-foreground truncate group-hover:text-primary transition-colors">
                    Aturan Lomba NEXT Piloting - Revi...
                  </p>
                  <p className="text-xs text-default-gray mt-1">PDF</p>
                </div>
                <div className="w-16 h-12 bg-gray-900 rounded flex-shrink-0 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-40 text-[8px] text-white p-1 break-words font-mono">
                     RULESET NEXT PILOTING v1.0
                   </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-xl border border-primary p-6 shadow-sm text-white">
              <h2 className="text-lg font-bold font-sans mb-1">Butuh bantuan ?</h2>
              <p className="text-sm font-plex opacity-90 mb-5">
                Hubungi kami jika ada Masalah mendaftar lomba
              </p>
              
              <button className="bg-white text-primary flex items-center px-4 py-2 rounded-md font-sans text-sm font-semibold hover:bg-gray-50 transition-colors">
                <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                  <Phone className="w-3 h-3 text-primary" />
                </span>
                0813-9223-8696
              </button>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}