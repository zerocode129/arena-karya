"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Home, Flag, History, Trophy, User, ChevronRight } from "lucide-react";
import React from "react";

export default function ParticipantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Daftar Menu Sidebar
  const menuItems = [
    { name: "Dashboard", path: "/peserta/beranda", icon: Home },
    { name: "Lomba yang Diikuti", path: "/peserta/lomba", icon: Flag },
    { name: "Riwayat Lomba", path: "/peserta/riwayat-lomba", icon: History },
    { name: "Penghargaan", path: "/peserta/penghargaan", icon: Trophy },
    { name: "Profile", path: "/peserta/profil", icon: User },
  ];

  // Logika Pemisah Variant Header & Breadcrumb
  const isMainHeader = pathname === "/" || menuItems.some((item) => item.path === pathname);
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs = segments
    .slice(2)
    .map((path) => path.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()));
 

  return (
        <div className="flex h-screen w-full overflow-hidden">
          
          {/* ================= SIDEBAR ================= */}
          <aside className="w-[260px] h-full bg-default-white border-r border-padded-white flex flex-col shrink-0">
            {/* Logo */}
            <div className="p-6">
            <Image
                src="/logo/arena-karya-blue.png"
                alt="Logo Arena Karya"
                width={153}
                height={60}
                priority
                className="h-auto w-auto"
            />
            </div>

            {/* Menu Title */}
            <div className="px-6 mb-2">
              <h3 className="text-[12px] font-semibold text-default-gray uppercase tracking-wider">
                Menu Peserta
              </h3>
            </div>

            {/* Navigasi */}
            <nav className="flex-1 px-4 space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.path;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-primary bg-white border border-padded-white"
                        : "text-default-gray hover:bg-default-white"
                    }`}
                  >
                    <Icon
                      size={20}
                      className={isActive ? "text-primary" : "text-default-gray"}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* ================= AREA KANAN ================= */}
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            
            {/* ================= HEADER ================= */}
            <header className="h-[88px] w-full bg-white border-b border-padded-white px-8 flex items-center justify-between shrink-0">
              {/* Bagian Kiri Header */}
              <div>
                {isMainHeader ? (
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm text-gray-500 mb-0.5">Selamat Datang !</span>
                    <h2 className="text-xl font-bold text-gray-900">
                      Alif Octavius - SD
                    </h2>
                  </div>
                ) : (
                  <div className="flex items-center text-lg font-bold text-gray-700">
                    {breadcrumbs.map((crumb, index, arr) => (
                      <React.Fragment key={index}>
                        <span>{crumb}</span>
                        {index < arr.length - 1 && (
                          <ChevronRight className="mx-2 text-gray-400" size={20} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              {/* Bagian Kanan Header (Foto Profil) */}
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 shrink-0 relative">
                <Image
                  src="/images/default-avatar.png"
                  alt="Profile"
                  width={50}
                  height={50}
                  className="object-cover w-full h-full"
                />
              </div>
            </header>

            {/* ================= KONTEN HALAMAN ================= */}
            <main className="flex-1 overflow-y-auto p-8">
              {children}
            </main>

          </div>
        </div>
  );
}