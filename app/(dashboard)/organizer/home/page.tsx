"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import DashboardClient from "./_components/DashboardClient";

export default function OrganizerHomePage() {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState({
    stats: { totalEvent: 0, totalPeserta: 0, activeEvent: 0, draftEvent: 0 },
    latestEvents: [] as any[],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrganizerDashboardData = async () => {
      try {
        setIsLoading(true);

        // Ambil user yang sedang login
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          router.push("/login");
          return;
        }

        // Cari organizer_id dari user login
        const { data: organizer, error: orgError } = await supabase
          .from("organizers")
          .select("organizer_id")
          .eq("profile_id", user.id)
          .single();

        if (orgError || !organizer) {
          console.error("Gagal mendapatkan profile organizer:", orgError);
          setDashboardData({
            stats: { totalEvent: 0, totalPeserta: 0, activeEvent: 0, draftEvent: 0 },
            latestEvents: [],
          });
          setIsLoading(false);
          return;
        }

        const currentOrganizerId = organizer.organizer_id;

        // Ambil data events milik penyelenggara terpilih
        const { data: events } = await supabase
          .from("events")
          .select("*")
          .eq("organizer_id", currentOrganizerId)
          .order("created_at", { ascending: false });

        const safeEvents = events || [];

        const totalEvent = safeEvents.length;
        const activeEvent = safeEvents.filter((e) => e.status === "active").length;
        const draftEvent = safeEvents.filter((e) => e.status === "draft").length;

        // Ambil total pendaftar spesifik organizer
        const { count: totalPesertaCount } = await supabase
          .from("registered_participants")
          .select("*", { count: "exact", head: true })
          .eq("organizer_id", currentOrganizerId);

        // Batasi 4 data terbaru dengan status active & draft
        const filteredLatestEvents = safeEvents
          .filter((e) => e.status === "active" || e.status === "draft")
          .slice(0, 4);

        setDashboardData({
          stats: {
            totalEvent,
            totalPeserta: totalPesertaCount || 0,
            activeEvent,
            draftEvent,
          },
          latestEvents: filteredLatestEvents,
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrganizerDashboardData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data dashboard...</p>
        </div>
      </div>
    );
  }

  // Masukkan data ke komponen Client yang mengurusi interaksi UI & fungsi logout
  return <DashboardClient stats={dashboardData.stats} latestEvents={dashboardData.latestEvents} />;
}