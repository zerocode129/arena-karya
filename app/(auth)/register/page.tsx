'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { User, Users, GraduationCap, Eye, EyeOff, ChevronDown } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Toast from "@/components/ui/Toast";

export default function RegisterPage() {
  // ROUTE
  const router = useRouter();

  // STATE GLOBAL & AUTH
  const [role, setRole] = useState("penyelenggara");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // STATE KHUSUS PENYELENGGARA
  const [orgName, setOrgName] = useState("");
  const [orgDesc, setOrgDesc] = useState("");
  const [picName, setPicName] = useState("");
  const [picPhone, setPicPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [orgAddress, setOrgAddress] = useState("");

  // STATE KHUSUS JURI
  const [bio, setBio] = useState(""); 
  const [speciality, setSpeciality] = useState("");
  const [lastEducation, setLastEducation] = useState("");
  const [institution, setInstitution] = useState("");
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");

  // STATE KHUSUS PESERTA
  const [birthPlace, setBirthPlace] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Toast Helper
  const showToast = (message: string, type: "success" | "error" | "warning" = "success") => {
    setToast({ show: true, message, type });

    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const showError = (msg: string) => showToast(msg, "error");

  // LOGIC REGISTER SUPABASE
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!role) {
      showError("Pilih role terlebih dahulu!");
      return;
    }

    if (!email || !password) {
      showError("Email dan Password wajib diisi!");
      return;
    }

    if (password !== confirmPassword) {
      showError("Password tidak sama!");
      return;
    }  

    try {
      // Buat User di Auth Supabase
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: role,
            username: username,
            phone: phone,
          }
        }
      });

      if (authError) throw authError;
      if (!data.user) throw new Error("User gagal dibuat. Cek konfigurasi Supabase.");

      // Auto Login
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (loginError) throw loginError

      // Ambil user dari session
      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user) throw new Error("User session tidak ditemukan")

      // Insert ke tabel berdasarkan Role
      if (role === "penyelenggara") {
        // Validasi Data
        if (!orgName || !picName || !picPhone) {
          showError("Nama Organisasi, PIC, dan No PIC wajib!");
          return;
        }
        const { error: rpcError } = await supabase.rpc('register_organizer', {
          o_org_name: orgName,
          o_org_desc: orgDesc,
          o_pic_name: picName,
          o_pic_phone: picPhone,
          o_addr: orgAddress,
          o_web: website
        });
        if (rpcError) throw new Error(`Gagal menyimpan data penyelenggara: ${rpcError.message}`);
      } 
      
      else if (role === "juri") {
        // Validasi Data
        if (!institution || !lastEducation) {
          showError("Institusi dan Pendidikan Terakhir wajib diisi!");
          return;
        }
        const { error: rpcError } = await supabase.rpc('register_judge', {
          j_bio: bio,
          j_speciality: speciality,
          j_institution: institution,
          j_last_education: lastEducation ?? null,
          j_prefix: prefix,
          j_suffix: suffix
        });
        
        if (rpcError) throw new Error(`Gagal menyimpan data juri: ${rpcError.message}`);
      }
      
      else if (role === "peserta") {
         // Validasi Data
        if (!educationLevel) {
          showError("Pilih jenjang pendidikan terlebih dahulu!");
          return;
        }
        const { error: rpcError } = await supabase.rpc('register_participant', {
          p_city: birthPlace,
          p_birth_date: birthDate ?? null,
          p_edu_level: educationLevel ?? null,
          p_school: schoolName,
          p_prov: province,
          p_reg: city,
          p_dist: district,
          p_addr: schoolAddress
        });
        
        if (rpcError) throw new Error(`Gagal menyimpan data peserta: ${rpcError.message}`);
      }
      showToast("Register berhasil!", "success");

      // REDIRECT KE DASHBOARD SESUAI ROLE DAN ID
      router.push('/' + role + '/beranda')
      
      // REDIRECT KE VERIFIKASI EMAIL
      // router.push('/verify-email-notice');
      
    } catch (error: any) {
      console.error("Error Registrasi:", error);
      showError(error.message || "Terjadi kesalahan sistem");
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white overflow-hidden">
      {/* SISI KIRI - Gambar Full */}
      <div className="hidden lg:block lg:w-1/2 relative">
          <Image
            src="/images/alea_ecta_est.png" 
            alt="Background"
            fill
            className="object-cover"
            priority
          />
      </div>

      {/* SISI KANAN - Form Scrollable */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-md mx-auto py-10">
          
          {/* LOGO */}
          <div className="mb-8">
            <Image
              src="/logo/logo.png"
              alt="Logo Arena Karya"
              width={220}
              height={100}
              className="object-contain"
            />
          </div>

          {/* TITLE */}
          <div className="mb-8">
            <h1 className="text-[32px] font-bold text-[#2A2A2A] leading-tight">
              Selamat Datang
            </h1>
            <p className="text-[14px] text-gray-500">
              Daftar dan mulai perjalanan Anda
            </p>
          </div>

          {/* ROLE SELECTOR */}
          <div className="flex gap-3 mb-8 w-full">
            {[
              { id: "penyelenggara", label: "Penyelenggara", icon: <User size={16} /> },
              { id: "juri", label: "Juri", icon: <Users size={16} /> },
              { id: "peserta", label: "Peserta", icon: <GraduationCap size={16} /> },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl border transition-all
                ${
                  role === item.id
                    ? "bg-[#1A73E8] text-white border-[#1A73E8]"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="mb-0.5">{item.icon}</div>
                <span className="font-semibold text-[12px] leading-none">{item.label}</span>
              </button>
            ))}
          </div>

          {/* FORM AREA */}
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* --- GLOBAL: NAMA LENGKAP --- */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-600">Nama Lengkap</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]"
                required
              />
            </div>

            {/* ======================================= */}
            {/* FORM KHUSUS PENYELENGGARA               */}
            {/* ======================================= */}
            {role === "penyelenggara" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Nama Organisasi</label>
                  <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Masukkan nama organisasi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Deskripsi Organisasi</label>
                  <textarea rows={2} value={orgDesc} onChange={(e) => setOrgDesc(e.target.value)} placeholder="Masukkan deskripsi organisasi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama PIC</label>
                    <input type="text" value={picName} onChange={(e) => setPicName(e.target.value)} placeholder="Masukkan nama pic" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon PIC</label>
                    <input type="tel" value={picPhone} onChange={(e) => setPicPhone(e.target.value)} placeholder="Masukkan nomor telepon pic" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Website</label>
                    <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Masukkan nama website" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Alamat (Organisasi)</label>
                  <textarea rows={2} value={orgAddress} onChange={(e) => setOrgAddress(e.target.value)} placeholder="Masukkan alamat lengkap" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
              </>
            )}

            {/* ======================================= */}
            {/* FORM KHUSUS JURI                        */}
            {/* ======================================= */}
            {role === "juri" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Bio</label>
                  <textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Masukkan bio" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Keahlian</label>
                  <input type="text" value={speciality} onChange={(e) => setSpeciality(e.target.value)} placeholder="Masukkan keahlian" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Pendidikan Terakhir</label>
                    <div className="relative">
                      <select value={lastEducation} onChange={(e) => setLastEducation(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]">
                        <option value="">Pilih salah satu</option>
                        <option value="diploma">D3</option>
                        <option value="bachelor">S1</option>
                        <option value="magister">S2</option>
                        <option value="doctor">S3</option>
                        <option value="professor">Profesor</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama Instansi</label>
                    <input type="text" value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="Masukkan nama instansi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Masukkan nomor telepon" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Depan</label>
                    <input type="text" value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="Masukkan gelar depan" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Belakang</label>
                    <input type="text" value={suffix} onChange={(e) => setSuffix(e.target.value)} placeholder="Masukkan gelar belakang" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
              </>
            )}

            {/* ======================================= */}
            {/* FORM KHUSUS PESERTA                     */}
            {/* ======================================= */}
            {role === "peserta" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Tempat Lahir</label>
                    <input type="text" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} placeholder="Masukkan tempat lahir" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Tanggal Lahir</label>
                    <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Jenjang Pendidikan</label>
                    <div className="relative">
                      <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]">
                        <option value="">Pilih salah satu</option>
                        <option value="elementary_school">SD/MI</option>
                        <option value="middle_school">SMP/MTs</option>
                        <option value="high_school">SMA/SMK</option>
                        <option value="college">Perguruan Tinggi</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama Sekolah</label>
                    <input type="text" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="Masukkan nama sekolah" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Masukkan nomor telepon" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Provinsi (Sekolah)</label>
                    <input type="text" value={province} onChange={(e) => setProvince(e.target.value)} placeholder="Provinsi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Kota/Kabupaten (Sekolah)</label>
                    <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Kota/Kabupaten" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Kecamatan (Sekolah)</label>
                  <input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="Kecamatan" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Alamat (Sekolah)</label>
                  <textarea rows={2} value={schoolAddress} onChange={(e) => setSchoolAddress(e.target.value)} placeholder="Masukkan alamat lengkap sekolah" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
              </>
            )}

            {/* --- GLOBAL: PASSWORD & KONFIRMASI PASSWORD --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]"
                    required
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
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Konfirmasi password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]"
                    required
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* TOMBOL DAFTAR */}
            <div className="mt-10 pt-4">
              <button 
                type="submit" 
                className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-2.5 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100"
              >
                Daftar
              </button>

              <p className="text-center text-[14px] text-gray-500 mt-4">
                Sudah punya akun?{" "}
                <Link href="/login" className="text-blue-600 font-semibold cursor-pointer">
                  Masuk
                </Link>
              </p>
            </div>

          </form>
        </div>
      </div>
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
      />
    </div>
  );
}