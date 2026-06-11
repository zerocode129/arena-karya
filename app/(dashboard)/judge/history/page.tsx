"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function JudgeHistoryPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white">
      <div className="text-xl font-semibold text-center text-gray-800">
        Halaman Juri
      </div>
    </main>
  );
}