"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import ConfirmPopup from "./components/ConfirmPopup";
import ToastSuccess from "./components/ToastSuccess";
import { profileData, jenjangInstansi } from "./data/profileData";

export default function ProfilePage() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [negara] = useState("Indonesia");
  const [provinsi, setProvinsi] = useState("Jawa Tengah");
  const [kota, setKota] = useState("Kota Semarang");
  const [instansi, setInstansi] = useState("SMK Negeri 3 Tembalang");
  const [jenjang, setJenjang] = useState("SMA/SMK");

  const provinces = Object.keys(profileData.Indonesia);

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

  const handleProvinceChange = (value: string) => {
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

  const handleCityChange = (value: string) => {
    const firstSchool =
      profileData.Indonesia[
        provinsi as keyof typeof profileData.Indonesia
      ][
        value as keyof (typeof profileData.Indonesia)[keyof typeof profileData.Indonesia]
      ][0];

    setKota(value);
    setInstansi(firstSchool);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white px-8 py-6">
      {/* HEADER */}
      <div className="mb-6 rounded-md bg-[#1F7AEE] px-8 py-5 text-white">
        <div className="flex items-center gap-3">
          <Icon icon="ph:user" className="text-2xl" />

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
              Disarankan foto Berukuran <b>800 x 800</b> dengan format{" "}
              <b>.PNG, .JPEG, .JPG</b> - maks. <b>2 MB</b>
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
              defaultValue="Alif Hakim Ghifari Pramudianto"
            />

            <div>
              <Field
                label="Email"
                defaultValue="akulatif@gmail.com"
                disabled
              />

              <p className="mt-2 text-xs text-gray-600">
                Email tidak bisa dirubah
              </p>
            </div>

            <Field
              label="Nomor Telepon"
              defaultValue="(+62) 888-7786-0978"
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
                defaultValue="1176-08-15"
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
          onClick={() => setShowConfirm(true)}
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
          onCancel={() => setShowConfirm(false)}
          onConfirm={handleConfirm}
        />
      )}

      {/* TOAST */}
      {showToast && <ToastSuccess />}
    </div>
  );
}

/* INPUT */
function Field({
  label,
  defaultValue,
  disabled = false,
}: {
  label: string;
  defaultValue: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-gray-700">
        {label}
      </label>

      <input
        disabled={disabled}
        defaultValue={defaultValue}
        className={`h-8 w-full rounded border px-3 text-xs outline-none ${
          disabled
            ? "border-gray-200 bg-gray-100 text-gray-400"
            : "border-gray-300 bg-white"
        }`}
      />
    </div>
  );
}

/* DATE */
function DateField({
  label,
  defaultValue,
}: {
  label: string;
  defaultValue: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-gray-700">
        {label}
      </label>

      <input
        type="date"
        defaultValue={defaultValue}
        className="h-8 w-full rounded border border-gray-300 px-3 text-xs outline-none"
      />
    </div>
  );
}

/* SELECT */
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
        onChange={(e) => onChange(e.target.value)}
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