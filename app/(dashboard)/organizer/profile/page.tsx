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
  X 
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";
import BannerHeader from '@/components/ui/DashboardBannerHeader';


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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    } catch (error) {
      console.error("Fetch profile error:", error);
      const errorMessage = error instanceof Error ? error.message : "Gagal memuat profil!";
      showToast(errorMessage, "error");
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

    } catch (error) {
      console.error("Save profile error:", error);
      const errorMessage = error instanceof Error ? error.message : "Terjadi kesalahan saat menyimpan!";
      showToast(errorMessage, "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- BANNER HEADER --- */}
      <BannerHeader 
        icon={<User className="h-6 w-6 text-white" />}
        title="Profil"
        subtitle="Kelola Profile dan Data diri anda"
        showSearchFilter={false}
      />

      {/* CARD */}
      <div className="rounded-md border border-gray-200 bg-white px-16 py-10 shadow-sm">
        {/* UPLOAD AVATAR SECTION */}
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
                <X className="text-s" />
              </button>
            )}
          </div>
          <div className="flex-1">
            <label className="flex h-10 w-max px-4 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white hover:bg-blue-600 transition-colors">
              <Camera size={24}/>
              {previewImage ? "Ganti Foto Preview" : "Unggah Foto Profile Baru"}
              <input type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={handleFileSelect} />
            </label>
            <p className="mt-2 text-sm text-gray-600">
              Disarankan foto Berukuran <b>800 x 800</b> dengan format <b>.PNG, .JPEG, .JPG</b> - maks. <b>3 MB</b>
            </p>
          </div>
        </div>

        <hr className="w-full border border-gray-300" />

        {/* INFORMASI PRIBADI */}
        <section>
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-1 text-s font-bold">
              <Info size={20}/> Informasi Pribadi
            </div>
            <p className="text-sm text-gray-600">Data Diri diisi untuk Kepentingan Administrasi dan Perlombaan</p>
          </div>

          {/* Border Box */}
          <div className="w-full max-w-[1442px] rounded-[5px] border border-solid border-[#d8d7d7] p-6 lg:p-[23px] bg-white flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-8 mt-2 mx-auto">
            {/* Nama Lengkap */}
            <div className="flex flex-col w-full lg:w-[48%] max-w-[627px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama Lengkap"
                className="w-full h-[37px] rounded-[5px] border border-solid border-[#d8d7d7] bg-white px-3.5 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col w-full lg:w-[48%] max-w-[539px] gap-[9px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] leading-[normal] block">
                Email
              </label>
              <input
                type="text"
                value={email}
                disabled
                className="w-full h-[37px] bg-[#ededed] rounded-[5px] border border-solid border-[#e6e6e6] px-[19px] text-neutral-400 text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none cursor-not-allowed"
              />
              <span className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] leading-[normal]">
                Email tidak bisa dirubah
              </span>
            </div>
          </div>
        </section>

        <hr className="w-full border-t border-[#d8d7d7]" />

        {/* DETAIL ORGANISASI */}
        <section className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-[5px]">
              <Info className="w-5 h-5 text-black" />
              <div className="[font-family:'IBM_Plex_Sans-SemiBold',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal]">
                Detail Organisasi
              </div>
            </div>
            <p className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] leading-[normal] m-0">
              Data Organisasi diisi untuk Kepentingan Administrasi dan Perlombaan
            </p>
          </div>

          {/* Border Box */}
          <div className="w-full max-w-[1442px] rounded-[5px] border border-solid border-[#d8d7d7] p-6 lg:p-[23px] bg-white flex flex-col gap-6 mt-2 mx-auto">
            <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-8 w-full">
              {/* Nama Organisasi */}
              <div className="flex flex-col w-full lg:w-[48%] max-w-[627px]">
                <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                  Nama Organisasi
                </label>
                <input
                  type="text"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Nama Organisasi"
                  className="w-full h-[37px] bg-white rounded-[5px] border border-solid border-[#d8d7d7] px-3.5 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors"
                />
              </div>

              {/* Website Organisasi */}
              <div className="flex flex-col w-full lg:w-[48%] max-w-[631px]">
                <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                  Website Organisasi
                </label>
                <input
                  type="text"
                  value={organizationWebsite}
                  onChange={(e) => setOrganizationWebsite(e.target.value)}
                  placeholder="Website Organisasi"
                  className="w-full h-[37px] rounded-[5px] border border-solid border-[#d8d7d7] bg-white px-3.5 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors"
                />
              </div>
            </div>

            {/* Deskripsi Organisasi */}
            <div className="flex flex-col w-full max-w-[1369px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                Deskripsi Organisasi
              </label>
              <textarea
                value={organizationDescription}
                onChange={(e) => setOrganizationDescription(e.target.value)}
                placeholder="Deskripsi Organisasi"
                rows={2}
                className="w-full h-[72px] rounded-[5px] border border-solid border-[#d8d7d7] bg-white px-3.5 py-2 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors resize-none"
              />
            </div>

            {/* Alamat Organisasi */}
            <div className="flex flex-col w-full max-w-[1369px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                Alamat Organisasi
              </label>
              <textarea
                value={organizationAddress}
                onChange={(e) => setOrganizationAddress(e.target.value)}
                placeholder="Alamat Organisasi"
                rows={2}
                className="w-full h-[72px] rounded-[5px] border border-solid border-[#d8d7d7] bg-white px-3.5 py-2 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors resize-none"
              />
            </div>
          </div>
        </section>

        <hr className="w-full border-t border-[#d8d7d7]" />

        {/* INFORMASI PIC */}
        <section className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-[5px]">
              <Info className="w-5 h-5 text-black" />
              <div className="[font-family:'IBM_Plex_Sans-SemiBold',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal]">
                Informasi PIC
              </div>
            </div>
            <p className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] leading-[normal] m-0">
              Data PIC diisi untuk pertanggung jawaban Organisasi Anda
            </p>
          </div>

          {/* Border Box */}
          <div className="w-full max-w-[1442px] rounded-[5px] border border-solid border-[#d8d7d7] p-6 lg:px-[23px] lg:py-8 bg-white flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-8 mt-2 mx-auto">
            {/* Nama PIC */}
            <div className="flex flex-col w-full lg:w-[48%] max-w-[631px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                Nama PIC
              </label>
              <input
                type="text"
                value={picName}
                onChange={(e) => setPicName(e.target.value)}
                placeholder="Nama PIC"
                className="w-full h-[37px] rounded-[5px] border border-solid border-[#d8d7d7] bg-white px-3.5 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors"
              />
            </div>

            {/* Nomor PIC */}
            <div className="flex flex-col w-full lg:w-[48%] max-w-[631px]">
              <label className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#2a2a2a] text-base tracking-[0] mb-1.5 block">
                Nomor PIC
              </label>
              <input
                type="text"
                value={picPhone}
                onChange={(e) => setPicPhone(e.target.value)}
                placeholder="Nomor PIC"
                className="w-full h-[37px] bg-white rounded-[5px] border border-solid border-[#d8d7d7] px-3.5 text-[#2a2a2a] text-base [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-colors"
              />
            </div>
          </div>
        </section>

        {/* SAVE BUTTON */}
        <button
          onClick={handleValidateAndConfirm}
          disabled={uploading}
          className="w-full max-w-[1442px] mx-auto h-[50px] flex items-center justify-center gap-[15px] px-0 py-2.5 bg-[#1a73e8] rounded-[10px] hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm cursor-pointer shrink-0"
          type="button"
        >
          <Save className="w-6 h-6 text-white shrink-0" />
          <span className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl">
            {uploading ? "Menyimpan Perubahan..." : "Simpan Perubahan"}
          </span>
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