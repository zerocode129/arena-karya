"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase"; // Menggunakan instance library supabase lokal kamu
import DashboardBannerHeader from "@/components/ui/DashboardBannerHeader";
import { LayoutDashboard, LogOut } from "lucide-react";
import EventCard from "./EventCard";

interface DashboardClientProps {
  stats: {
    totalEvent: number;
    totalPeserta: number;
    activeEvent: number;
    draftEvent: number;
  };
  latestEvents: any[];
}

export default function DashboardClient({ stats, latestEvents }: DashboardClientProps) {
  const router = useRouter();
  const [userName, setUserName] = useState("Penyelenggara");
  const [organizationName, setOrganizationName] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data, error } = await supabase
          .from("profiles")
          .select(`
            username,
            organizers (
              organization_name
            )
          `)
          .eq("id", user.id)
          .single();

        if (data && !error) {
          setUserName(data.username || "Penyelenggara");
          const organizer = Array.isArray(data.organizers) ? data.organizers[0] : data.organizers;
          setOrganizationName(organizer?.organization_name || "");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  // Mempertahankan fungsi handleLogout bawaan asli kamu
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    
    if (!error) {
      router.push("/login");
      router.refresh();
    } else {
      alert("Gagal logout: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      
      {/* Banner full-width */}
      <div className="mb-6">
        <DashboardBannerHeader
          icon={<LayoutDashboard className="h-6 w-6 text-white" />}
          title="Dashboard"
          subtitle="Buka Beranda Anda untuk melihat overview event Anda"
          showSearchFilter={false}
        />
      </div>

      {/* Tugas Poin 2: Baris 4 Card Ringkasan Statistik Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Card Total Event */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold bg-blue-50 text-blue-600">🏆</div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Event</p>
            <h3 className="text-2xl font-bold text-gray-800 my-0.5">{stats.totalEvent}</h3>
            <p className="text-[11px] text-gray-400 truncate">Semua Event yang dibuat</p>
          </div>
        </div>

        {/* Card Total Peserta */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold bg-purple-50 text-purple-600">👥</div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Peserta</p>
            <h3 className="text-2xl font-bold text-gray-800 my-0.5">{stats.totalPeserta}</h3>
            <p className="text-[11px] text-gray-400 truncate">Total Peserta yang sudah Terdaftar</p>
          </div>
        </div>

        {/* Card Event Berjalan */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold bg-green-50 text-green-600">▶️</div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Event Berjalan</p>
            <h3 className="text-2xl font-bold text-gray-800 my-0.5">{stats.activeEvent}</h3>
            <p className="text-[11px] text-gray-400 truncate">Sedang Berlangsung</p>
          </div>
        </div>

        {/* Card Event Draft */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold bg-amber-50 text-amber-600">📄</div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Event Draft</p>
            <h3 className="text-2xl font-bold text-gray-800 my-0.5">{stats.draftEvent}</h3>
            <p className="text-[11px] text-gray-400 truncate">Event dalam draft</p>
          </div>
        </div>
      </div>

      {/* Kontainer Utama Event */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 font-plex">Event Yang Sedang Kamu Kelola</h3>
            <p className="text-xs text-gray-500">Kelola dan Pantau semua Event yang anda Selenggarakan</p>
          </div>
          
          {/* Tugas Poin 6: Tombol Buat Event Baru */}
          <Link 
            href="/organizer/event"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all inline-flex items-center gap-2 self-start sm:self-auto shadow"
          >
            <span className="text-base font-bold">+</span>
            <span>Buat Event Baru</span>
          </Link>
        </div>

        {/* Tugas Poin 4: Grid pembatas hanya 4 Card Event teratas */}
        {latestEvents.length === 0 ? (
          <div className="text-center py-12 text-sm text-gray-400 border border-dashed rounded-xl">
            Belum ada event berstatus active atau draft.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {latestEvents.map((event: any) => (
              <EventCard key={event.event_id} event={event} />
            ))}
          </div>
        )}

        {/* Tugas Poin 5: Tombol Lihat Semua Event */}
        <div className="flex justify-center pt-6 border-t border-gray-100">
          <Link
            href="/organizer/event"
            className="border border-gray-200 text-blue-600 hover:bg-gray-50 text-sm font-medium px-6 py-2.5 rounded-lg transition-all inline-flex items-center gap-2"
          >
            Lihat Semua Event <span className="font-bold">→</span>
          </Link>
        </div>
      </div>

    </div>
  );
}