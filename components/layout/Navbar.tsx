"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navClass = (href: string) =>
    pathname === href
      ? "border-b-2 border-[#1A73E8] pb-2 font-semibold text-[#1A73E8]"
      : "text-gray-500 hover:text-[#1A73E8]";

  return (
    <header className="fixed top-0 w-full bg-[#F4F4F4] shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <img src="/logo/arka_blue.png" className="w-20" />

        <div className="flex gap-8">
          <Link href="/" className={navClass("/")}>Beranda</Link>
          <Link href="/paket" className={navClass("/paket")}>Paket</Link>
          <Link href="/event" className={navClass("/event")}>Event</Link>
          <Link href="/kontak" className={navClass("/kontak")}>Kontak</Link>
        </div>

        <div className="flex gap-4">
          <Link href="/login" className="text-[#1A73E8]">Login</Link>
          <Link href="/register" className="bg-[#1A73E8] text-white px-4 py-2 rounded-lg">Register</Link>
        </div>
      </nav>
    </header>
  );
}