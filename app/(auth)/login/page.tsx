"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from "lucide-react";
import Toast from "@/components/ui/Toast";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setToast({
        show: true,
        message: error.message,
        type: "error",
      });

      setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);

      return;
    }

    const user = data.user

    const { data: profile, error: errProfile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single()

    if (errProfile || !profile) {
      setToast({
        show: true,
        message: "Profile tidak ditemukan",
        type: "error",
      });

      setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
      return;
    }

    setToast({
      show: true,
      message: "Login berhasil!",
      type: "success",
    });

    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 2000);

    console.log("Data user:", user);
    console.log("Data profile:", profile);

    switch (Number(profile.role_id)) {
      case 1:
        router.push('/admin/home')
        break
      case 2:
        router.push('/organizer/home')
        break
      case 3:
        router.push('/judge/home')
        break
      case 4:
        router.push('/participant/home')
        break
      default:
        setToast({
          show: true,
          message: "Role tidak valid",
          type: "error",
        });

        setTimeout(() => {
          setToast((prev) => ({ ...prev, show: false }));
        }, 3000);
    }
  }


  return (
    <div className="flex min-h-screen w-full bg-white overflow-hidden">
      {/* SISI KIRI - Gambar Full */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="/images/alea_ecta_est.png"
          alt="Background"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
      </div>

      {/* SISI KANAN - Form Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-md mx-auto">

          <div className="mb-8">
            <Image
              src="/logo/logo.png"
              alt="Logo Arena Karya"
              width={220}
              height={100}
              className="object-contain"
            />
          </div>

          <div className="mb-10">
            <h1 className="text-[32px] font-bold text-[#2A2A2A] leading-tight">Selamat Datang</h1>
            <p className="text-[14px] text-gray-500">Masuk ke akun Anda</p>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-600">Email</label>
              <input
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[13px] font-medium text-gray-600">Password</label>
                <Link href="/forgot-password" className="text-[12px] font-semibold text-[#3B82F6] underline hover:text-[#2563EB]">
                  Lupa Kata Sandi?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            <button onClick={handleLogin} className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-2.5 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100">
              Masuk
            </button>
            <p className="text-center text-[14px] text-gray-500">
              Belum punya akun? <Link href="/register" className="text-[#1A73E8] font-semibold hover:underline">Daftar</Link>
            </p>
          </div>

        </div>
      </div>
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
      />
    </div>
  )
}