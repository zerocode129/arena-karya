"use client";

import React, {
  useEffect,
  useState,
  useRef
} from "react";
import { Icon } from "@iconify/react";
import { supabase } from "@/lib/supabase";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";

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
    // Fetch Provinsi
    fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => res.json())
      .then((data) => setApiProvinces(data))
      .catch((err) => console.error("Gagal load provinsi:", err));
  }, []);

  // Fetch Kabupaten Pendidikan
  useEffect(() => {
    if (!eduProvId) {
      setEduRegencies([]);
      return;
    }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${eduProvId}.json`)
      .then((res) => res.json())
      .then((data) => setEduRegencies(data));
  }, [eduProvId]);

  // Fetch Kecamatan Pendidikan
  useEffect(() => {
    if (!eduRegId) {
      setEduDistricts([]);
      return;
    }
    fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${eduRegId}.json`)
      .then((res) => res.json())
      .then((data) => setEduDistricts(data));
  }, [eduRegId]);

  // Fetch Sekolah (DUMMY sementara lewat Reg ID)
  useEffect(() => {
    if (!eduRegId) {
      setApiSchools([]);
      return;
    }
    setApiSchools([]); 
  }, [eduRegId, jenjang]);

  // Pulihkan ID Provinsi
  useEffect(() => {
    if (apiProvinces.length > 0 && eduProvName && !eduProvId) {
      const prov = apiProvinces.find((p) => p.name === eduProvName);
      if (prov) setEduProvId(prov.id);
    }
  }, [apiProvinces, eduProvName, eduProvId]);

  // Pulihkan ID Kabupaten
  useEffect(() => {
    if (eduRegencies.length > 0 && eduRegName && !eduRegId) {
      const reg = eduRegencies.find((r) => r.name === eduRegName);
      if (reg) setEduRegId(reg.id);
    }
  }, [eduRegencies, eduRegName, eduRegId]);

  // Pulihkan ID Kecamatan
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
     SAVE PROFILE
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
      message: "Apakah anda yakin ingin mengubah Profile anda?\n\nProfile yang telah diedit dapat diubah kembali nanti jika terdapat kesalahan input data.",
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
      showToast("Profil berhasil diupdate!", "success");
    } catch (error: any) {
      showToast(error.message || "Terjadi kesalahan!", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-8 py-6">
      {/* HEADER */}
      <div className="mb-6 rounded-md bg-[#1F7AEE] px-8 py-5 text-white flex items-center gap-3">
        <Icon icon="ph:user" className="text-2xl" />
        <div>
          <h1 className="text-xl font-bold leading-none">Profile</h1>
          <p className="mt-1 text-sm">Kelola Profile dan Data diri anda</p>
        </div>
      </div>

      {/* CARD */}
      <div className="rounded-md border border-gray-200 bg-white px-16 py-10 shadow-sm">
        {/* FOTO */}
        <div className="flex items-center gap-16">
          <div className="relative">
            <div className="h-24 w-24 overflow-hidden rounded-full bg-gray-300">
              <img src={previewImage || profileImage || "/images/default-avatar.png"} alt="Profile" className="h-full w-full object-cover" />
            </div>
            {previewImage && (
              <button
                onClick={() => { setPreviewImage(null); setSelectedFile(null); }}
                className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                <Icon icon="mdi:close" className="text-s" />
              </button>
            )}
          </div>
          <div className="flex-1">
            <label className="flex h-10 w-max px-4 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white hover:bg-blue-600 transition-colors">
              <Icon icon="mdi:camera-outline" className="text-xl"/>
              {previewImage ? "Ganti Foto Preview" : "Unggah Foto Profile Baru"}
              <input type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={handleFileSelect} />
            </label>
            <p className="mt-2 text-sm text-gray-600">
              Disarankan foto Berukuran <b>800 x 800</b> dengan format <b>.PNG, .JPEG, .JPG</b> - maks. <b>3 MB</b>
            </p>
          </div>
        </div>
        
        <hr className="my-10 border-gray-300" />

        {/* INFORMASI PRIBADI */}
        <section>
          <div className="mb-6">
            <div className="flex items-center gap-1 text-s font-bold">
              <Icon icon="mdi:information-outline" className="text-xl"/> Informasi Pribadi
            </div>
            <p className="text-sm text-gray-600">Data Diri diisi untuk Kepentingan Administrasi dan Perlombaan</p>
          </div>

          <div className="rounded-md border border-gray-300 px-6 py-8 grid grid-cols-2 gap-8">
            <Field label="Nama Lengkap" value={fullName} onChange={setFullName} placeholder="Masukkan nama lengkap" />
            <div>
              <Field label="Email" value={email} onChange={setEmail} disabled />
              <p className="mt-2 text-sm text-gray-600">Email tidak bisa dirubah</p>
            </div>
            <Field label="Nomor Telepon" value={phone} onChange={setPhone} placeholder="Masukkan nomor telepon" />
            <DateField label="Tanggal Lahir" value={birthDate} onChange={setBirthDate} />
            <SearchableSelect
              label="Negara Asal"
              placeholder="Pilih Negara Asal..."
              options={countries}
              value={countries.find(r => r.id === country)?.name || ""}
              onChange={(id, name) => setCountry(id)}
            />
            <div className="col-span-2">
              <Field label="Alamat Lengkap" value={personalAddress} onChange={setPersonalAddress} as="textarea" placeholder="Masukkan alamat domisili" />
            </div>
          </div>
        </section>

        {/* DETAIL PENDIDIKAN */}
        <section className="mt-12">
          <div className="mb-6">
            <div className="flex items-center gap-1 text-s font-bold">
              <Icon icon="mdi:school-outline" className="text-xl"/> Detail Pendidikan
            </div>
            <p className="text-sm text-gray-600">Data Pendidikan bisa diisi dengan pendidikan Anda</p>
          </div>

          <div className="rounded-md border border-gray-300 px-6 py-8 grid grid-cols-2 gap-8">
            {country === "indonesia" ? (
              <>
                <SearchableSelect
                  label="Tingkat Pendidikan"
                  placeholder="Pilih Jenjang pendidikan..."
                  options={educationLevels}
                  value={educationLevels.find(lvl => lvl.id === jenjang)?.name || ""}
                  onChange={(id, name) => setJenjang(id)}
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
                <div className="col-span-2">
                  <Field label="Alamat Lengkap Sekolah" value={schoolAddress} onChange={setSchoolAddress} as="textarea" placeholder="Masukkan alamat sekolah" />
                </div>
              </>
            ) : (
              <>
                <SearchableSelect
                  label="Education Level"
                  placeholder="Select education level..."
                  options={educationLevels}
                  value={educationLevels.find(lvl => lvl.id === jenjang)?.name || ""}
                  onChange={(id, name) => setJenjang(id)}
                />
                <Field label="State/Province" value={eduProvName} onChange={setEduProvName} />
                <Field label="City/Region" value={eduRegName} onChange={setEduRegName} />
                <Field label="District/Sub-district" value={eduDisName} onChange={setEduDisName} />
                <div className="col-span-2">
                  <Field label="School Name" value={instansi} onChange={setInstansi} />
                </div>
                <div className="col-span-2">
                  <Field label="School Address" value={schoolAddress} onChange={setSchoolAddress} as="textarea" placeholder="School Address" />
                </div>
              </>
            )}
          </div>
        </section>

        {/* INFORMASI PENANGGUNG JAWAB */}
        <section className="mt-12">
          <div className="mb-6">
            <div className="flex items-center gap-1 text-s font-bold">
              <Icon icon="mdi:account-tie" className="text-xl"/> Informasi Penanggung Jawab (Opsional)
            </div>
            <p className="text-sm text-gray-600">Bisa diisi dengan nama Guru Pembimbing atau Orang Tua</p>
          </div>
          <div className="rounded-md border border-gray-300 px-6 py-8 grid grid-cols-2 gap-8">
            <Field label="Nama Penanggung Jawab" value={supervisorName} onChange={setSupervisorName} placeholder="Masukkan nama" />
            <Field label="Nomor Telepon Penanggung Jawab" value={supervisorPhone} onChange={setSupervisorPhone} placeholder="Masukkan nomor telepon" />
          </div>
        </section>

        {/* BUTTON */}
        <button
          onClick={handleValidateAndConfirm}
          className="mt-8 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white"
        >
          <Icon icon="mdi:content-save-outline" className="text-xl" />
          Simpan Perubahan
        </button>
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

function Field({
  label,
  value,
  onChange,
  disabled = false,
  placeholder,
  as = "input", // default
}: any) {
  const baseClass = `w-full rounded border px-3 text-sm outline-none ${
    disabled
      ? "border-gray-200 bg-gray-100 text-gray-400"
      : "border-gray-300 bg-white"
  }`;

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">{label}</label>

      {as === "textarea" ? (
        <textarea
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClass} py-3`}
          rows={4}
          placeholder={placeholder}
        />
      ) : (
        <input
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClass} h-10`}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

function DateField({ label, value, onChange }: any) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded border border-gray-300 px-3 text-sm outline-none"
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
    // Sinkronkan input search dengan value jika ditutup
    if (!isOpen) setSearchTerm(value);
  }, [value, isOpen]);

  // Handle klik di luar untuk menutup dropdown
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
      <label className="mb-2 block text-sm font-semibold">{label}</label>
      
      <div 
        className={`relative flex items-center h-10 w-full rounded border border-gray-300 px-3 text-sm overflow-hidden ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}`}
      >
        <Icon icon="mdi:magnify" className="text-gray-400 mr-2 text-xl min-w-[16px]" />
        <input
          type="text"
          disabled={disabled}
          value={isOpen ? searchTerm : value}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => {
            setSearchTerm(""); // Kosongkan pencarian saat fokus agar memunculkan semua list
            setIsOpen(true);
          }}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none disabled:bg-gray-100 placeholder:text-gray-400"
        />
        <Icon icon="mdi:chevron-down" className="text-gray-400 ml-2 text-2xl" />
      </div>

      {isOpen && !disabled && (
        <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded border border-gray-200 bg-white shadow-lg text-sm">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => (
              <li
                key={opt.id}
                className="cursor-pointer px-4 py-2 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                onMouseDown={() => {
                  onChange(opt.id, opt.name);
                  setIsOpen(false);
                }}
              >
                {opt.name}
              </li>
            ))
          ) : (
            !showManualOption && <li className="px-4 py-2 text-gray-500 italic">Data tidak ditemukan</li>
          )}

          {showManualOption && (
            <li
              className="cursor-pointer px-4 py-2 bg-gray-50 text-blue-600 hover:bg-blue-100 font-medium transition-colors"
              onMouseDown={() => {
                onChange(searchTerm, searchTerm); // ID & Name disamakan untuk manual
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