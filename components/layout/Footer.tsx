export default function Footer() {
  return (
    <footer className="bg-[#1A73E8] text-white px-10 py-12 mt-20">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-5 gap-10">  

        <div>
          <img src="/logo/arena_karya_white.png" className="w-40 mb-4" />
          <p className="text-sm">
            Jl. Prof. Soedarto, Tembalang, Kota Semarang, Jawa Tengah 50275
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Beranda</h3>
          <p>Mulai</p>
          <p>Tentang</p>
          <p>Peran</p>
          <p>Manfaat</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Paket</h3>
          <p>Harga</p>
          <p>Beli Paket</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Event</h3>
          <p>Buat Event</p>
          <p>Event Berlangsung</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Kontak</h3>
          <p>Email</p>
          <p>Lokasi</p>
          <p>Whatsapp</p>
      </div>

      </div>

      <div className="text-center mt-10 border-t pt-5 text-sm">
        © 2026 Arena Karya. All rights reserved.
      </div>
    </footer>
  );
}