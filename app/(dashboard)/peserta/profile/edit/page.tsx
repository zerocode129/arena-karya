"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function EditProfilePage() {
    const [showToast, setShowToast] = useState(false);

    const handleSave = () => {
        setShowToast(true);

        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    return (
        <main className="min-h-screen bg-[#FFFFFF] text-[#2A2A2A]">
            {/* Toast */}
            {showToast && (
                <div className="fixed left-1/2 top-6 z-[999] -translate-x-1/2 rounded-2xl bg-[#1A73E8] px-6 py-4 text-sm font-medium text-white shadow-lg">
                    Perubahan telah disimpan
                </div>
            )}

            <div className="flex">
                {/* Sidebar */}
                <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[72px] flex-col items-center bg-[#F4F4F4] py-6 lg:flex">
                    <button className="mb-8">
                        <span className="material-symbols-outlined text-[32px] text-[#2A2A2A]">
                            menu
                        </span>
                    </button>

                    <div className="flex flex-col items-center gap-8">
                        <button>
                            <span className="material-symbols-outlined text-[32px] text-[#2A2A2A]">
                                home
                            </span>
                        </button>

                        <button>
                            <span className="material-symbols-outlined text-[28px] text-[#2A2A2A]">
                                flag
                            </span>
                        </button>
                    </div>
                </aside>

                <section className="flex-1 bg-[#F4F4F4] lg:ml-[65px]">
                    {/* Header */}
                    <header className="flex h-[72px] items-center bg-[#F4F4F4] px-6 lg:px-10">
                        <div className="flex items-center">
                            <Image
                                src="/logo/arena-karya-blue.png"
                                alt="Arena Karya"
                                width={102}
                                height={43}
                                className="h-auto w-auto"
                            />

                            <div className="google-sans ml-3 flex items-center gap-1 text-[20px] font-bold text-[#2A2A2A]">
                                <span className="material-symbols-outlined text-[26px]">
                                    keyboard_arrow_right
                                </span>

                                <span>Profile</span>

                                <span className="material-symbols-outlined text-[26px]">
                                    keyboard_arrow_right
                                </span>

                                <span>Edit Profile</span>
                            </div>
                        </div>
                    </header>

                    {/* Main Content */}
                    <div className="min-h-[calc(100vh-72px)] rounded-tl-[25px] bg-white px-4 py-6 md:px-8 lg:px-10">
                        
                          {/* Back Button */}
                        <Link
                            href="/peserta/profile"
                            className="mb-8 inline-flex items-center gap-2 rounded-xl bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                chevron_left
                            </span>

                            Kembali
                        </Link>
                        
                        <div className="mx-auto flex w-full max-w-[800px] flex-col gap-6">

                        <div className="rounded-[25px] border border-gray-200 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                            {/* Header Card 1 */}
                            <div className="mb-6">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[20px] text-[#2A2A2A]">
                                        text_fields
                                    </span>

                                    <h2 className="google-sans text-[16px] font-bold">
                                        Informasi Dasar
                                    </h2>
                                </div>

                                <p className="mt-1 text-[15px] text-[#777777]">
                                    Informasi utama akun peserta.
                                </p>
                            </div>

                            {/* Profile Image */}
                            <div className="mb-10 flex flex-col items-start">
                                <div className="h-[170px] w-[170px] overflow-hidden rounded-[24px] bg-[#D9D9D9]">
                                    <img
                                        src="https://placehold.co/300x300"
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <button className="mt-4 rounded-2xl border border-gray-200 px-5 py-3 text-sm font-medium transition hover:bg-gray-50">
                                    Upload Foto
                                </button>
                            </div>

                            {/* Form */}
                            <div className="grid gap-6">
                                {/* Nama Lengkap */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Nama Lengkap
                                    </label>

                                    <input
                                        type="text"
                                        defaultValue="Yosan Sonjayas the Demon Lord"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        defaultValue="yosansonjayas@gmail.com"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Nomor Telepon */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Nomor Telepon
                                    </label>

                                    <input
                                        type="text"
                                        defaultValue="(+62) 666-666-666"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* CARD 2 */}
                        <div className="rounded-[25px] border border-gray-200 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                            {/* Header Card 2 */}
                            <div className="mb-6">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[20px] text-[#2A2A2A]">
                                        person
                                    </span>

                                    <h2 className="google-sans text-[16px] font-bold">
                                        Biodata Peserta
                                    </h2>
                                </div>

                                <p className="mt-1 text-[15px] text-[#777777]">
                                    Data pribadi dan informasi pendidikan peserta.
                                </p>
                            </div>

                            <div className="grid gap-6">
                                {/* Tempat Lahir */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Tempat Lahir
                                    </label>

                                    <input
                                        type="text"
                                        defaultValue="Sundawa"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Tanggal Lahir */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Tanggal Lahir
                                    </label>

                                    <input
                                        type="date"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Jenjang Pendidikan */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Jenjang Pendidikan
                                    </label>

                                    <select className="h-[54px] w-full rounded-2xl border border-gray-200 bg-white px-5 outline-none transition focus:border-[#1A73E8]">
                                        <option>Umum</option>
                                        <option>SMA / SMK</option>
                                        <option>Mahasiswa</option>
                                        <option>Professional</option>
                                    </select>
                                </div>

                                {/* Nama Instansi */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Nama Instansi
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="-"
                                        className="h-[54px] w-full rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Alamat Instansi */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Alamat Instansi
                                    </label>

                                    <textarea
                                        rows={4}
                                        placeholder="-"
                                        className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#1A73E8]"
                                    />
                                </div>

                                {/* Provinsi */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Provinsi
                                    </label>

                                    <select className="h-[54px] w-full rounded-2xl border border-gray-200 bg-white px-5 outline-none transition focus:border-[#1A73E8]">
                                        <option>Jawa Tengah</option>
                                        <option>Jawa Barat</option>
                                        <option>DKI Jakarta</option>
                                        <option>Jawa Timur</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        
                        {/* Action Buttons */}
                        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-end">
                            <Link
                                href="/peserta/profile"
                                className="rounded-2xl border border-gray-200 px-8 py-3 text-center font-medium transition hover:bg-gray-50"
                            >
                                Batal
                            </Link>

                            <button
                                onClick={handleSave}
                                className="rounded-2xl bg-[#1A73E8] px-8 py-3 font-medium text-white transition hover:bg-blue-700"
                            >
                                Simpan Perubahan
                            </button>
                        </div>
                    </div>
                    </div>
                </section>
            </div>
        </main>
    );
}