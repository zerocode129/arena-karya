"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Gagal: Kata sandi tidak cocok.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) setMessage(`Gagal: ${error.message}`);
      else {
        setMessage("Berhasil! Kata sandi telah diperbarui.");
        setTimeout(() => router.push("/login"), 2000);
      }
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

      {/* KANAN: Form Reset */}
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
            Atur Ulang Kata Sandi
          </h1>
          <p className="mb-8 text-sm text-default-gray font-plex">
            Silakan masukkan kata sandi baru Anda
          </p>

          <form onSubmit={handleUpdatePassword}>
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-foreground text-left">Kata Sandi Baru</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                {/* py-2.5 agar lebih ramping */}
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-[15px] border border-gray-300 bg-white py-2.5 pl-12 pr-6 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="mb-2 block text-sm font-medium text-foreground text-left">Konfirmasi Kata Sandi</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="w-full rounded-[15px] border border-gray-300 bg-white py-2.5 pl-12 pr-6 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[15px] bg-primary py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-primary-hover disabled:opacity-70"
            >
              {loading ? "Menyimpan..." : "Simpan Kata Sandi"}
            </button>
          </form>

          {message && (
            <p className={`mt-4 text-sm text-center ${message.includes('Gagal') ? 'text-arka-red' : 'text-arka-green'}`}>
              {message}
            </p>
          )}

          <div className="mt-8 text-center text-sm text-default-gray font-plex">
            Tiba-tiba ingat? <Link href="/login" className="font-bold text-primary underline">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}