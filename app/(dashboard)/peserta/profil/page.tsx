"use client";

import {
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

  /* ========================================
     PARTICIPANT
  ======================================== */

  const [birthDate, setBirthDate] =
    useState("");

  const [negara] =
    useState("Indonesia");

  const [provinsi, setProvinsi] =
    useState("Jawa Tengah");

  const [kota, setKota] =
    useState("Kota Semarang");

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

  const provinces = Object.keys(
    profileData.Indonesia
  );

  const cities = useMemo(() => {
    return Object.keys(
      profileData.Indonesia[
        provinsi as keyof typeof profileData.Indonesia
      ]
    );
  }, [provinsi]);

  const schools = useMemo(() => {
    return (
      profileData.Indonesia[
        provinsi as keyof typeof profileData.Indonesia
      ]?.[
        kota as keyof (typeof profileData.Indonesia)[keyof typeof profileData.Indonesia]
      ] || []
    );
  }, [provinsi, kota]);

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

      if (profile) {
        setFullName(
          profile.full_name || ""
        );

        setEmail(
          profile.email || ""
        );

        setPhone(
          profile.phone || ""
        );
      }

      /* PARTICIPANT */
      const { data: participant } =
        await supabase
          .from("participants")
          .select("*")
          .eq("user_id", user.id)
          .single();

      if (participant) {

        setBirthDate(
          participant.birth_date || ""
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
      if (participant) {

        const { data: education } =
          await supabase
            .from("participant_education")
            .select("*")
            .eq(
              "participant_id",
              participant.id
            )
            .single();

        if (education) {

          setJenjang(
            education.education_level ||
              "SMA/SMK"
          );

          setInstansi(
            education.school_name ||
              "SMK Negeri 3 Tembalang"
          );
        }
      }

    } catch (error: any) {
      console.error("Update profile error:", error);

      setToast({
        show: true,
        message: error?.message || "Terjadi kesalahan!",
        type: "error",
      });

      setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
    }
  }

  /* ========================================
     PROVINCE CHANGE
  ======================================== */

  const handleProvinceChange = (
    value: string
  ) => {

    const firstCity = Object.keys(
      profileData.Indonesia[
        value as keyof typeof profileData.Indonesia
      ]
    )[0];

    const firstSchool =
      profileData.Indonesia[
        value as keyof typeof profileData.Indonesia
      ][
        firstCity as keyof (typeof profileData.Indonesia)[keyof typeof profileData.Indonesia]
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
      profileData.Indonesia[
        provinsi as keyof typeof profileData.Indonesia
      ][
        value as keyof (typeof profileData.Indonesia)[keyof typeof profileData.Indonesia]
      ][0];

    setKota(value);
    setInstansi(firstSchool);
  };

  /* ========================================
     SAVE PROFILE
  ======================================== */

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
          full_name: fullName,
          phone: phone,
        })
        .eq("id", user.id);

      /* GET PARTICIPANT */
      const { data: participant } =
        await supabase
          .from("participants")
          .select("*")
          .eq("user_id", user.id)
          .single();

      if (participant) {

        /* UPDATE PARTICIPANT */
        await supabase
          .from("participants")
          .update({
            birth_date: birthDate,
            province: provinsi,
            city: kota,
          })
          .eq("id", participant.id);

        /* UPDATE EDUCATION */
        await supabase
          .from("participant_education")
          .update({
            education_level: jenjang,
            school_name: instansi,
          })
          .eq(
            "participant_id",
            participant.id
          );
      }

      setShowConfirm(false);

      setToast({
        show: true,
        message: "Profil berhasil diupdate!",
        type: "success",
      });

      setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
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
              src="/avatar.png"
              alt="Profile"
              className="h-full w-full object-cover"
            />

          </div>

          <div className="flex-1">

            <button className="flex h-9 w-full items-center justify-center gap-2 rounded-md bg-[#1F7AEE] text-sm text-white">

              <Icon icon="mdi:camera-outline" />

              Unggah Foto Profile Baru

            </button>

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

          </div>
        </section>

        {/* DETAIL PRIBADI */}
        <section className="mt-12">

          <div className="mb-6">

            <div className="flex items-center gap-1 text-sm font-bold">

              <Icon icon="mdi:information-outline" />

              Detail Pribadi

            </div>

            <p className="text-xs text-gray-600">
              Data Diri untuk mendetailkan Diri anda
            </p>

          </div>

          <div className="rounded-md border border-gray-300 px-6 py-8">

            <div className="grid grid-cols-2 gap-x-36 gap-y-8">

              {/* BARIS 1 */}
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

              {/* BARIS 2 */}
              <SelectField
                label="Negara Asal"
                value={negara}
                onChange={() => {}}
                options={["Indonesia"]}
              />

              <SelectField
                label="Jenjang Instansi"
                value={jenjang}
                onChange={setJenjang}
                options={jenjangInstansi}
              />

              {/* BARIS 3 */}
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
        className={`h-8 w-full rounded border px-3 text-xs outline-none ${
          disabled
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