"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function OrganizerHomePage() {
  const router = useRouter();

  const handleLogout = async () => {
    // Menghapus sesi / cookies di Supabase
    const { error } = await supabase.auth.signOut();
    
    if (!error) {
      router.push("/login");
      router.refresh();
    } else {
      alert("Gagal logout: " + error.message);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 bg-gray-50">
      <div className="text-xl font-semibold text-center text-gray-800">
        Halaman Peserta
      </div>
      
      {/* Tombol Logout */}
      <button 
        onClick={handleLogout}
        className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
      >
        Logout
      </button>
    </main>
  );
}