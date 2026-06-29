"use client";

import { ChevronRight, Send } from "lucide-react";
import Link from 'next/link';

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nama = formData.get("nama");
    const pesan = formData.get("pesan");

    const subject = encodeURIComponent(`Pesan dari ${nama}`);
    const body = encodeURIComponent(`Nama: ${nama}\n\nPesan:\n${pesan}`);

    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=arenakarya.cs@gmail.com&su=${subject}&body=${body}`, "_blank");
  };
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Banner Header Section */}
      <section className="relative bg-[#0F2B5C] text-center pt-32 pb-20 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2B5C]/90 via-[#0F2B5C]/75 to-[#F8FAFC]"></div>
        
        {/* Main Content inside Banner */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-blue-300 uppercase mb-4 bg-blue-900/40 px-4 py-1.5 rounded-full border border-blue-800/30">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">Hubungi Kami</span>
          </div>
          
          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-md">
            Hubungi Kami
          </h1>
          
          <p className="text-slate-300 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
            Punya Pertanyaan, Kritik, atau Saran? Yuk Hubungi Kami
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">

        <form onSubmit={handleSubmit} className="mt-12 space-y-6 max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.04)] focus-within:shadow-[0_20px_50px_rgba(26,115,232,0.08)] transition-all duration-300">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Nama</label>
            <input
              type="text"
              name="nama"
              required
              placeholder="Nama Anda"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-3.5 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#1A73E8] focus:ring-4 focus:ring-blue-100/50 outline-none transition-all duration-300 font-medium text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Pesan atau Kritik</label>
            <textarea
              name="pesan"
              required
              placeholder="Tulis Pesan Anda"
              rows={6}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-3.5 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#1A73E8] focus:ring-4 focus:ring-blue-100/50 outline-none transition-all duration-300 font-medium text-sm"
            />
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="group/btn flex items-center justify-center gap-3 rounded-xl bg-[#1A73E8] hover:bg-blue-600 pl-10 pr-8 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full sm:w-auto"
            >
              Kirim Pesan
              <div className="shrink-0 p-1.5 bg-white/20 rounded-lg group-hover/btn:bg-white/30 transition-colors">
                <Send className="w-3.5 h-3.5 text-white" />
              </div>
            </button>
          </div>
        </form>

        {/* CARD */}
        <div className="mt-24 mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <a
            href="https://wa.me/6281328872526"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(26,115,232,0.08)] hover:-translate-y-1.5"
          >
            <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-transparent flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img src="/icons/whatsapp.png" className="w-12 h-12 object-contain" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">WhatsApp</h3>
            <p className="text-sm text-slate-500 font-medium">+62 813-2887-2526</p>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=arenakarya.cs@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(26,115,232,0.08)] hover:-translate-y-1.5"
          >
            <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-transparent flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img src="/icons/email.png" className="w-12 h-12 object-contain" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Email</h3>
            <p className="text-sm text-slate-500 font-medium">arenakarya.cs@gmail.com</p>
          </a>

          <a
            href="https://maps.app.goo.gl/BqQVWXzpzXGdBoo88"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(26,115,232,0.08)] hover:-translate-y-1.5"
          >
            <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-transparent flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img src="/icons/location.png" className="w-12 h-12 object-contain" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Alamat</h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Jl. Prof. Soedarto, Tembalang, Semarang
            </p>
          </a>
        </div>
      </section>
    </main>
  );
}