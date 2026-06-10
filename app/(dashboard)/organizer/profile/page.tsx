"use client";

import React, {
  useEffect,
  useState
} from "react";
import { 
  Camera, 
  Info, 
  Save, 
  User, 
  Briefcase,
  PhoneCall,
  X 
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";
import DashboardBannerHeader from '@/components/ui/DashboardBannerHeader';

export default function OrganizerProfilePage() {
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
     PROFILE & ORGANIZATION STATE
  ======================================== */
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState("/images/default-avatar.png");
  const [uploading, setUploading] = useState(false);
  const [currentImageName, setCurrentImageName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Organizers Table Fields
  const [organizationName, setOrganizationName] = useState("");
  const [organizationWebsite, setOrganizationWebsite] = useState("");
  const [organizationDescription, setOrganizationDescription] = useState("");
  const [organizationAddress, setOrganizationAddress] = useState("");

  // PIC Fields
  const [picName, setPicName] = useState("");
  const [picPhone, setPicPhone] = useState("");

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

      /* FETCH PROFILE */
      const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (profile) {
        setFullName(profile.username || "");
        setEmail(user.email || "");
        if (profile.profile_image) {
          setCurrentImageName(profile.profile_image);
          const { data } = supabase.storage.from("profiles").getPublicUrl(`organizers/${profile.profile_image}`);
          setProfileImage(data.publicUrl);
        } else {
          setProfileImage("/images/default-avatar.png");
        }
      }

      /* FETCH ORGANIZER */
      const { data: organizer } = await supabase.from("organizers").select("*").eq("profile_id", user.id).single();
      if (organizer) {
        setOrganizationName(organizer.organization_name || "");
        setOrganizationWebsite(organizer.website || "");
        setOrganizationDescription(organizer.organization_description || "");
        setOrganizationAddress(organizer.address || "");
        setPicName(organizer.pic_name || "");
        setPicPhone(organizer.pic_phone || "");
      }
    } catch (error: any) {
      console.error("Fetch profile error:", error);
      showToast(error?.message || "Gagal memuat profil!", "error");
    }
  }

  function showToast(message: string, type: "success" | "error") {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3000);
  }

  /* ========================================
     IMAGE HANDLER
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

  /* ========================================
     SAVE PROFILE
  ======================================== */
  const handleValidateAndConfirm = () => {
    if (!fullName.trim()) return showToast("Nama Lengkap tidak boleh kosong!", "error");
    if (!organizationName.trim()) return showToast("Nama Organisasi tidak boleh kosong!", "error");
    if (!picName.trim()) return showToast("Nama PIC tidak boleh kosong!", "error");
    if (!picPhone.trim()) return showToast("Nomor Telepon PIC tidak boleh kosong!", "error");

    setConfirmDialog({
      isOpen: true,
      title: "Simpan Perubahan Profil?",
      message: "Apakah Anda yakin ingin mengubah profil Anda?\n\nProfil yang telah diedit dapat diubah kembali nanti jika terdapat kesalahan input data.",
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
        const { error: uploadError } = await supabase.storage
          .from("profiles")
          .upload(`organizers/${fileName}`, selectedFile);

        if (uploadError) throw uploadError;
        
        finalProfileImage = fileName;

        // Jangan boros penyimpanan, hapus file lama
        if (currentImageName) {
          await supabase.storage.from("profiles").remove([`organizers/${currentImageName}`]);
        }
        
        setCurrentImageName(fileName);
        const { data } = supabase.storage.from("profiles").getPublicUrl(`organizers/${fileName}`);
        setProfileImage(data.publicUrl);
      }

      // 1. Update Tabel profiles
      const { error: profileError } = await supabase.from("profiles").update({
        username: fullName,
        phone: picPhone, // Sync PIC phone to profile phone for consistency
        profile_image: finalProfileImage,
      }).eq("id", user.id);

      if (profileError) throw profileError;

      // 2. Update Tabel organizers
      const { error: organizerError } = await supabase.from("organizers").update({
        organization_name: organizationName,
        website: organizationWebsite,
        organization_description: organizationDescription,
        address: organizationAddress,
        pic_name: picName,
        pic_phone: picPhone,
      }).eq("profile_id", user.id);

      if (organizerError) throw organizerError;

      setPreviewImage(null);
      setSelectedFile(null);
      showToast("Profil berhasil diperbarui!", "success");
      
      // Refresh window session/components if needed
      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (error: any) {
      console.error("Save profile error:", error);
      showToast(error.message || "Terjadi kesalahan saat menyimpan!", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- BANNER HEADER --- */}
      <DashboardBannerHeader 
        icon={<User className="h-6 w-6 text-white" />}
        title="Profil"
        subtitle="Kelola profil dan data organisasi Anda"
        showSearchFilter={false}
      />

      {/* CARD */}
      <div className="rounded-md border border-gray-200 bg-white px-8 py-10 md:px-16 shadow-sm">
        {/* FOTO */}
        <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-16">
          <div className="relative">
            <div className="h-24 w-24 overflow-hidden rounded-full bg-gray-300">
              <img src={previewImage || profileImage} alt="Profile" className="h-full w-full object-cover" />
            </div>
            {previewImage && (
              <button
                onClick={() => { setPreviewImage(null); setSelectedFile(null); }}
                className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-red-500 text-white hover:bg-red-600 transition-colors"
                type="button"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <label className="flex h-10 w-max mx-auto sm:mx-0 px-4 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white hover:bg-blue-600 transition-colors">
              <Camera size={18}/>
              {previewImage ? "Ganti Foto Preview" : "Unggah Foto Profil Baru"}
              <input type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={handleFileSelect} />
            </label>
            <p className="mt-2 text-sm text-gray-600">
              Disarankan foto berukuran <b>800 x 800</b> dengan format <b>.PNG, .JPEG, .JPG</b> - maks. <b>3 MB</b>
            </p>
          </div>
        </div>
        
        <hr className="my-10 border-gray-300" />

        {/* INFORMASI ORGANISASI */}
        <section>
          <div className="mb-6">
            <div className="flex items-center gap-2 text-base font-bold text-gray-900">
              <Briefcase size={20} className="text-[#1F7AEE]"/> Informasi Organisasi
            </div>
            <p className="text-sm text-gray-600 mt-1">Data organisasi penyelenggara untuk kebutuhan administrasi perlombaan</p>
          </div>

          <div className="rounded-md border border-gray-300 px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Field label="Nama Lengkap Penyelenggara" value={fullName} onChange={setFullName} placeholder="Masukkan nama lengkap" />
            <div>
              <Field label="Email" value={email} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Email tidak dapat diubah</p>
            </div>
            <Field label="Nama Organisasi" value={organizationName} onChange={setOrganizationName} placeholder="Masukkan nama organisasi" />
            <Field label="Website Organisasi" value={organizationWebsite} onChange={setOrganizationWebsite} placeholder="Masukkan URL website organisasi (misal: https://organisasi.com)" />
            <div className="md:col-span-2">
              <Field label="Deskripsi Organisasi" value={organizationDescription} onChange={setOrganizationDescription} as="textarea" placeholder="Masukkan penjelasan singkat mengenai organisasi" />
            </div>
            <div className="md:col-span-2">
              <Field label="Alamat Lengkap Organisasi" value={organizationAddress} onChange={setOrganizationAddress} as="textarea" placeholder="Masukkan alamat lengkap kantor/pusat organisasi" />
            </div>
          </div>
        </section>

        {/* INFORMASI PIC */}
        <section className="mt-12">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-base font-bold text-gray-900">
              <PhoneCall size={20} className="text-[#1F7AEE]"/> Informasi Person In Contact (PIC)
            </div>
            <p className="text-sm text-gray-600 mt-1">Kontak penanggung jawab dari pihak organisasi penyelenggara</p>
          </div>
          <div className="rounded-md border border-gray-300 px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Field label="Nama Lengkap PIC" value={picName} onChange={setPicName} placeholder="Masukkan nama PIC" />
            <Field label="Nomor Telepon PIC" value={picPhone} onChange={setPicPhone} placeholder="Masukkan nomor telepon PIC" />
          </div>
        </section>

        {/* BUTTON */}
        <button
          onClick={handleValidateAndConfirm}
          disabled={uploading}
          className="mt-8 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm font-semibold text-white hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
          type="button"
        >
          <Save size={18} />
          {uploading ? "Menyimpan Perubahan..." : "Simpan Perubahan"}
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
      <Toast show={toast.show} message={toast.message} type={toast.type} />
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
  as = "input",
}: any) {
  const baseClass = `w-full rounded-lg border px-4 text-sm outline-none transition-colors ${
    disabled
      ? "border-gray-200 bg-gray-50 text-gray-400"
      : "border-gray-300 bg-white focus:border-[#1F7AEE] focus:ring-1 focus:ring-[#1F7AEE]"
  }`;

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>

      {as === "textarea" ? (
        <textarea
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClass} py-3 resize-none`}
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