'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from 'next/navigation';
import { User, Users, GraduationCap, Eye, EyeOff, ChevronDown, Search } from "lucide-react";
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
  const [country, setCountry] = useState("indonesia");
  const [address, setAddress] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [province, setProvince] = useState("");
  const [regency, setRegency] = useState("");
  const [district, setDistrict] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");

  // STATE KHUSUS DROPDOWN WILAYAH
  const [provId, setProvId] = useState("");
  const [regId, setRegId] = useState("");
  const [apiProvinces, setApiProvinces] = useState<{id: string, name: string}[]>([]);
  const [eduRegencies, setEduRegencies] = useState<{id: string, name: string}[]>([]);
  const [eduDistricts, setEduDistricts] = useState<{id: string, name: string}[]>([]);
  const [apiSchools, setApiSchools] = useState<{id: string, name: string}[]>([]);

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

  // Fungsi Reset Form
  const resetForm = () => {
    setUsername("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");

    setOrgName("");
    setOrgDesc("");
    setPicName("");
    setPicPhone("");
    setWebsite("");
    setOrgAddress("");

    setBio("");
    setSpeciality("");
    setLastEducation("");
    setInstitution("");
    setPrefix("");
    setSuffix("");

    setAddress("");
    setBirthDate("");
    setEducationLevel("");
    setSchoolName("");
    setProvince("");
    setRegency("");
    setDistrict("");
    setSchoolAddress("");
  };

  // FETCH API WILAYAH (EMSIFA)
  useEffect(() => {
    fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => res.json())
      .then((data) => setApiProvinces(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!provId) { setEduRegencies([]); return; }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provId}.json`)
      .then((res) => res.json())
      .then((data) => setEduRegencies(data));
  }, [provId]);

  useEffect(() => {
    if (!regId) { setEduDistricts([]); return; }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${regId}.json`)
      .then((res) => res.json())
      .then((data) => setEduDistricts(data));
  }, [regId]);

  // LOGIC REGISTER SUPABASE
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    /* VALIDASI GLOBAL */
    if (!username.trim()) return showError("Nama Lengkap tidak boleh kosong atau hanya berisi spasi!");
    if (username.startsWith(" ")) return showError("Nama Lengkap tidak boleh diawali dengan spasi!");
    if (!role) return showError("Pilih role terlebih dahulu!");
    if (!email || !password) return showError("Email dan Password wajib diisi!");
    if (password !== confirmPassword) return showError("Password tidak sama!");

    /* VALIDASI KHUSUS ROLE */
    if (role === "penyelenggara") {
      if (!orgName || !picName || !picPhone) {
        return showError("Nama Organisasi, PIC, dan No PIC wajib diisi!");
      }
    } 
    else if (role === "juri") {
      if (!institution || !lastEducation) {
        return showError("Institusi dan Pendidikan Terakhir wajib diisi!");
      }
    } 
    else if (role === "peserta") {
      if (!birthDate || !country || !educationLevel || !province || !regency || !district || !schoolName) {
        return showError("Mohon lengkapi semua data yang wajib diisi!");
      }
    }

    /* PROSES PEMBUATAN AKUN */
    try {
      // Buat User di Auth Supabase
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: role,
            username: username.trim(),
            phone: phone,
          }
        }
      });

      if (authError) throw authError;
      if (!data.user) throw new Error("User gagal dibuat");

      // Auto Login
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) throw loginError;

      // Ambil user dari session
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User session tidak ditemukan");

      /* INSERT DATA KE TABEL SESUAI ROLE VIA RPC */
      if (role === "penyelenggara") {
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
        const { error: rpcError } = await supabase.rpc('register_judge', {
          j_bio: bio,
          j_speciality: speciality,
          j_institution: institution,
          j_last_education: lastEducation || null,
          j_prefix: prefix,
          j_suffix: suffix
        });
        if (rpcError) throw new Error(`Gagal menyimpan data juri: ${rpcError.message}`);
      }
      
      else if (role === "peserta") {
        const { error: rpcError } = await supabase.rpc('register_participant', {
          p_per_addr: address,
          p_birth_date: birthDate || null,
          p_country: country || null,
          p_edu_level: educationLevel || null,
          p_school: schoolName,
          p_prov: province,
          p_reg: regency,
          p_dist: district,
          p_addr: schoolAddress
        });
        if (rpcError) throw new Error(`Gagal menyimpan data peserta: ${rpcError.message}`);
      }

      showToast("Register berhasil!", "success");
      router.push('/' + role + '/beranda');
      
    } catch (error: any) {
      console.error("Error Registrasi:", error);
      showError(error.message || "Terjadi kesalahan sistem");
    }
  };

  // DEFINISI TINGKAT PENDIDIKAN DINAMIS
  const educationLevels = country === "indonesia" 
    ? [
        { id: "elementary_school", name: "SD/MI" },
        { id: "middle_school", name: "SMP/MTs" },
        { id: "high_school", name: "SMA/SMK/MA" },
        { id: "college", name: "Perguruan Tinggi" }
      ]
    : [
        { id: "elementary_school", name: "Elementary School" },
        { id: "middle_school", name: "Middle School" },
        { id: "high_school", name: "High School" },
        { id: "college", name: "College / University" }
      ];

  return (
    <div className="flex min-h-screen items-stretch w-full bg-white">
      {/* SISI KIRI - Gambar Full */}
      <div className="hidden lg:block lg:w-1/2 relative">
          <Image
            src="/images/alea_ecta_est.png" 
            alt="Background"
            fill
            className="object-cover"
          />
      </div>

      {/* SISI KANAN - Form Scrollable */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-2xl mx-auto py-10">
          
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
                onClick={() => {
                  setRole(item.id);
                  resetForm();
                }}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl border transition-all
                ${
                  role === item.id
                    ? "bg-primary text-white border-primary"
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
                <label className="text-[13px] font-medium text-gray-600">Nama Lengkap <span style={{ color: 'red' }} className="text-[15px] align-middle">*</span></label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary"
                  required
                />
              </div>
            {/* ======================================= */}
            {/* FORM KHUSUS PENYELENGGARA               */}
            {/* ======================================= */}
            {role === "penyelenggara" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Nama Organisasi<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                  <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Masukkan nama organisasi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Deskripsi Organisasi</label>
                  <textarea rows={3} value={orgDesc} onChange={(e) => setOrgDesc(e.target.value)} placeholder="Masukkan deskripsi organisasi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nama PIC<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="text" value={picName} onChange={(e) => setPicName(e.target.value)} placeholder="Masukkan nama pic" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon PIC<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="tel" value={picPhone} onChange={(e) => setPicPhone(e.target.value)} placeholder="Masukkan nomor telepon pic" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Website</label>
                    <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Masukkan nama website" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Alamat (Organisasi)</label>
                  <textarea rows={3} value={orgAddress} onChange={(e) => setOrgAddress(e.target.value)} placeholder="Masukkan alamat lengkap" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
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
                  <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Masukkan bio" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-gray-600">Keahlian</label>
                  <input type="text" value={speciality} onChange={(e) => setSpeciality(e.target.value)} placeholder="Masukkan keahlian" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Pendidikan Terakhir<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <div className="relative">
                      <select value={lastEducation} onChange={(e) => setLastEducation(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary">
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
                    <label className="text-[13px] font-medium text-gray-600">Nama Instansi<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="text" value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="Masukkan nama instansi" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Masukkan nomor telepon" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Depan</label>
                    <input type="text" value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="Masukkan gelar depan" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Gelar Belakang</label>
                    <input type="text" value={suffix} onChange={(e) => setSuffix(e.target.value)} placeholder="Masukkan gelar belakang" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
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
                    <label className="text-[13px] font-medium text-gray-600">Tanggal Lahir<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Negara Asal<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <div className="relative">
                        <select value={country} onChange={(e) => {
                          setCountry(e.target.value);
                          setEducationLevel(""); // Reset pendidikan saat ganti negara
                        }} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary">
                          <option value="indonesia">Indonesia</option>
                          <option value="overseas">Luar Negeri</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Email<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Nomor Telepon</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Masukkan nomor telepon" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                  </div>
                </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-gray-600">Alamat Lengkap (Domisili)</label>
                    <textarea rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Masukkan alamat domisili" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
                  </div>

                  {country === "indonesia" ? (
                    <>
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-medium text-gray-600">Tingkat Pendidikan<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                      <div className="relative">
                        <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)} disabled={!country} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary disabled:bg-gray-100 disabled:text-gray-400">
                          <option value="">{country ? "Pilih jenjang pendidikan..." : "Pilih negara asal dulu"}</option>
                          {educationLevels.map((lvl) => (
                            <option key={lvl.id} value={lvl.id}>{lvl.name}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5 z-40">
                          <SearchableSelect
                            label={
                              <>
                                Provinsi (Sekolah)
                                <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span>
                              </>
                            }
                            placeholder="Cari Provinsi..."
                            options={apiProvinces}
                            value={province}
                            onChange={(id, name) => { setProvId(id); setProvince(name); setRegId(""); setRegency(""); setSchoolName(""); }}
                          />
                        </div>
                        <div className="space-y-1.5 z-30">
                          <SearchableSelect
                            label={
                              <>
                                Kabupaten/Kota (Sekolah)
                                <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span>
                              </>
                            }
                            placeholder="Cari Kabupaten/Kota..."
                            options={eduRegencies}
                            value={regency}
                            disabled={!province}
                            onChange={(id, name) => { setRegId(id); setRegency(name); setSchoolName(""); }}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5 z-20">
                          <SearchableSelect
                            label={
                              <>
                                Kecamatan (Sekolah)
                                <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span>
                              </>
                            }
                            placeholder="Cari Kecamatan..."
                            options={eduDistricts}
                            value={district}
                            disabled={!regency}
                            onChange={(id, name) => { setDistrict(name); setSchoolName(""); }}
                          />
                        </div>
                        <div className="space-y-1.5 z-10">
                          <SearchableSelect
                            label={
                              <>
                                Nama Sekolah
                                <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span>
                              </>
                            }
                            placeholder="Cari atau ketik nama sekolah/universitas..."
                            options={apiSchools}
                            value={schoolName}
                            allowManual={true}
                            disabled={!regency}
                            onChange={(id, name) => setSchoolName(name)}
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-600">Alamat Lengkap Sekolah</label>
                        <textarea rows={3} value={schoolAddress} onChange={(e) => setSchoolAddress(e.target.value)} placeholder="Masukkan alamat sekolah" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
                      </div>
                    </>
                  ) : country === "overseas" ? (
                    <>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-600">Education Level<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                        <div className="relative">
                          <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)} disabled={!country} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none appearance-none bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary disabled:bg-gray-100 disabled:text-gray-400">
                            <option value="">{country ? "Select education level..." : "Select country first"}</option>
                            {educationLevels.map((lvl) => (
                              <option key={lvl.id} value={lvl.id}>{lvl.name}</option>
                            ))}
                          </select>
                          <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-gray-600">State/Province<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                          <input type="text" value={province} onChange={(e) => setProvince(e.target.value)} placeholder="State or Province" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-gray-600">City/Region<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                          <input type="text" value={regency} onChange={(e) => setRegency(e.target.value)} placeholder="City or Region" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-gray-600">District/Sub-district<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                          <input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="District" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[13px] font-medium text-gray-600">School Name<span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                            <input type="text" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="School Name" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-600">School Address</label>
                        <textarea rows={3} value={schoolAddress} onChange={(e) => setSchoolAddress(e.target.value)} placeholder="School Address" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary resize-none max-h-32 overflow-y-auto" />
                      </div>
                    </>
                  ) : null}

                  
                </>
              )}
            {/* --- GLOBAL: PASSWORD & KONFIRMASI PASSWORD --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Password <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-gray-600">Konfirmasi Password <span style={{ color: 'red' }} className="text-[15px] align-middle"> *</span></label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Konfirmasi password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary"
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
                className="w-full bg-primary hover:bg-[#1557B0] text-white py-2.5 rounded-lg font-bold text-[16px] transition-all shadow-lg shadow-blue-100"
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
/* ========================================
   CUSTOM SEARCHABLE SELECT
======================================== */
function SearchableSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Pilih...",
  allowManual = false,
  disabled = false,
}: {
  label: React.ReactNode;
  value: string;
  onChange: (id: string, name: string) => void;
  options: { id: string; name: string }[];
  placeholder?: string;
  allowManual?: boolean;
  disabled?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) setSearchTerm(value);
  }, [value, isOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter((opt) =>
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const showManualOption = allowManual && searchTerm.length > 0 && !options.some(o => o.name.toLowerCase() === searchTerm.toLowerCase());

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="text-[13px] font-medium text-gray-600 block mb-1.5">{label}</label>
      
      <div 
        className={`relative flex items-center w-full border border-gray-300 rounded-lg px-4 py-2 text-[13px] overflow-hidden ${disabled ? "bg-gray-100 cursor-not-allowed text-gray-400" : "bg-white focus-within:ring-2 focus-within:ring-primary/10 focus-within:border-primary"}`}
      >
        <Search size={16} className="text-gray-400 mr-2 min-w-[16px]" />
        <input
          type="text"
          disabled={disabled}
          value={isOpen ? searchTerm : value}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => {
            setSearchTerm("");
            setIsOpen(true);
          }}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none disabled:bg-gray-100 placeholder:text-gray-400"
        />
        <ChevronDown size={16} className="text-gray-400 ml-2" />
      </div>

      {isOpen && !disabled && (
        <ul className="absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg text-[13px]">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => (
              <li
                key={opt.id}
                className="cursor-pointer px-4 py-2.5 hover:bg-blue-50 hover:text-primary transition-colors border-b border-gray-50 last:border-b-0"
                onMouseDown={() => {
                  onChange(opt.id, opt.name);
                  setIsOpen(false);
                }}
              >
                {opt.name}
              </li>
            ))
          ) : (
            !showManualOption && <li className="px-4 py-2.5 text-gray-500 italic">Data tidak ditemukan</li>
          )}

          {showManualOption && (
            <li
              className="cursor-pointer px-4 py-2.5 bg-gray-50 text-primary hover:bg-blue-100 font-medium transition-colors"
              onMouseDown={() => {
                onChange(searchTerm, searchTerm);
                setIsOpen(false);
              }}
            >
              Isi manual: "{searchTerm}"
            </li>
          )}
        </ul>
      )}
    </div>
  );
}