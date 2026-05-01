import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 w-full">
      <div className="bg-primary text-white rounded-t-3xl px-8 py-12 font-inter">
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          
          {/* Logo + alamat */}
          <div>
            <Image src="/logo/arena_karya_white.png" alt="ARKA" width={240} height={92} />
            <p className="mt-4 text-l leading-relaxed opacity-90">
              Jl. Prof. Soedarto, Tembalang, Kec. Tembalang, Kota Semarang,
              Jawa Tengah 50275
            </p>
          </div>

          {/* Beranda */}
          <div>
            <h3 className="font-semibold mb-3">Beranda</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link href="#">Mulai</Link></li>
              <li><Link href="#">Tentang</Link></li>
              <li><Link href="#">Peran</Link></li>
              <li><Link href="#">Manfaat</Link></li>
            </ul>
          </div>

          {/* Paket */}
          <div>
            <h3 className="font-semibold mb-3">Paket</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link href="#">Harga</Link></li>
              <li><Link href="#">Beli Paket</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-semibold mb-3">Kontak</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link href="#">Email</Link></li>
              <li><Link href="#">Lokasi</Link></li>
              <li><Link href="#">Whatsapp</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/30 my-8"></div>

        {/* Copyright */}
        <p className="text-center text-sm opacity-80">
          © 2026 Arena Karya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}