import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/logo/arka_blue.png" alt="ARKA" width={85} height={20} />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 font-inter text-sm">
          <Link href="/" className="text-primary font-medium">Beranda</Link>
          <Link href="/event" className="text-gray-600 hover:text-primary">Event</Link>
          <Link href="/paket" className="text-gray-600 hover:text-primary">Paket</Link>
          <Link href="/kontak" className="text-gray-600 hover:text-primary">Kontak</Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4 font-inter">
          <Link href="/login" className="text-primary text-sm">
            Login
          </Link>
          <Link
            href="/register"
            className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary-hover"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}