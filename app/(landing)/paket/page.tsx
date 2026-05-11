import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Pilihan Paket | Arena Karya",
  description: "Pilih paket Arena Karya yang sesuai skala event Anda",
};

interface Package {
  package_id: number;
  package_name: string;
  price: number;
  max_competitions: number;
  max_stages: number;
  upload_format: string;
  description: string;
  is_active: boolean;
}

async function getPackages(): Promise<Package[]> {
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_active", true)
    .order("price", { ascending: true })

  if (error) {
    console.error("Error fetching packages:", error);
    return [];
  }

  return data || [];
}

export default async function PaketPage() {
  const packages = await getPackages();

  return (
    <div className="min-h-screen font-inter" style={{ backgroundColor: "#EEF2FF" }}>
      {/* Hero Section */}
      <section className="text-center px-6 pt-20 pb-12">
        <h1
          className="font-bold font-plex text-[#2A2A2A]"
          style={{ fontSize: "clamp(32px, 5vw, 60px)", lineHeight: 1.1, margin: 0 }}
        >
          Pilihan Paket
        </h1>
        <p
          className="font-medium font-inter text-[#2A2A2A]"
          style={{ fontSize: "clamp(18px, 3vw, 32px)", marginTop: "16px", lineHeight: 1.3 }}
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
            key={pkg.package_id}
            className="group flex flex-col rounded-[24px] w-full md:w-[320px] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 bg-[#FFFFFF] hover:bg-[#1A73E8]"
            style={{ padding: "40px 32px" }}
          >
            {/* Nama Paket */}
            <h2
              className="text-center font-bold font-plex transition-colors duration-300 text-[#2A2A2A] group-hover:text-white"
              style={{ fontSize: "36px", margin: 0 }}
            >
              {pkg.package_name}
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
              Rp {Number(pkg.price).toLocaleString("id-ID")}
            </p>

            {/* Benefits */}
            <ul className="flex-1 flex flex-col space-y-5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li className="flex items-center gap-3 font-semibold font-inter transition-colors duration-300 text-[#2A2A2A] group-hover:text-white">
                🏆 Maksimal {pkg.max_competitions} Jenis Lomba
              </li>
              <li className="flex items-center gap-3 font-semibold font-inter transition-colors duration-300 text-[#2A2A2A] group-hover:text-white">
                ⚙️ Maksimal {pkg.max_stages} Tahapan
              </li>
              <li className="flex items-center gap-3 font-semibold font-inter transition-colors duration-300 text-[#2A2A2A] group-hover:text-white">
                📄 {pkg.upload_format}
              </li>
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