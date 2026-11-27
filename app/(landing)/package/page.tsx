"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import { supabase } from "@/lib/supabase";
import { Trophy, Flag, FileUp, Headphones, ChevronRight } from "lucide-react";

const iconMap = {
  trophy: Trophy,
  settings: Flag,
  file: FileUp,
  user: Headphones,
};

const formatAngka = (angka: number) => {
  return new Intl.NumberFormat("id-ID").format(angka);
};

export default function PackagePage() {
  const router = useRouter();
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      const { data: dbPackages, error } = await supabase
        .from("packages")
        .select("*")
        .order("price", { ascending: true })
        .eq("is_active", true);

      if (error) {
        console.error("Error fetching packages:", error);
        setLoading(false);
        return;
      }

      const transformed = dbPackages.map((pkg) => {
        let uploadText = "Format Unggahan Bebas";
        if (pkg.upload_format === "doc_img") uploadText = "Unggahan Dokumen & Gambar";
        else if (pkg.upload_format === "doc_img_vid") uploadText = "Unggahan Dokumen, Gambar & Tautan Video";

        const benefits = [
          { icon: "trophy", text: `Maksimal ${pkg.max_competitions} Jenis Lomba` },
          { icon: "settings", text: pkg.max_stages ? `Maksimal ${pkg.max_stages} Tahapan Lomba` : "Kustomisasi Tahapan Bebas" },
          { icon: "file", text: uploadText },
        ];

        if (pkg.package_name.toLowerCase() === "mahakarya") {
          benefits.push({ icon: "user", text: "Prioritas Dukungan Teknis" });
        }

        return {
          name: pkg.package_name,
          description: pkg.description || `Pilihan paket ${pkg.package_name}`,
          price: pkg.price,
          benefits,
          isIdeal: pkg.package_name.toLowerCase() === "karya"
        };
      });

      setPackages(transformed);
      setLoading(false);
    };

    fetchPackages();
  }, []);

  const handleBuyPackage = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const role = session?.user?.user_metadata?.role || "";
      
      if (role === "organizer") {
        router.push("/organizer/event/create/package");
      } else {
        router.push("/login");
      }
    } catch (err) {
      console.error("Gagal memeriksa sesi auth:", err);
      router.push("/login");
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Memuat data paket...</div>;
  }

  if (packages.length === 0) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Gagal memuat data paket.</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      <section className="relative bg-[#0F2B5C] text-center pt-32 pb-20 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2B5C]/90 via-[#0F2B5C]/75 to-[#F8FAFC]"></div>
        
        {/* Main Content inside Banner */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-blue-300 uppercase mb-4 bg-blue-900/40 px-4 py-1.5 rounded-full border border-blue-800/30">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">Pilihan Paket</span>
          </div>
          
          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-md">
            Pilihan Paket
          </h1>
          
          <p className="text-slate-300 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
            Pilih Paket Arena Karya yang Sesuai Skala <br className="hidden md:block" /> Event Anda
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
          {packages.map((pkg) => (
            <div 
              key={pkg.name} 
              className={pkg.isIdeal 
                ? 'group relative bg-white text-slate-800 rounded-3xl p-8 lg:p-10 flex flex-col border-2 border-[#1A73E8] transition-all duration-300 ease-out shadow-[0_20px_45px_rgba(26,115,232,0.12)] hover:shadow-[0_24px_50px_rgba(26,115,232,0.2)] hover:-translate-y-2 lg:scale-105 z-10' 
                : 'group relative bg-white text-slate-800 rounded-3xl p-8 lg:p-10 flex flex-col border border-slate-100 transition-all duration-300 ease-out shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-slate-200 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-2'
              }
            >
              {pkg.isIdeal && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#1A73E8] to-[#1E62FF] text-white text-[11px] font-extrabold px-6 py-1.5 rounded-full uppercase tracking-widest z-10 shadow-lg shadow-blue-500/20">
                  Pilihan Ideal
                </div>
              )}

              <h2 className={`text-2xl font-bold mb-2 text-center tracking-tight ${pkg.isIdeal ? 'text-[#1A73E8]' : 'text-slate-800'}`}>
                {pkg.name}
              </h2>
              
              <p className="text-sm text-slate-500 mb-8 h-12 leading-relaxed text-center">
                {pkg.description}
              </p>

              {/* Divider */}
              <div className="w-full h-[1px] bg-slate-100 mb-8"></div>
              
              <div className="mb-8 text-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mulai dari</span>
                <p className="text-[36px] lg:text-[40px] font-extrabold text-slate-800 tracking-tight mt-1 flex items-start justify-center">
                  <span className="text-xl text-slate-400 font-medium mr-1 mt-1.5">Rp</span>
                  {formatAngka(pkg.price)}
                </p>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] bg-slate-100 mb-8"></div>

              <ul className="space-y-5 mb-10 flex-1">
                {pkg.benefits.map((benefit: any, i: number) => {
                  const Icon = iconMap[benefit.icon as keyof typeof iconMap];
                  return (
                    <li key={i} className="flex items-start gap-4 text-[15px] text-slate-600">
                      <div className="shrink-0 mt-0.5 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300 bg-blue-50 text-[#1A73E8]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="leading-relaxed font-medium">{benefit.text}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto">
                <button 
                  onClick={handleBuyPackage}
                  className={`w-full py-4 text-[15px] font-bold rounded-xl transition-all duration-300 active:scale-95 ${
                    pkg.isIdeal 
                      ? 'bg-[#1A73E8] hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0' 
                      : 'bg-slate-50 hover:bg-[#1A73E8] hover:text-white text-slate-700 font-bold border border-slate-200 hover:border-[#1A73E8] hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  Beli Paket
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}