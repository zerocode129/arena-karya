"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function EventCard({ event }: { event: any }) {
  const statusColors = {
    active: "bg-green-100 text-green-700",
    draft: "bg-amber-100 text-amber-700",
    queue: "bg-blue-100 text-blue-700",
    end: "bg-gray-100 text-gray-700",
    cancelled: "bg-red-100 text-red-700",
  };

  // Validasi image path - ensure it starts with / or is absolute URL
  const getPosterPath = (poster: string | null | undefined) => {
    if (!poster) return "/images/alea_ecta_est.png";
    if (poster.startsWith("/") || poster.startsWith("http")) return poster;
    return `/images/${poster}`; // Assume it's in /images folder
  };

  const defaultPoster = "/images/alea_ecta_est.png";
  const [posterSrc, setPosterSrc] = useState<string>(getPosterPath(event.poster));

  useEffect(() => {
    let active = true;
    const checkImage = async () => {
      try {
        const res = await fetch(posterSrc, { method: "HEAD" });
        if (!active) return;
        if (!res.ok) {
          setPosterSrc(defaultPoster);
        } else {
          const contentType = res.headers.get("content-type") || "";
          if (!contentType.startsWith("image/")) {
            setPosterSrc(defaultPoster);
          }
        }
      } catch (err) {
        if (active) setPosterSrc(defaultPoster);
      }
    };

    checkImage();
    return () => { active = false };
  }, [event.poster]);

  useEffect(() => {
    setPosterSrc(getPosterPath(event.poster));
  }, [event.poster]);

  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all">
      {/* Image Container */}
      <div className="relative w-full h-55 overflow-hidden rounded-lg">
        <Image
          src={posterSrc}
          alt={event.event_name}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        {/* Title & Package Badge Row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="font-bold text-gray-800 line-clamp-2 text-base flex-1">
            {event.event_name}
          </h4>
          <span className="text-xs px-3 py-1 rounded-lg font-bold bg-yellow-300 text-gray-800 whitespace-nowrap shrink-0">
            {event.package_name || "MAHAKARYA"}
          </span>
        </div>

        {/* Status Display */}
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs text-gray-600">Status :</span>
          <span className={`text-xs px-3 py-1 rounded-lg font-semibold ${
            event.status === 'active' 
              ? 'bg-green-200 text-green-700' 
              : 'bg-amber-200 text-amber-700'
          }`}>
            {event.status === 'active' ? 'Aktif' : 'Draft'}
          </span>
        </div>

        {/* Divider */}
        <hr className="border-gray-100 my-1" />

        {/* Info Items - Vertical List */}
        <div className="space-y-3 flex-1 mt-3">
          {/* Waktu Pelaksanaan */}
          <div className="flex gap-3">
            <span className="text-lg shrink-0">🕐</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Waktu Pelaksanaan</p>
              <p className="text-xs text-gray-700 font-semibold">{event.start_date?.split(' ').slice(0, 2).join(' ') || "---"} - {event.end_date?.split(' ').slice(0, 2).join(' ') || "---"}</p>
            </div>
          </div>
          
          {/* Lokasi */}
          <div className="flex gap-3">
            <span className="text-lg shrink-0">📍</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Lokasi</p>
              <p className="text-xs text-gray-700 font-semibold">{event.location || "Online"}</p>
            </div>
          </div>
          
          {/* Multi Lomba */}
          <div className="flex gap-3">
            <span className="text-lg shrink-0">🏆</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Multi Lomba</p>
              <p className="text-xs text-gray-700 font-semibold">{event.allow_multi_comp ? "Diperbolehkan" : "Satu Kompetisi"}</p>
            </div>
          </div>

          {/* Lomba Tersedia */}
          <div className="flex gap-3">
            <span className="text-lg shrink-0">🎮</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium">Lomba Tersedia</p>
              <p className="text-xs text-gray-700 font-semibold">{event.competition_count || 0} Jenis Lomba</p>
            </div>
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="p-4 border-t border-gray-100">
        <Link
          href={`/event/${event.event_id}`}
          className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-all block"
        >
          Kelola Event
        </Link>
      </div>
    </div>
  );
}