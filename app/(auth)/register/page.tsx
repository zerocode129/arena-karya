'use client'

import { useState } from "react";
import Image from "next/image";
import { User, Users, GraduationCap, Eye, EyeOff, ChevronDown } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  // STATE GLOBAL & AUTH
  const [role, setRole] = useState("peserta"); // Default role
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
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
  const [phone, setPhone] = useState(""); // Dipakai juri & peserta
  const [frontTitle, setFrontTitle] = useState("");
  const [backTitle, setBackTitle] = useState("");

  // STATE KHUSUS PESERTA
  const [birthPlace, setBirthPlace] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");

  // LOGIC REGISTER SUPABASE
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!role) return alert("Pilih role terlebih dahulu!");
    if (!email || !password) return alert("Email dan Password wajib diisi!");
    if (password !== confirmPassword) return alert("Password dan Konfirmasi Password tidak sama!");

    try {
      // 1. Buat User di Auth Supabase
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: role,
            full_name: fullName,
          }
        }
      });

      if (authError) throw authError;
      if (!data.user) throw new Error("User gagal dibuat. Cek konfigurasi Supabase.");

      const user = data.user;

      // 2. Insert ke tabel berdasarkan Role
      if (role === "penyelenggara") {
        const { error: dbError } = await supabase.from("organizers").insert({
          user_id: user.id,
          full_name: fullName,
          organization_name: orgName,
          organization_description: orgDesc,
          pic_name: picName,
          pic_phone: picPhone,
          website: website,
          address: orgAddress,
        });
        if (dbError) throw dbError;
      } 
      
      else if (role === "juri") {
        const { error: dbError } = await supabase.from("judges").insert({
          user_id: user.id,
          full_name: fullName,
          bio: bio,
          speciality: speciality,
          last_education: lastEducation,
          institution: institution,
          phone: phone,
          front_title: frontTitle,
          back_title: backTitle,
        });
        if (dbError) throw dbError;
      } 
      
      else if (role === "peserta") {
        const { error: dbError } = await supabase.from("participants").insert({
          user_id: user.id,
          full_name: fullName,
          birth_place: birthPlace,
          birth_date: birthDate,
          education_level: educationLevel,
          school_name: schoolName,
          phone: phone,
          province: province,
          city: city,
          district: district,
          address: schoolAddress,
        });
        if (dbError) throw dbError;
      }

      alert("Register berhasil! Silakan cek database/email Anda.");
      
    } catch (error) {
      console.error("Error Registrasi:", error);
      alert(`Gagal mendaftar: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* SISI KIRI - Gambar */}
      <div className="hidden lg:flex w-[45%] p-5"> 
        <div className="relative w-full h-full">
          <Image
            src="/bg-login.png" 
            alt="Background"
            fill
            className="object-cover rounded-[24px]"
            priority
          />
        </div>
      </div>

      {/* SISI KANAN - Form */}
      <div className="w-full lg:w-[55%] flex flex-col px-8 lg:px-20 py-12 justify-center max-h-screen overflow-y-auto">
        <div className="w-full max-w-xl mx-auto">
          
          {/* LOGO */}
          <div className="mb-6 mt-10 lg:mt-0">
            <Image
              src="/logo.png"
              alt="Logo Arena Karya"
              width={240}
              height={150}
              className="object-contain"
            />
          </div>

          {/* TITLE */}
          <div className="mb-8 text-left">
            <h1 className="text-[30px] font-bold text-[#2A2A2A] leading-tight">
              Selamat Datang
            </h1>
            <p className="text-[14px] text-gray-500">
              Daftar dan mulai perjalanan Anda
            </p>
          </div>

          {/* ROLE SELECTOR */}
          <div className="flex gap-4 mb-10 w-full">
            {[
              { id: "penyelenggara", label: "Penyelenggara", icon: <User size={18} /> },
              { id: "juri", label: "Juri", icon: <Users size={18} /> },
              { id: "peserta", label: "Peserta", icon: <GraduationCap size={18} /> },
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
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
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
                  <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Deskripsi Organisasi</label>
                  <textarea rows={2} value={orgDesc} onChange={(e) => setOrgDesc(e.target.value)} placeholder="Masukkan deskripsi organisasi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama PIC</label>
                    <input type="text" value={picName} onChange={(e) => setPicName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon PIC</label>
                    <input type="tel" value={picPhone} onChange={(e) => setPicPhone(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Website</label>
                    <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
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
                  <input type="text" value={speciality} onChange={(e) => setSpeciality(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Pendidikan Terakhir</label>
                    <div className="relative">
                      <select value={lastEducation} onChange={(e) => setLastEducation(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]">
                        <option value="">Pilih salah satu</option>
                        <option value="S1">S1</option>
                        <option value="S2">S2</option>
                        <option value="S3">S3</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama Instansi</label>
                    <input type="text" value={institution} onChange={(e) => setInstitution(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Depan</label>
                    <input type="text" value={frontTitle} onChange={(e) => setFrontTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Belakang</label>
                    <input type="text" value={backTitle} onChange={(e) => setBackTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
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
                    <input type="text" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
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
                        <option value="SMA">SMA/SMK</option>
                        <option value="S1">S1/Diploma</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama Sekolah</label>
                    <input type="text" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="Ketik nama sekolah" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Provinsi (Sekolah)</label>
                    <input type="text" value={province} onChange={(e) => setProvince(e.target.value)} placeholder="Provinsi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Kota/Kabupaten</label>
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
                className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-2 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100"
              >
                Daftar
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}