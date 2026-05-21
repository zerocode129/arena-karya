"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname.startsWith(href);

    return isActive
      ? "border-b-2 border-[#1A73E8] pb-2 font-semibold text-[#1A73E8]"
      : "text-gray-500 hover:text-[#1A73E8]";
  };

  return (
    <header className="fixed top-0 z-99 w-full bg-[#F2F6FF] shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Image
          src="/logo/arka_blue.png"
          alt="logo"
          width={80}
          height={40}
        />

        {/* Menu */}
        <div className="flex items-center gap-8">
          <Link href="/" className={navClass("/")}>Beranda</Link>
          <Link href="/package" className={navClass("/package")}>Paket</Link>
          <Link href="/event" className={navClass("/event")}>Event</Link>
          <Link href="/contact" className={navClass("/contact")}>Kontak</Link>
        </div>

        {/* Auth */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-[#1A73E8] font-medium">
            Login
          </Link>
          <Link
            href="/register"
            className="bg-[#1A73E8] text-white px-4 py-2 rounded-lg flex items-center justify-center"
          >
            Register
          </Link>
        </div>

      </nav>
    </header>
  );
}