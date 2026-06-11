"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import ConfirmPopup from '@/components/ui/ConfirmPopup';
import PaymentModal from './PaymentModal';
import { Trophy, AppWindow, FileUp, Headphones, X } from 'lucide-react';

export default function SelectPackagePage() {
  const router = useRouter();
  
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ id: string; name: string; price: number } | null>(null);

  // State dinamis untuk menampung data dari Supabase
  const [packagesList, setPackagesList] = useState<any[]>([]);
  const [ownedCount, setOwnedCount] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDatabase = async () => {
      try {
        // 1. Ambil Data Master Paket dari Tabel 'packages'
        const { data: dbPackages, error: pkgError } = await supabase
          .from('packages')
          .select('*')
          .order('package_id', { ascending: true }); // Urutkan dari ID terkecil

        if (pkgError) throw pkgError;

        // Transformasi data database ke bentuk UI yang siap render beserta iconnya
        if (dbPackages) {
          const formattedPackages = dbPackages.map((dbPkg) => {
            const features = [
              { text: `Maksimal ${dbPkg.max_competitions} Jenis Lomba`, icon: <Trophy size={20} strokeWidth={1.5} className="text-[#1E62FF]" /> },
              { text: `Maksimal ${dbPkg.max_stages} Babak Lomba`, icon: <AppWindow size={20} strokeWidth={1.5} className="text-[#1E62FF]" /> },
            ];

            // Tentukan teks upload format sesuai string Enum di DB
            let uploadText = "Format Unggahan Bebas";
            if (dbPkg.upload_format === 'doc_img') uploadText = "Unggahan Dokumen & Gambar";
            if (dbPkg.upload_format === 'doc_img_vid') uploadText = "Unggahan Dokumen, Gambar & Tautan Video";
            features.push({ text: uploadText, icon: <FileUp size={20} strokeWidth={1.5} className="text-[#1E62FF]" /> });

            // Fitur khusus Mahakarya (Bisa dicek dari nama)
            if (dbPkg.package_name.toLowerCase() === 'mahakarya') {
              features.push({ text: "Prioritas Dukungan Teknis", icon: <Headphones size={20} strokeWidth={1.5} className="text-[#1E62FF]" /> });
            }

            return {
              id: dbPkg.package_id.toString(), // Jadikan string agar aman dilempar ke modal
              name: dbPkg.package_name,
              desc: dbPkg.description || `Pilihan paket ${dbPkg.package_name}`,
              price: Number(dbPkg.price), // Pastikan formatnya angka
              features: features,
              isIdeal: dbPkg.package_name.toLowerCase() === 'karya' // Hardcode penanda banner biru
            };
          });
          setPackagesList(formattedPackages);
        }

        // 2. Ambil Jumlah Kuota Paket Milik User dari Tabel 'package_payments'
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: payments, error: payError } = await supabase
            .from('package_payments')
            .select('package_id')
            .eq('organizer_id', user.id);

          if (!payError && payments) {
            const counts: Record<string, number> = {};
            // Hitung dinamis sesuai ID paket yang ada (misal ID 3, 4, 5)
            payments.forEach((row) => {
              const strId = row.package_id.toString();
              counts[strId] = (counts[strId] || 0) + 1;
            });
            setOwnedCount(counts);
          }
        }
      } catch (error) {
        console.error("Gagal mengambil data dari Supabase:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDatabase();
  }, []);

  const handleUsePackage = () => {
    router.push('/organizer/event/create/detail');
  };

  const handleOpenPayment = (pkg: { id: string; name: string; price: number }) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  const handlePaymentUploaded = () => {
    setIsModalOpen(false);
    setIsConfirmOpen(true);
    window.location.reload(); 
  };

  if (isLoading) {
    return <div className="w-full min-h-screen flex items-center justify-center text-gray-500">Memuat data paket...</div>;
  }

  return (
    <div className="w-full py-10 px-6 flex justify-center items-start min-h-[calc(100vh-100px)]">
      <div className="w-full max-w-[1280px] bg-white rounded-[24px] shadow-sm border border-gray-200 relative p-10 md:p-12 lg:p-14">
        
        <button 
          onClick={() => router.back()} 
          className="absolute top-8 right-8 text-gray-400 hover:text-gray-800 transition-colors"
        >
          <X size={28} strokeWidth={2} />
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 pr-12">
          <div>
            <h1 className="text-[32px] font-bold text-gray-900 mb-2">Pilihan Paket</h1>
            <p className="text-[16px] text-gray-500">Pilih/beli paket untuk membuat event baru</p>
          </div>
          
          {/* Lencana Kuota Sekarang Dirender Otomatis Sesuai Jumlah Paket di DB */}
          <div className="flex gap-4 mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0">
            {packagesList.map((pkg) => (
              <div key={`badge-${pkg.id}`} className="border border-blue-200 rounded-lg px-6 py-2.5 flex flex-col items-center justify-center min-w-[95px]">
                <span className="text-[12px] text-[#1E62FF] font-semibold mb-1 tracking-wide">{pkg.name}</span>
                <span className="text-3xl font-bold text-[#1E62FF] leading-none">
                  {ownedCount[pkg.id] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          
          {packagesList.map((pkg) => {
            const hasQuota = (ownedCount[pkg.id] || 0) > 0;
            const isIdeal = pkg.isIdeal;

            return (
              <div 
                key={pkg.id} 
                className={`bg-white rounded-[20px] p-8 lg:p-10 flex flex-col relative transition-all border ${
                  isIdeal ? 'border-[#1E62FF] ring-1 ring-[#1E62FF] shadow-lg shadow-blue-50' : 'border-gray-200'
                }`}
              >
                {isIdeal && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#1E62FF] text-white text-[11px] font-bold px-5 py-1.5 rounded-full uppercase tracking-widest z-10">
                    Pilihan Ideal
                  </div>
                )}

                <h3 className={`text-[24px] font-medium mb-2 ${isIdeal ? 'text-[#1E62FF]' : 'text-gray-800'}`}>
                  {pkg.name}
                </h3>
                <p className="text-[14px] text-gray-400 mb-8 h-10">{pkg.desc}</p>
                
                <p className="text-[40px] lg:text-[46px] font-normal text-[#1E62FF] mb-12 tracking-tight">
                  Rp {pkg.price.toLocaleString('id-ID')}
                </p>

                <ul className="space-y-6 mb-12 flex-1">
                  {pkg.features.map((feat: any, idx: number) => (
                    <li key={idx} className="flex items-start gap-4 text-[15px] text-gray-600">
                      <div className="shrink-0 mt-0.5">{feat.icon}</div>
                      <span className="leading-relaxed">{feat.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  {hasQuota ? (
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={handleUsePackage} 
                        className="bg-[#1E62FF] text-white rounded-xl py-3.5 text-[15px] font-bold hover:bg-blue-700 transition-colors shadow-sm"
                      >
                        Gunakan
                      </button>
                      <button 
                        onClick={() => handleOpenPayment(pkg)} 
                        className="bg-white text-[#1E62FF] border border-[#1E62FF] rounded-xl py-3.5 text-[15px] font-bold hover:bg-blue-50 transition-colors"
                      >
                        Beli Lagi
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleOpenPayment(pkg)} 
                      className="w-full bg-[#1E62FF] text-white rounded-xl py-3.5 text-[15px] font-bold hover:bg-blue-700 transition-colors shadow-sm"
                    >
                      Beli
                    </button>
                  )}
                </div>
              </div>
            );
          })}

        </div>
      </div>

      <PaymentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageData={selectedPackage}
        onUploadSuccess={handlePaymentUploaded}
      />

      {isConfirmOpen && (
        <ConfirmPopup
          isOpen={isConfirmOpen}
          title="Konfirmasi Pengiriman"
          message="Apakah Anda yakin ingin melanjutkan proses transaksi ini?"
          onConfirm={() => setIsConfirmOpen(false)}
          onCancel={() => setIsConfirmOpen(false)}
        />
      )}
    </div>
  );
}