"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) setMessage(`Gagal: ${error.message}`);
      else setMessage("Berhasil! Cek email kamu untuk link reset.");
    } catch (err) {
      setMessage("Terjadi kesalahan sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background font-plex">
      {/* KIRI: Background Image */}
      <div className="hidden md:block w-[566px] flex-shrink-0 p-6 h-full">
        <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
          <img
            src="/images/alea_ecta_est.png"
            alt="Background"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>

      {/* KANAN: Form Lupa Password */}
      <div className="flex flex-1 items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <img 
              src="/images/arena-karya.png" 
              alt="Logo Arena Karya" 
              className="h-24 w-auto object-contain mx-auto md:mx-0" 
            />
          </div>

          <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">
            Lupa Kata Sandi
          </h1>
          <p className="mb-8 text-sm text-default-gray font-plex">
            Masukkan email Anda untuk mengatur ulang kata sandi
          </p>

          <form onSubmit={handleReset}>
            <div className="mb-8"> 
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground text-left">Email</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                {/* py-2.5 membuat kolom lebih ramping */}
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan Email Anda"
                  className="w-full rounded-[15px] border border-gray-300 bg-white py-2.5 pl-12 pr-6 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[15px] bg-primary py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-primary-hover disabled:opacity-70"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          {message && (
            <p className={`mt-4 text-sm text-center ${message.includes('Gagal') ? 'text-arka-red' : 'text-arka-green'}`}>
              {message}
            </p>
          )}

          <div className="mt-8 text-center text-sm text-default-gray font-plex">
            Kembali ke <Link href="/login" className="font-bold text-primary underline">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}