"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEventForm } from "../EventFormContext";
import Toast from "@/components/ui/Toast";
import ConfirmPopup from "@/components/ui/ConfirmPopup";

export default function CreateEventPreview() {
  const router = useRouter();
  const { formData, resetForm } = useEventForm();

  // State local untuk handling submit & UI
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("error");
  const [showToast, setShowToast] = useState(false);

  // URL untuk kebutuhan preview lokal gambar poster di layar
  const [posterUrl, setPosterUrl] = useState<string>("");

  useEffect(() => {
    // Keamanan: Jika user langsung tembak URL /preview tanpa isi form di /detail, tendang balik
    if (!formData.title) {
      router.replace("/organizer/event/create/detail");
      return;
    }

    if (formData.posterFile) {
      setPosterUrl(URL.createObjectURL(formData.posterFile));
    }
  }, [formData, router]);

  const triggerToast = (msg: string, type: "success" | "error" = "error") => {
    setToastMessage(msg);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  // ================= LOGIKA UTAMA BACKEND (UPLOAD & INSERT) =================
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setShowConfirm(false);

    try {
      // 1. Dapatkan user session yang login saat ini
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Sesi login Anda kedaluwarsa!");

      // 2. Ambil organizer_id milik penyelenggara
      const { data: orgData, error: orgError } = await supabase
        .from("organizers")
        .select("organizer_id")
        .eq("profile_id", user.id)
        .single();

      if (orgError || !orgData) throw new Error("Data organizer tidak ditemukan.");

      // 3. Generate ID unik untuk nama file di Buckets
      const eventUniqueId = `ev_${Date.now()}`;

      // Ambil eksetensi asli file poster
      const posterExt = formData.posterFile?.name.split(".").pop() || "png";
      const posterFileName = `poster_${eventUniqueId}.${posterExt}`;

      // Ambil ekstensi asli file guidebook
      const guideExt = formData.guidebookFile?.name.split(".").pop() || "pdf";
      const guidebookFileName = `guidebook_${eventUniqueId}.${guideExt}`;

      // 4. Proses Upload ke Supabase Storage Bucket
      if (formData.posterFile) {
        const { error: uploadPosterErr } = await supabase.storage
          .from("events")
          .upload(`posters/${posterFileName}`, formData.posterFile, { cacheControl: "3600", upsert: true });

        if (uploadPosterErr) throw new Error(`Gagal upload poster: ${uploadPosterErr.message}`);
      }

      if (formData.guidebookFile) {
        const { error: uploadGuideErr } = await supabase.storage
          .from("events")
          .upload(`guidenbooks/${guidebookFileName}`, formData.guidebookFile, { cacheControl: "3600", upsert: true });

        if (uploadGuideErr) throw new Error(`Gagal upload panduan teknis: ${uploadGuideErr.message}`);
      }

      // 5. INSERT ke Tabel events
      const currentYear = new Date().getFullYear();
      const { error: insertError } = await supabase
        .from("events")
        .insert({
          organizer_id: orgData.organizer_id,
          package_payment_id: formData.package_payment_id,
          event_name: formData.title,
          year: currentYear,
          description: formData.description || null,
          start_date: formData.startDate,
          end_date: formData.endDate,
          location_type: formData.locationType,
          location_details: formData.locationDetail,
          is_multi_competition: formData.isMultiCompetition,
          poster: posterFileName,
          event_guidebook: guidebookFileName,
          status: "draft",
          is_published: false,
        });

      if (insertError) throw new Error(`Gagal menyimpan data event: ${insertError.message}`);

      // 6. UPDATE Tabel package_payments menjadi used
      const { error: updatePaymentErr } = await supabase
        .from("package_payments")
        .update({ status: "used" })
        .eq("payment_id", formData.package_payment_id);

      if (updatePaymentErr) throw new Error(`Gagal mengonfirmasi penggunaan paket: ${updatePaymentErr.message}`);

      // SUCCESS FLOW
      triggerToast("Selamat! Event Anda berhasil dibuat sebagai Draft.", "success");
      resetForm();

      // Redirect ke dashboard event organizer setelah sukses
      setTimeout(() => {
        router.push("/organizer/event");
      }, 2000);

    } catch (err: any) {
      triggerToast(err.message || "Terjadi kesalahan sistem, coba lagi.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-plex text-foreground">
      {/* Toast Alert bawaan tim */}
      <Toast message={toastMessage} type={toastType} show={showToast} />

      {/* ================= COMPONENT POPUP CONFIRMATION (FIXED) ================= */}
      <ConfirmPopup
        isOpen={showConfirm}
        title={`Apakah Anda Yakin Ingin Membuat Event\n${formData.title.toUpperCase()} ?`}
        message="Event yang sudah dibuat tidak dapat diedit kembali. Pastikan data sudah benar sebelum event dibuat"
        onConfirm={handleFinalSubmit}
        onCancel={() => setShowConfirm(false)}
      />

      <div className="mx-auto max-w-5xl space-y-6">
        
        {/* BLOCK CARD 1: RINGKASAN EVENT (JUDUL & DESKRIPSI) */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
            <span className="text-primary font-bold">📋</span>
            <div>
              <h3 className="font-sans text-base font-bold">Ringkasan Event</h3>
              <p className="text-xs text-default-gray">Ringkasan dari Event yang ingin anda buat</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-default-gray font-medium">Judul Event</p>
              <h1 className="font-sans text-2xl font-black text-gray-900 tracking-tight uppercase">
                {formData.title}
              </h1>
            </div>
            {formData.description && (
              <div className="pt-2">
                <p className="text-xs text-default-gray font-medium mb-1">Deskripsi Event</p>
                <p className="text-sm text-gray-700 leading-relaxed max-w-4xl bg-gray-50 p-4 rounded-lg border border-gray-100">
                  {formData.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* BLOCK CARD 2: PREVIEW GAMBAR EVENT */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <p className="text-xs text-default-gray font-medium mb-2">Gambar Event</p>
          <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-black/5 flex items-center justify-center max-h-[350px]">
            {posterUrl && (
              <>
                <img src={posterUrl} alt="Figma Poster Preview" className="w-full object-cover max-h-[350px]" />
                <button
                  type="button"
                  onClick={() => window.open(posterUrl, "_blank")}
                  className="absolute bottom-4 right-4 flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-gray-800 shadow shadow-black/20 transition hover:bg-gray-100"
                >
                  Buka Gambar ↗
                </button>
              </>
            )}
          </div>
        </div>

        {/* BLOCK CARD 3: PREVIEW PANDUAN TEKNIS */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-primary">📄</span>
            <div>
              <h3 className="font-sans text-sm font-bold">Panduan Teknis</h3>
              <p className="text-xs text-default-gray">Ringkasan dari Event yang ingin anda buat</p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3 truncate">
              <div className="p-2.5 rounded-lg bg-blue-100 text-primary font-bold text-sm shrink-0">PDF</div>
              <div className="truncate">
                <p className="text-xs font-bold text-gray-800 truncate">{formData.guidebookFile?.name || "Panduan_Teknis.pdf"}</p>
                <p className="text-[10px] text-default-gray">
                  {formData.guidebookFile ? `${(formData.guidebookFile.size / (1024 * 1024)).toFixed(1)} MB` : "0 MB"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => formData.guidebookFile && window.open(URL.createObjectURL(formData.guidebookFile), "_blank")}
              className="flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              Buka File ↗
            </button>
          </div>
        </div>

        {/* BLOCK CARD 4: SUMMARY SETTING EVENT */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
            <span className="text-primary">📋</span>
            <div>
              <h3 className="font-sans text-base font-bold">Summary Setting Event</h3>
              <p className="text-xs text-default-gray">Ringkasan dari Event yang ingin anda buat</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold block mb-2 text-gray-800">Tanggal Event</p>
                <div className="flex items-center gap-4 text-xs font-semibold text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 max-w-md">
                  <span>Mulai : <strong className="text-gray-900">{formData.startDate}</strong></span>
                  <span className="text-gray-300">|</span>
                  <span>Sampai : <strong className="text-gray-900">{formData.endDate}</strong></span>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold block mb-1 text-gray-800">Lokasi</p>
                <p className="text-xs text-default-gray mb-2">Tempat berlangsungnya event</p>
                <p className="text-xs font-bold text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-100 max-w-md">
                  📍 {formData.locationDetail}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-bold text-gray-800 mb-1">Multi Competition</p>
              <p className="text-[13px] text-gray-500 mb-3">
                Memperbolehkan Peserta yang aktif mengikuti satu lomba untuk mengikuti lomba lainnya
              </p>
              
              <div className="flex flex-col gap-2">
                {/* Pilihan Ya */}
                <label className="flex items-center gap-2 text-[12px] text-gray-900 font-medium cursor-not-allowed">
                  <input
                    type="radio"
                    checked={formData.isMultiCompetition === true}
                    disabled
                    className="w-4 h-4 accent-[#2762CC] cursor-not-allowed opacity-100"
                  />
                  Ya
                </label>

                {/* Pilihan Tidak */}
                <label className="flex items-center gap-2 text-[12px] text-gray-900 font-medium cursor-not-allowed">
                  <input
                    type="radio"
                    checked={formData.isMultiCompetition === false}
                    disabled
                    className="w-4 h-4 accent-[#2762CC] cursor-not-allowed opacity-100"
                  />
                  Tidak
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM NAV BUTTONS */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg bg-gray-100 px-6 py-2.5 text-xs font-bold text-gray-600 transition hover:bg-gray-200"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            disabled={isSubmitting}
            className="rounded-lg bg-primary px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-primary-hover disabled:bg-gray-400"
          >
            {isSubmitting ? "Memproses..." : "Buat Event"}
          </button>
        </div>

      </div>
    </div>
  );
}