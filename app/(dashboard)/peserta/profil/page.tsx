"use client";

import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { Icon } from "@iconify/react";

import { supabase } from "@/lib/supabase";

import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";

import {
  profileData,
  jenjangInstansi,
} from "./data/profileData";

export default function ProfilePage() {

  /* ========================================
     POPUP & TOAST
  ======================================== */

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  /* ========================================
     PROFILE
  ======================================== */

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [profileImage, setProfileImage] =
    useState("/avatar.png");

  const [uploading, setUploading] =
    useState(false);

  /* ========================================
     PARTICIPANT
  ======================================== */

  const [birthDate, setBirthDate] =
    useState("");

  const [negara, setNegara] =
    useState("Indonesia");

  const [provinsi, setProvinsi] =
    useState("Jawa Tengah");

  const [kota, setKota] =
    useState("Kota Semarang");

  const [savedInstansi, setSavedInstansi] =
    useState("");

  /* ========================================
     EDUCATION
  ======================================== */

  const [instansi, setInstansi] =
    useState("SMK Negeri 3 Tembalang");

  const [jenjang, setJenjang] =
    useState("SMA/SMK");

  /* ========================================
     MEMO
  ======================================== */

  const countries = Object.keys(
    profileData
  );

  const provinces = useMemo(() => {
    return Object.keys(
      profileData[
      negara as keyof typeof profileData
      ] || {}
    );
  }, [negara]);

  const cities = useMemo(() => {
    return Object.keys(
      profileData[
      negara as keyof typeof profileData
      ]?.[
      provinsi as keyof (typeof profileData)[keyof typeof profileData]
      ] || {}
    );
  }, [negara, provinsi]);

  const schools = useMemo(() => {
    return (
      profileData[
      negara as keyof typeof profileData
      ]?.[
      provinsi as keyof (
        typeof profileData
      )[keyof typeof profileData]
      ]?.[
      kota as keyof (
        typeof profileData
      )[keyof typeof profileData][keyof (
        typeof profileData
      )[keyof typeof profileData]]
      ] || []
    );
  }, [negara, provinsi, kota]);

  useEffect(() => {

    if (schools.length === 0) return;

    /*
      jika instansi tersimpan ada di list sekolah
    */
    if (
      savedInstansi &&
      schools.includes(savedInstansi)
    ) {
      setInstansi(savedInstansi);
    }

    /*
      fallback
    */
    else if (!instansi) {
      setInstansi(schools[0]);
    }

  }, [schools, savedInstansi]);

  /* ========================================
     FETCH PROFILE
  ======================================== */

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      /* PROFILE */
      const { data: profile } =
        await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

      console.log("USER LOGIN:", user);
      console.log("PROFILE:", profile);

      if (profile) {

        setFullName(
          profile.username || ""
        );

        setEmail(
          user.email || ""
        );

        setPhone(
          profile.phone || ""
        );

        if (profile.profile_image) {

          const { data } = supabase
            .storage
            .from("profiles")
            .getPublicUrl(
              `participants/${profile.profile_image}`
            );

          setProfileImage(data.publicUrl);
        }

      }

      /* PARTICIPANT */
      const { data: participant } =
        await supabase
          .from("participants")
          .select("*")
          .eq("profile_id", user.id)
          .single();

      console.log("PARTICIPANT:", participant);

      if (participant) {

        setBirthDate(
          participant.birth_date || ""
        );

        setNegara(
          participant.country ||
          "Indonesia"
        );

        setProvinsi(
          participant.province ||
          "Jawa Tengah"
        );

        setKota(
          participant.city ||
          "Kota Semarang"
        );
      }

      /* EDUCATION */
      if (education) {

        setJenjang(
          education.education_level ||
          "SMA/SMK"
        );

        setSavedInstansi(
          education.institution_name || ""
        );
      }

    } catch (error: any) {

      console.error(
        "Fetch profile error:",
        error
      );

      setToast({
        show: true,
        message:
          error?.message ||
          "Terjadi kesalahan!",
        type: "error",
      });

      setTimeout(() => {
        setToast((prev) => ({
          ...prev,
          show: false,
        }));
      }, 3000);
    }
  }

  /* ========================================
     COUNTRY CHANGE
  ======================================== */

  const handleCountryChange = (
    value: string
  ) => {

    const firstProvince =
      Object.keys(
        profileData[
        value as keyof typeof profileData
        ]
      )[0];

    const firstCity =
      Object.keys(
        profileData[
        value as keyof typeof profileData
        ][
        firstProvince as keyof (
          typeof profileData
        )[keyof typeof profileData]
        ]
      )[0];

    const firstSchool =
      profileData[
      value as keyof typeof profileData
      ][
      firstProvince as keyof (
        typeof profileData
      )[keyof typeof profileData]
      ][
      firstCity as keyof (
        typeof profileData
      )[keyof typeof profileData][keyof (
        typeof profileData
      )[keyof typeof profileData]]
      ][0];

    setNegara(value);
    setProvinsi(firstProvince);
    setKota(firstCity);
    setInstansi(firstSchool);
  };

  /* ========================================
     PROVINCE CHANGE
  ======================================== */

  const handleProvinceChange = (
    value: string
  ) => {

    const firstCity =
      Object.keys(
        profileData[
        negara as keyof typeof profileData
        ][
        value as keyof (
          typeof profileData
        )[keyof typeof profileData]
        ]
      )[0];

    const firstSchool =
      profileData[
      negara as keyof typeof profileData
      ][
      value as keyof (
        typeof profileData
      )[keyof typeof profileData]
      ][
      firstCity as keyof (
        typeof profileData
      )[keyof typeof profileData][keyof (
        typeof profileData
      )[keyof typeof profileData]]
      ][0];

    setProvinsi(value);
    setKota(firstCity);
    setInstansi(firstSchool);
  };

  /* ========================================
     CITY CHANGE
  ======================================== */

  const handleCityChange = (
    value: string
  ) => {

    const firstSchool =
      profileData[
      negara as keyof typeof profileData
      ][
      provinsi as keyof (
        typeof profileData
      )[keyof typeof profileData]
      ][
      value as keyof (
        typeof profileData
      )[keyof typeof profileData][keyof (
        typeof profileData
      )[keyof typeof profileData]]
      ][0];

    setKota(value);
    setInstansi(firstSchool);
  };

  /* ========================================
     SAVE PROFILE
  ======================================== */

  const handleUploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    try {

      const file = e.target.files?.[0];

      if (!file) return;

      /* VALIDASI SIZE */
      if (file.size > 2 * 1024 * 1024) {

        setToast({
          show: true,
          message: "Ukuran foto maksimal 2MB",
          type: "error",
        });

        return;
      }

      setUploading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      /* EXTENSION */
      const fileExt =
        file.name.split(".").pop();

      /* FILE NAME */
      const fileName =
        `${user.id}.${fileExt}`;

      /* UPLOAD */
      const { error: uploadError } =
        await supabase.storage
          .from("profiles")
          .upload(
            `participants/${fileName}`,
            file,
            {
              upsert: true,
            }
          );

      if (uploadError) {
        throw uploadError;
      }

      /* UPDATE DATABASE */
      const { error: updateError } =
        await supabase
          .from("profiles")
          .update({
            profile_image: fileName,
          })
          .eq("id", user.id);

      if (updateError) {
        throw updateError;
      }

      /* GET PUBLIC URL */
      const { data } = supabase
        .storage
        .from("profiles")
        .getPublicUrl(
          `participants/${fileName}`
        );

      /* UPDATE PREVIEW */
      setProfileImage(
        `${data.publicUrl}?t=${Date.now()}`
      );

      setToast({
        show: true,
        message:
          "Foto profile berhasil diupload!",
        type: "success",
      });

    } catch (error: any) {

      console.error(error);

      setToast({
        show: true,
        message:
          error.message ||
          "Upload gagal",
        type: "error",
      });

    } finally {

      setUploading(false);

      setTimeout(() => {
        setToast((prev) => ({
          ...prev,
          show: false,
        }));
      }, 3000);
    }
  };

  const handleConfirm = async () => {

    try {

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      /* UPDATE PROFILE */
      await supabase
        .from("profiles")
        .update({
          username: fullName,
          phone: phone,
        })
        .eq("id", user.id);

      /* GET PARTICIPANT */
      const { data: participant } =
        await supabase
          .from("participants")
          .select("*")
          .eq("profile_id", user.id)
          .single();

      if (participant) {

        /* UPDATE PARTICIPANT */
        await supabase
          .from("participants")
          .update({
            birth_date: birthDate,
            country: negara,
            province: provinsi,
            city: kota,
          })
          .eq("id", participant.id);

        /* UPDATE EDUCATION */
        await supabase
          .from("participant_education")
          .update({
            education_level: jenjang,
            institution_name: instansi,
          })
          .eq(
            "participant_id",
            participant.id
          );
      }

      setShowConfirm(false);

      setToast({
        show: true,
        message:
          "Profil berhasil diupdate!",
        type: "success",
      });

      setTimeout(() => {
        setToast((prev) => ({
          ...prev,
          show: false,
        }));
      }, 3000);

    } catch (error) {

      console.error(
        "Update profile error:",
        error
      );
    }
  };

  return (
    <div className="min-h-screen bg-white px-8 py-6">

      {/* HEADER */}
      <div className="mb-6 rounded-md bg-[#1F7AEE] px-8 py-5 text-white">

        <div className="flex items-center gap-3">

          <Icon
            icon="ph:user"
            className="text-2xl"
          />

          <div>

            <h1 className="text-xl font-bold leading-none">
              Profile
            </h1>

            <p className="mt-1 text-sm">
              Kelola Profile dan Data diri anda
            </p>

          </div>
        </div>
      </div>

      {/* CARD */}
      <div className="rounded-md border border-gray-200 bg-white px-16 py-10 shadow-sm">

        {/* FOTO */}
        <div className="flex items-center gap-16">

          <div className="h-24 w-24 overflow-hidden rounded-full bg-gray-300">

            <img
              src={profileImage || "/avatar.png"}
              alt="Profile"
              className="h-full w-full object-cover"

            />

          </div>

          <div className="flex-1">

            <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white">

              <Icon icon="mdi:camera-outline" />

              {uploading
                ? "Mengupload..."
                : "Unggah Foto Profile Baru"}

              <input
                type="file"
                accept=".png,.jpg,.jpeg"
                className="hidden"
                onChange={handleUploadImage}
              />

            </label>

            <p className="mt-2 text-sm text-gray-600">
              Disarankan foto Berukuran <b>800 x 800</b>
              {" "}
              dengan format
              {" "}
              <b>.PNG, .JPEG, .JPG</b>
              {" "}
              - maks.
              {" "}
              <b>2 MB</b>
            </p>

            <p className="text-sm text-gray-600">
              Foto berbentuk Persegi dianjurkan
            </p>

          </div>
        </div>

        <hr className="my-10 border-gray-300" />

        {/* INFORMASI PRIBADI */}
        <section>

          <div className="mb-8">

            <div className="flex items-center gap-1 text-sm font-bold">

              <Icon icon="mdi:information-outline" />

              Informasi Pribadi

            </div>

            <p className="text-xs text-gray-600">
              Data Diri diisi untuk Kepentingan Administrasi dan Perlombaan
            </p>

          </div>

          <div className="grid grid-cols-3 gap-8">

            <Field
              label="Nama Lengkap"
              value={fullName}
              onChange={setFullName}
            />

            <div>

              <Field
                label="Email"
                value={email}
                onChange={setEmail}
                disabled
              />

              <p className="mt-2 text-xs text-gray-600">
                Email tidak bisa dirubah
              </p>

            </div>

            <Field
              label="Nomor Telepon"
              value={phone}
              onChange={setPhone}
            />

            <DateField
              label="Tanggal Lahir"
              value={birthDate}
              onChange={setBirthDate}
            />

            <SelectField
              label="Kota / Kabupaten"
              value={kota}
              onChange={handleCityChange}
              options={cities}
            />

          </div>
        </section>

        {/* DETAIL PRIBADI */}
        <section className="mt-12">

          <div className="mb-6">

            <div className="flex items-center gap-1 text-sm font-bold">

              <Icon icon="mdi:information-outline" />

              Detail Pendidikan

            </div>

            <p className="text-xs text-gray-600">
              Data Pendidikan Peserta
            </p>

          </div>

          <div className="rounded-md border border-gray-300 px-6 py-8">

            <div className="grid grid-cols-2 gap-x-36 gap-y-8">

              {/* BARIS 1 */}
              <SelectField
                label="Negara Asal"
                value={negara}
                onChange={handleCountryChange}
                options={countries}
              />

              <SelectField
                label="Jenjang Instansi"
                value={jenjang}
                onChange={setJenjang}
                options={jenjangInstansi}
              />

              {/* BARIS 2 */}
              <SelectField
                label="Provinsi"
                value={provinsi}
                onChange={handleProvinceChange}
                options={provinces}
              />

              <SelectField
                label="Nama Instansi"
                value={instansi}
                onChange={setInstansi}
                options={schools}
              />

            </div>
          </div>
        </section>

        {/* BUTTON */}
        <button
          onClick={() =>
            setShowConfirm(true)
          }
          className="mt-8 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white"
        >

          <Icon
            icon="mdi:content-save-outline"
            className="text-lg"
          />

          Simpan Perubahan

        </button>

      </div>

      {/* POPUP */}
      {showConfirm && (
        <ConfirmPopup
          onCancel={() =>
            setShowConfirm(false)
          }
          onConfirm={handleConfirm}
        />
      )}

      {/* TOAST */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
      />
    </div>
  );
}

/* ========================================
   INPUT
======================================== */

function Field({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {

  return (
    <div>

      <label className="mb-2 block text-xs text-gray-700">
        {label}
      </label>

      <input
        disabled={disabled}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className={`h-8 w-full rounded border px-3 text-xs outline-none ${disabled
          ? "border-gray-200 bg-gray-100 text-gray-400"
          : "border-gray-300 bg-white"
          }`}
      />

    </div>
  );
}

/* ========================================
   DATE
======================================== */

function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {

  return (
    <div>

      <label className="mb-2 block text-xs text-gray-700">
        {label}
      </label>

      <input
        type="date"
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="h-8 w-full rounded border border-gray-300 px-3 text-xs outline-none"
      />

    </div>
  );
}

/* ========================================
   SELECT
======================================== */

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {

  return (
    <div>

      <label className="mb-2 block text-xs text-gray-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="h-8 w-full rounded border border-gray-300 bg-white px-3 text-xs outline-none"
      >

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}

      </select>

    </div>
  );
}