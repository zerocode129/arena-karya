import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pilihan Paket | Arena Karya",
  description: "Pilih paket Arena Karya yang sesuai skala event Anda",
};

// 1. Interface untuk Ikon
interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

// 2. Komponen Ikon SVG (Garis Tebal / Solid Outline)
const IconTrophy = ({ className, style }: IconProps) => (
  <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

const IconSettings = ({ className, style }: IconProps) => (
  <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const IconFile = ({ className, style }: IconProps) => (
  <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const IconUser = ({ className, style }: IconProps) => (
  <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const iconMap = {
  trophy: IconTrophy,
  settings: IconSettings,
  file: IconFile,
  user: IconUser,
};

// 3. Data Paket (Kita tidak butuh highlight manual lagi karena otomatis saat kursor diarahkan)
const packages = [
  {
    name: "Karsa",
    description: "Cocok untuk lomba skala kecil",
    price: "Rp 100.000",
    benefits: [
      { icon: "trophy", text: "Maksimal 3 Jenis Lomba" },
      { icon: "settings", text: "Maksimal 2 Tahapan" },
      { icon: "file", text: "Unggahan Dokumen & Gambar" },
    ],
  },
  {
    name: "Karya",
    description: "Pilihan ideal untuk event fakultas",
    price: "Rp 250.000",
    benefits: [
      { icon: "trophy", text: "Maksimal 7 Jenis Lomba" },
      { icon: "settings", text: "Maksimal 4 Tahapan Lomba" },
      { icon: "file", text: "Unggahan Dokumen, Gambar & Tautan Video" },
    ],
  },
  {
    name: "Mahakarya",
    description: "Solusi penuh untuk event lintas negara",
    price: "Rp 350.000",
    benefits: [
      { icon: "trophy", text: "Maksimal 10 Jenis Lomba" },
      { icon: "settings", text: "Kustomisasi Tahapan Bebas" },
      { icon: "file", text: "Format Unggahan Bebas" },
      { icon: "user", text: "Prioritas Dukungan Teknis" },
    ],
  },
];

export default function PaketPage() {
  return (
    <div className="min-h-screen font-inter" style={{ backgroundColor: "#EEF2FF" }}>
      {/* Hero Section */}
      <section className="text-center px-6 pt-20 pb-12">
        <h1
          className="font-bold font-plex text-[#2A2A2A]"
          style={{
            fontSize: "clamp(32px, 5vw, 60px)",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Pilihan Paket
        </h1>
        <p
          className="font-medium font-inter text-[#2A2A2A]"
          style={{
            fontSize: "clamp(18px, 3vw, 32px)",
            marginTop: "16px",
            lineHeight: 1.3,
          }}
        >
          Pilih Paket Arena Karya yang Sesuai Skala
          <br className="hidden md:block" />
          Event Anda
        </p>
      </section>

      {/* Cards Section */}
      <section className="flex justify-center items-stretch flex-wrap gap-8 px-6 pb-24 max-w-7xl mx-auto">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            // "group" digunakan di sini agar semua isi di dalamnya bereaksi jika kursor menyentuh kotak ini
            className="group flex flex-col rounded-[24px] w-full md:w-[320px] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 bg-[#FFFFFF] hover:bg-[#1A73E8]"
            style={{ padding: "40px 32px" }}
          >
            {/* Nama Paket */}
            <h2
              className="text-center font-bold font-plex transition-colors duration-300 text-[#2A2A2A] group-hover:text-white"
              style={{ fontSize: "36px", margin: 0 }}
            >
              {pkg.name}
            </h2>

            {/* Deskripsi */}
            <p
              className="text-center font-medium font-inter transition-colors duration-300 text-[#777777] group-hover:text-white"
              style={{ fontSize: "16px", marginTop: "12px", minHeight: "48px" }}
            >
              {pkg.description}
            </p>

            {/* Harga */}
            <p
              className="font-bold font-inter text-center transition-colors duration-300 text-[#1A73E8] group-hover:text-white"
              style={{ fontSize: "40px", margin: "32px 0", lineHeight: 1 }}
            >
              {pkg.price}
            </p>

            {/* Benefits List */}
            <ul className="flex-1 flex flex-col space-y-5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {pkg.benefits.map((benefit, i) => {
                const Icon = iconMap[benefit.icon as keyof typeof iconMap];
                return (
                  <li
                    key={i}
                    className="flex items-center gap-3 font-semibold font-inter transition-colors duration-300 text-[#2A2A2A] group-hover:text-white"
                    style={{ fontSize: "15px" }}
                  >
                    <Icon
                      className="flex-shrink-0 transition-colors duration-300 text-[#000000] group-hover:text-white"
                    />
                    <span>{benefit.text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Tombol Beli */}
            <div className="mt-10 flex justify-center">
              <button
                className="transition-all duration-300 active:scale-95 shadow-md bg-[#1A73E8] group-hover:bg-[#E7A900] text-white"
                style={{
                  width: "100%",
                  height: "54px",
                  borderRadius: "100px",
                  border: "none",
                  fontFamily: "var(--font-plex)",
                  fontWeight: 700,
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                Beli
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}