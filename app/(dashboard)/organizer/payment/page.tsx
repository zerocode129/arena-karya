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
    <main className="min-h-screen bg-white">
      <div className="text-xl font-semibold text-center text-gray-800">
        Halaman Penyelenggara
      </div>
    </main>
  );
}