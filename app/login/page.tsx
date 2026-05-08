"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setMessage('Loading...')
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

     if (error) {
      setMessage(error.message)
      return
    }

    const user = data.user

    const { data: profile, error: errProfile } = await supabase
        .from('profiles')
        .select('role_id')
        .eq('id', user.id)
        .single()

    if (errProfile || !profile) {
      setMessage('Profile Tidak Ditemukan')
      return
    }
    setMessage(`Login success | role_id: ${profile.role_id}`)

    switch (profile.role_id) {
      case 1:
        router.push('/dashboard/admin')
        break
      case 2:
        router.push('/dashboard/penyelenggara')
        break
      case 3:
        router.push('/dashboard/juri')
        break
      case 4:
        router.push('/dashboard/peserta')
        break
      default:
        setMessage('Role tidak valid')
    }
  } 
  

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      
      {/* CONTAINER TENGAH */}
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg flex overflow-hidden">
        
        {/* KIRI */}
        <div className="hidden lg:flex w-[45%] p-5">
          <div className="relative w-full h-full">
            <Image
              src="/bg-login.png"
              alt="Background"
              fill
              className="object-cover rounded-xl"
            />
          </div>
        </div>

        {/* KANAN */}
        <div className="w-full lg:w-[55%] flex flex-col px-8 lg:px-16 py-10 justify-center">
          
          <div className="w-full max-w-md mx-auto">
            
            {/* LOGO */}
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="Logo"
                width={200}
                height={100}
              />
            </div>

            {/* TITLE */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[#2A2A2A]">
                Selamat Datang
              </h1>
              <p className="text-sm text-gray-500">
                Masuk ke akun Anda
              </p>
            </div>

            {/* INPUT */}
            <div className="space-y-6">
              
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  placeholder="Masukkan email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 border rounded-lg px-4 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Password</label>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>
              </div>

            </div>

            {/* BUTTON */}
            <div className="mt-10 space-y-3">
              <button
                onClick={handleLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
              >
                Masuk
              </button>

              {message && (
                <p className="text-center text-sm text-gray-600">
                  {message}
                </p>
              )}

              <p className="text-center text-sm text-gray-500">
                Belum punya akun?{" "}
                <Link href="/register" className="text-blue-600 font-semibold cursor-pointer">
                  Daftar
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}