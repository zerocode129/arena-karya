"use client";

import React, {
  useEffect,
  useState,
  useRef
} from "react";
import { 
  Camera, 
  ChevronDown, 
  Info, 
  Save, 
  School, 
  Search, 
  User, 
  UserRound, 
  X,
  Loader2,
  Pencil,
  XCircle
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";
import BannerHeader from '@/components/ui/DashboardBannerHeader';

// Interface untuk Emsifa API
interface Region {
  id: string;
  name: string;
}

// Interface untuk API Sekolah
interface School {
  id: string;
  sekolah: string; 
}

export default function ParticipantProfilePage() {

  /* ========================================
     POPUP & TOAST
  ======================================== */
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {}
  });

  /* ========================================
     STATE MODE
  ======================================== */
  const [isEditing, setIsEditing] = useState(false);

  /* ========================================
     PROFILE (INFORMASI PRIBADI)
  ======================================== */
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profileImage, setProfileImage] = useState("/images/default-avatar.png");
  const [uploading, setUploading] = useState(false);
  const [currentImageName, setCurrentImageName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [birthDate, setBirthDate] = useState("");
  const [country, setCountry] = useState("indonesia");
  const [personalAddress, setPersonalAddress] = useState("");
  
  /* ========================================
     EDUCATION (DETAIL PENDIDIKAN)
  ======================================== */
  const [jenjang, setJenjang] = useState("high_school");
  
  // Wilayah Pendidikan
  const [eduProvId, setEduProvId] = useState("");
  const [eduProvName, setEduProvName] = useState("");
  const [eduRegId, setEduRegId] = useState("");
  const [eduRegName, setEduRegName] = useState("");
  const [eduDisId, setEduDisId] = useState("");
  const [eduDisName, setEduDisName] = useState("");
  
  const [instansi, setInstansi] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");
  const [supervisorName, setSupervisorName] = useState("");
  const [supervisorPhone, setSupervisorPhone] = useState("");

  const [eduRegencies, setEduRegencies] = useState<Region[]>([]);
  const [eduDistricts, setEduDistricts] = useState<Region[]>([]);
  const [apiSchools, setApiSchools] = useState<Region[]>([]);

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
      
  const countries = [{ id: "indonesia", name: "Indonesia" }, { id: "overseas", name: "Luar Negeri" }];
  
  /* ========================================
     STATE API WILAYAH (GLOBAL)
  ======================================== */
  const [apiProvinces, setApiProvinces] = useState<Region[]>([]);
  
  /* ========================================
     FETCH DATA WILAYAH
  ======================================== */
  useEffect(() => {
    fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => res.json())
      .then((data) => setApiProvinces(data))
      .catch((err) => console.error("Gagal load provinsi:", err));
  }, []);

  useEffect(() => {
    if (!eduProvId) {
      setEduRegencies([]);
      return;
    }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${eduProvId}.json`)
      .then((res) => res.json())
      .then((data) => setEduRegencies(data));
  }, [eduProvId]);

  useEffect(() => {
    if (!eduRegId) {
      setEduDistricts([]);
      return;
    }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${eduRegId}.json`)
      .then((res) => res.json())
      .then((data) => setEduDistricts(data));
  }, [eduRegId]);

  useEffect(() => {
    if (!eduRegId) {
      setApiSchools([]);
      return;
    }
    setApiSchools([]); 
  }, [eduRegId, jenjang]);

  useEffect(() => {
    if (apiProvinces.length > 0 && eduProvName && !eduProvId) {
      const prov = apiProvinces.find((p) => p.name === eduProvName);
      if (prov) setEduProvId(prov.id);
    }
  }, [apiProvinces, eduProvName, eduProvId]);

  useEffect(() => {
    if (eduRegencies.length > 0 && eduRegName && !eduRegId) {
      const reg = eduRegencies.find((r) => r.name === eduRegName);
      if (reg) setEduRegId(reg.id);
    }
  }, [eduRegencies, eduRegName, eduRegId]);

  useEffect(() => {
    if (eduDistricts.length > 0 && eduDisName && !eduDisId) {
      const dis = eduDistricts.find((d) => d.name === eduDisName);
      if (dis) setEduDisId(dis.id);
    }
  }, [eduDistricts, eduDisName, eduDisId]);
  
  /* ========================================
     FETCH PROFILE
  ======================================== */
  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      /* PROFILE */
      const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (profile) {
        setFullName(profile.username || "");
        setEmail(user.email || "");
        setPhone(profile.phone || "");
        if (profile.profile_image) {
          setCurrentImageName(profile.profile_image);
          const { data } = supabase.storage.from("profiles").getPublicUrl(`participants/${profile.profile_image}`);
          setProfileImage(data.publicUrl);
        } else {
          setProfileImage("/images/default-avatar.png");
        }
      }

      /* PARTICIPANT */
      const { data: participant } = await supabase.from("participants").select("*").eq("profile_id", user.id).single();
      if (participant) {
        setBirthDate(participant.birth_date || "");
        setCountry(participant.country || "indonesia");
        setPersonalAddress(participant.address || "");

        /* EDUCATION */
        const { data: education } = await supabase.from("participant_education").select("*").eq("participant_id", participant.participant_id).single();
        if (education) {
          setJenjang(education.education_level || "high_school");
          setEduProvName(education.province || "");
          setEduRegName(education.regency || "");
          setEduDisName(education.district || "");
          setInstansi(education.institution_name || "");
          setSchoolAddress(education.school_address || "");
          setSupervisorName(education.supervisor_name || "");
          setSupervisorPhone(education.supervisor_phone || "");
        }
      }
    } catch (error: any) {
      console.error("Fetch profile error:", error);
      showToast(error?.message || "Terjadi kesalahan!", "error");
    }
  }

  function showToast(message: string, type: "success" | "error") {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3000);
  }
  
  /* ========================================
     SAVE & DISCARD
  ======================================== */
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast("Ukuran foto maksimal 3MB", "error");
      return;
    }
    setSelectedFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleValidateAndConfirm = () => {
    if (!fullName.trim()) return showToast("Nama Lengkap tidak boleh kosong!", "error");
    if (!birthDate.trim()) return showToast("Tanggal Lahir tidak boleh kosong!", "error");
    if (!jenjang.trim()) return showToast("Tingkat Pendidikan tidak boleh kosong!", "error");
    if (!country.trim()) return showToast("Negara Asal tidak boleh kosong!", "error");
    if (!eduProvName.trim()) return showToast("Provinsi Instansi tidak boleh kosong!", "error");
    if (!eduRegName.trim()) return showToast("Kabupaten/Kota Instansi tidak boleh kosong!", "error");
    if (!eduDisName.trim()) return showToast("Kecamatan Instansi tidak boleh kosong!", "error");
    if (!instansi.trim()) return showToast("Nama Sekolah tidak boleh kosong!", "error");
    setConfirmDialog({
      isOpen: true,
      title: "Simpan Perubahan Profil?",
      message: "Apakah anda yakin ingin mengubah Profile anda?",
      onConfirm: handleConfirm
    });
  };

  const handleConfirm = async () => {
    try {
      setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
      setUploading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      let finalProfileImage = currentImageName;
      if (selectedFile) {
        const fileExt = selectedFile.name.split(".").pop();
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from("profiles").upload(`participants/${fileName}`, selectedFile);
        if (uploadError) throw uploadError;
        
        finalProfileImage = fileName;
        if (currentImageName) await supabase.storage.from("profiles").remove([`participants/${currentImageName}`]);
        
        setCurrentImageName(fileName);
        const { data } = supabase.storage.from("profiles").getPublicUrl(`participants/${fileName}`);
        setProfileImage(data.publicUrl);
      }

      await supabase.from("profiles").update({
        username: fullName,
        phone: phone,
        profile_image: finalProfileImage,
      }).eq("id", user.id);

      const { data: participant } = await supabase.from("participants").select("*").eq("profile_id", user.id).single();
      if (participant) {
        await supabase.from("participants").update({ 
          address: personalAddress, 
          birth_date: birthDate,
          country: country,
        }).eq("participant_id", participant.participant_id);

        await supabase.from("participant_education").update({
          education_level: jenjang,
          province: eduProvName,
          regency: eduRegName,
          district: eduDisName,
          institution_name: instansi,
          school_address: schoolAddress,
          supervisor_name: supervisorName,
          supervisor_phone: supervisorPhone,
        }).eq("participant_id", participant.participant_id);
      }

      setPreviewImage(null);
      setSelectedFile(null);
      setIsEditing(false); // Selesai edit, kembali ke View Mode
      showToast("Profil berhasil diupdate!", "success");
      
      fetchProfile();
    } catch (error: any) {
      showToast(error.message || "Terjadi kesalahan!", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDiscardChanges = () => {
    setPreviewImage(null);
    setSelectedFile(null);
    setIsEditing(false);
    fetchProfile(); // Reset data
  };

  // Helper untuk View Mode
  const countryName = countries.find(r => r.id === country)?.name || country;
  const educationLevelName = educationLevels.find(lvl => lvl.id === jenjang)?.name || jenjang;

  return (
    <div className="min-h-screen bg-white">
      {/* --- BANNER HEADER --- */}
      <BannerHeader 
        icon={<User className="h-6 w-6 text-white" />}
        title={isEditing ? "Edit Profile" : "Profile"}
        subtitle={isEditing ? "Edit Profile dan Data Diri anda" : "Kelola Profile dan Data diri anda"}
        showSearchFilter={false}
      />

      {/* CARD */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 md:pb-6 flex flex-col gap-4">
        
        {/* AVATAR & USER INFO SECTION */}
        {isEditing ? (
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="relative group">
              <label className="relative block w-[100px] h-[100px] rounded-full overflow-hidden border border-gray-200 shadow-sm cursor-pointer">
                <img 
                  src={previewImage || profileImage || "/images/default-avatar.png"} 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Camera className="text-white h-6 w-6" />
                </div>
                <input type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={handleFileSelect} />
              </label>
              
              {previewImage && (
                <button
                  type="button"
                  onClick={() => { setPreviewImage(null); setSelectedFile(null); }}
                  className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-red-500 text-white hover:bg-red-600 shadow-md transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left flex flex-col justify-center">
              <label className="bg-[#1A73E8] hover:bg-[#1557B0] text-white px-4 py-2 rounded-lg text-[13px] font-semibold flex items-center gap-2 cursor-pointer shadow-sm w-fit mx-auto sm:mx-0">
                <Camera className="w-4 h-4 text-white" />
                <span>Unggah Foto Profile Baru</span>
                <input type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={handleFileSelect} />
              </label>
              <p className="text-xs text-gray-500 mt-2.5 font-sans">
                Disarankan foto Berukuran <span className="font-bold text-gray-700">800 x 800</span> dengan format <span className="font-bold text-gray-700">.PNG, .JPEG, .JPG</span> - maks. <span className="font-bold text-gray-700">3 MB</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="relative">
              <div className="relative block w-[100px] h-[100px] rounded-full overflow-hidden border border-gray-200 shadow-sm">
                <img 
                  src={profileImage || "/images/default-avatar.png"} 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-slate-800 font-sans leading-tight">
                {fullName || "-"}
              </h2>
              <p className="text-[14px] text-gray-500 mt-1 font-sans">
                {email || "-"}
              </p>
            </div>
          </div>
        )}
        
        <div className="h-[1px] w-full bg-[#E2E8F0] my-4" />

        {/* INFORMASI PRIBADI */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-1.5">
              <Info size={20} className="text-gray-600"/>
              <h3 className="font-bold text-slate-800 text-[16px] font-sans">
                Informasi Pribadi
              </h3>
            </div>
            <p className="text-[13px] text-gray-500 font-medium font-sans">
              Data Diri diisi untuk Kepentingan Administrasi dan Perlombaan
            </p>
          </div>

          <div className="rounded-md border border-gray-300 p-6 bg-white">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Nama Lengkap" value={fullName} onChange={setFullName} placeholder="Masukkan nama lengkap" />
                <div className="flex flex-col">
                  <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">Email</label>
                  <input
                    type="text"
                    value={email}
                    disabled
                    className="w-full h-11 border border-gray-200 rounded-lg px-4 text-[13px] outline-none bg-gray-100 text-gray-400 cursor-not-allowed font-sans"
                  />
                  <p className="text-[11px] text-gray-400 mt-1">Email tidak bisa dirubah</p>
                </div>
                <Field label="Nomor Telepon" value={phone} onChange={setPhone} placeholder="Masukkan nomor telepon" />
                <DateField label="Tanggal Lahir" value={birthDate} onChange={setBirthDate} />
                <SearchableSelect
                  label="Negara Asal"
                  placeholder="Pilih Negara Asal..."
                  options={countries}
                  value={countryName}
                  onChange={(id) => setCountry(id)}
                />
                <div className="md:col-span-2">
                  <Field label="Alamat Lengkap" value={personalAddress} onChange={setPersonalAddress} as="textarea" placeholder="Masukkan alamat domisili" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ViewField label="Nomor Telepon" value={phone} />
                <ViewField label="Tanggal Lahir" value={birthDate} />
                <ViewField label="Negara Asal" value={countryName} colSpan />
                <ViewField label="Alamat Lengkap" value={personalAddress} colSpan />
              </div>
            )}
          </div>
        </section>

        {/* DETAIL PENDIDIKAN */}
        <section className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-1.5">
              <School size={20} className="text-gray-600"/>
              <h3 className="font-bold text-slate-800 text-[16px] font-sans">
                Detail Pendidikan
              </h3>
            </div>
            <p className="text-[13px] text-gray-500 font-medium font-sans">
              Data Pendidikan bisa diisi dengan pendidikan Anda
            </p>
          </div>

          <div className="rounded-md border border-gray-300 p-6 bg-white">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {country === "indonesia" ? (
                  <>
                    <SearchableSelect
                      label="Tingkat Pendidikan"
                      placeholder="Pilih Jenjang pendidikan..."
                      options={educationLevels}
                      value={educationLevelName}
                      onChange={(id) => setJenjang(id)}
                    />
                    <SearchableSelect
                      label="Provinsi"
                      placeholder="Cari Provinsi..."
                      options={apiProvinces}
                      value={eduProvName}
                      onChange={(id, name) => {
                        setEduProvId(id);
                        setEduProvName(name);
                        setEduRegId("");
                        setEduRegName("");
                        setInstansi("");
                      }}
                    />
                    <SearchableSelect
                      label="Kabupaten/Kota"
                      placeholder="Cari Kabupaten/Kota..."
                      options={eduRegencies}
                      value={eduRegName}
                      disabled={!eduProvName}
                      onChange={(id, name) => {
                        setEduRegId(id);
                        setEduRegName(name);
                        setInstansi("");
                      }}
                    />
                    <SearchableSelect
                      label="Kecamatan"
                      placeholder="Cari Kecamatan..."
                      options={eduDistricts}
                      value={eduDisName}
                      disabled={!eduRegName}
                      onChange={(id, name) => {
                        setEduDisId(id);
                        setEduDisName(name);
                        setInstansi("");
                      }}
                    />
                    <SearchableSelect
                      label="Nama Sekolah"
                      placeholder="Cari atau ketik nama sekolah/universitas..."
                      options={apiSchools}
                      value={instansi}
                      allowManual={true}
                      disabled={!eduRegName}
                      onChange={(id, name) => setInstansi(name)}
                    />
                    <div className="md:col-span-2">
                      <Field label="Alamat Lengkap Sekolah" value={schoolAddress} onChange={setSchoolAddress} as="textarea" placeholder="Masukkan alamat sekolah" />
                    </div>
                  </>
                ) : (
                  <>
                    <SearchableSelect
                      label="Education Level"
                      placeholder="Select education level..."
                      options={educationLevels}
                      value={educationLevelName}
                      onChange={(id) => setJenjang(id)}
                    />
                    <Field label="State/Province" value={eduProvName} onChange={setEduProvName} />
                    <Field label="City/Region" value={eduRegName} onChange={setEduRegName} />
                    <Field label="District/Sub-district" value={eduDisName} onChange={setEduDisName} />
                    <div className="md:col-span-2">
                      <Field label="School Name" value={instansi} onChange={setInstansi} />
                    </div>
                    <div className="md:col-span-2">
                      <Field label="School Address" value={schoolAddress} onChange={setSchoolAddress} as="textarea" placeholder="School Address" />
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ViewField label="Tingkat Pendidikan" value={educationLevelName} />
                <ViewField label={country === "indonesia" ? "Provinsi" : "State/Province"} value={eduProvName} />
                <ViewField label={country === "indonesia" ? "Kabupaten/Kota" : "City/Region"} value={eduRegName} />
                <ViewField label={country === "indonesia" ? "Kecamatan" : "District/Sub-district"} value={eduDisName} />
                <ViewField label={country === "indonesia" ? "Nama Sekolah" : "School Name"} value={instansi} colSpan />
                <ViewField label={country === "indonesia" ? "Alamat Sekolah" : "School Address"} value={schoolAddress} colSpan />
              </div>
            )}
          </div>
        </section>

        {/* INFORMASI PENANGGUNG JAWAB */}
        <section className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-1.5">
              <UserRound size={20} className="text-gray-600"/>
              <h3 className="font-bold text-slate-800 text-[16px] font-sans">
                Informasi Penanggung Jawab (Opsional)
              </h3>
            </div>
            <p className="text-[13px] text-gray-500 font-medium font-sans">
              Bisa diisi dengan nama Guru Pembimbing atau Orang Tua
            </p>
          </div>
          
          <div className="rounded-md border border-gray-300 p-6 bg-white">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Nama Penanggung Jawab" value={supervisorName} onChange={setSupervisorName} placeholder="Masukkan nama" />
                <Field label="Nomor Telepon Penanggung Jawab" value={supervisorPhone} onChange={setSupervisorPhone} placeholder="Masukkan nomor telepon" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ViewField label="Nama Penanggung Jawab" value={supervisorName} />
                <ViewField label="Nomor Telepon Penanggung Jawab" value={supervisorPhone} />
              </div>
            )}
          </div>
        </section>

        {/* BUTTON */}
        <div className="mt-4 flex flex-col gap-3">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleValidateAndConfirm}
                disabled={uploading}
                className="w-full h-11 flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white rounded-lg text-[14px] font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
              >
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>Simpan Perubahan</span>
              </button>
              <button
                type="button"
                onClick={handleDiscardChanges}
                disabled={uploading}
                  className="w-full h-11 flex items-center justify-center gap-2 bg-red-500 border border-gray-300 hover:bg-red-600 text-white rounded-lg text-[14px] font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
              >
                <XCircle className="w-4 h-4" />
                <span>Buang Perubahan</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full h-11 flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white rounded-lg text-[14px] font-semibold transition-all duration-200 cursor-pointer shadow-sm"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      {/* CONFIRM POPUP */}
      <ConfirmPopup 
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onCancel={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmDialog.onConfirm}
      />

       {/* TOAST NOTIFICATION */}
      <Toast show={toast.show} message={toast.message} type={toast.type as any} />
    </div>
  );
}

/* ========================================
   COMPONENTS
======================================== */

function ViewField({ label, value, colSpan = false }: { label: string, value: string, colSpan?: boolean }) {
  return (
    <div className={`border border-[#E2E8F0] rounded-lg px-4 py-2.5 bg-white flex flex-col justify-center min-h-[64px] ${colSpan ? 'md:col-span-2' : ''}`}>
      <span className="text-[12px] text-gray-500 font-medium">{label}</span>
      <span className="text-[14px] font-bold text-gray-900 mt-0.5 whitespace-pre-wrap">{value || "-"}</span>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  disabled = false,
  placeholder,
  as = "input", 
}: any) {
  const baseClass = `w-full border rounded-lg px-4 text-[13px] outline-none transition-all font-sans ${
    disabled
      ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
      : "border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8]"
  }`;

  return (
    <div className="flex flex-col">
      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">{label}</label>

      {as === "textarea" ? (
        <textarea
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClass} py-3 resize-none min-h-[90px]`}
          rows={3}
          placeholder={placeholder}
        />
      ) : (
        <input
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClass} h-11`}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

function DateField({ label, value, onChange }: any) {
  return (
    <div className="flex flex-col">
      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full border border-gray-300 rounded-lg px-4 text-[13px] outline-none focus:ring-2 focus:ring-[#1A73E8]/10 focus:border-[#1A73E8] transition-all bg-white text-gray-900 font-sans"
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
  label: string;
  value: string;
  onChange: (id: string, name: string) => void;
  options: Region[];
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
    <div className="relative w-full flex flex-col" ref={dropdownRef}>
      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">{label}</label>
      
      <div 
        className={`relative flex items-center h-11 w-full border rounded-lg px-3 text-[13px] overflow-hidden transition-all ${
          disabled 
            ? "border-gray-200 bg-gray-100 cursor-not-allowed" 
            : "border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#1A73E8]/10 focus-within:border-[#1A73E8]"
        }`}
      >
        <Search className="text-gray-400 mr-2 min-w-[16px]" size={16} />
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
          className="w-full bg-transparent outline-none disabled:bg-gray-100 disabled:text-gray-400 placeholder:text-gray-400 font-sans"
        />
        <ChevronDown className="text-gray-400 ml-2" size={16} />
      </div>

      {isOpen && !disabled && (
        <ul className="absolute z-10 top-[70px] max-h-48 w-full overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg text-[13px]">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => (
              <li
                key={opt.id}
                className="cursor-pointer px-4 py-2.5 hover:bg-blue-50 hover:text-[#1A73E8] transition-colors"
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
              className="cursor-pointer px-4 py-2.5 bg-gray-50 text-[#1A73E8] hover:bg-blue-100 font-medium transition-colors"
              onMouseDown={() => {
                onChange(searchTerm, searchTerm); 
                setIsOpen(false);
              }}
            >
              Nama tidak ada di daftar - isi manual: "{searchTerm}"
            </li>
          )}
        </ul>
      )}
    </div>
  );
}