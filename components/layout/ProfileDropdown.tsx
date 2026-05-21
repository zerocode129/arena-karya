"use client";

import React from 'react';
import { User, LogOut } from 'lucide-react';

export default function ProfileDropdown() {
  return (
    // Wrapper relatif ini biasanya menempel di container foto profil di Header
    <div className="relative inline-block mt-8 ml-8"> {/* mt-8 ml-8 hanya untuk demo jarak */}
      
      {/* Segitiga panah penunjuk (Tooltip Arrow) */}
      <div className="absolute -top-2 right-6 w-4 h-4 bg-white border-t border-l border-gray-200 transform rotate-45 z-10"></div>

      {/* Main Card Pop-up */}
      <div className="relative w-64 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-200 overflow-hidden z-20 flex flex-col font-sans text-foreground">
        
        {/* Section 1: User Info */}
        <div className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 bg-gray-100 flex-shrink-0">
            {/* Ganti dengan <Image /> Next.js nanti */}
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <h3 className="text-lg font-semibold truncate">Alif Octavius</h3>
            <p className="text-sm font-plex text-default-gray truncate mt-0.5">akualif@gmail.com</p>
          </div>
        </div>

        <hr className="border-t border-gray-100 mx-2" />

        {/* Section 2: Profile Button */}
        <button className="flex items-center gap-3 w-full px-5 py-3.5 hover:bg-gray-50 transition-colors text-left">
          <User className="w-5 h-5 text-foreground stroke-[2.5]" />
          <span className="text-base font-medium">Profile</span>
        </button>

        <hr className="border-t border-gray-100 mx-2" />

        {/* Section 3: Logout Button */}
        <button className="flex items-center gap-3 w-full px-5 py-3.5 hover:bg-red-50 transition-colors text-left group">
          {/* Menggunakan warna merah (Bisa pakai text-arka-red dari globals.css) */}
          <LogOut className="w-5 h-5 text-red-500 group-hover:text-red-600 transition-colors stroke-[2.5]" />
          <span className="text-base font-medium text-red-500 group-hover:text-red-600 transition-colors">
            Logout
          </span>
        </button>

      </div>
    </div>
  );
}