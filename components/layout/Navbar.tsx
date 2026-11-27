"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User, Phone, Search, HelpCircle } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname() || "";
  
  // State untuk autentikasi dan profil
  const [sessionUser, setSessionUser] = useState<any>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Fungsi untuk mengecek token / session aktif
    const checkUserSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        setSessionUser(session.user);
        
        // Ambil role dari metadata
        const role = session.user.user_metadata?.role || "";
        setUserRole(role);

        // Map role ke nama folder di Storage
        const roleToFolder: Record<string, string> = {
          participant: "participants",
          organizer: "organizers",
          judge: "judges"
        };
        const folderName = roleToFolder[role];

        // Hanya fetch & set profile image jika bukan admin
        if (folderName) {
          const { data: profile } = await supabase
            .from("public_profiles")
            .select("profile_image")
            .eq("id", session.user.id)
            .single();

          if (profile?.profile_image) {
            const imgUrl = supabase.storage
              .from("profiles")
              .getPublicUrl(`${folderName}/${profile.profile_image}`).data.publicUrl;
            setProfileImage(imgUrl);
          }
        }
      }
    };

    checkUserSession();

    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Listener otomatis jika user tiba-tiba login/logout di tab yang sama
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setSessionUser(session.user);
      } else {
        setSessionUser(null);
        setProfileImage(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname.startsWith(href);

    if (isActive) {
      return isScrolled
        ? "text-[#1A73E8] font-bold text-sm tracking-wide relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#1A73E8]"
        : "text-white font-bold text-sm tracking-wide relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white";
    } else {
      return isScrolled
        ? "text-slate-600 hover:text-[#1A73E8] transition-all duration-300 relative py-1 text-sm font-semibold tracking-wide after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#1A73E8] hover:after:w-full after:transition-all after:duration-300"
        : "text-white/80 hover:text-white transition-all duration-300 relative py-1 text-sm font-semibold tracking-wide after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-white hover:after:w-full after:transition-all after:duration-300";
    }
  };

  return (
    <header className={isScrolled 
      ? "fixed top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-100/80 shadow-[0_2px_15px_rgba(0,0,0,0.015)] transition-all duration-300" 
      : "fixed top-0 z-50 w-full bg-transparent border-b border-transparent transition-all duration-300"
    }>
      <nav className="mx-auto flex md:grid md:grid-cols-3 items-center justify-between max-w-6xl px-6 py-3">
        
        {/* Left Column - Logo */}
        <div className="flex justify-start">
          <Link href="/">
            <Image
              src={isScrolled ? "/logo/arka_blue.png" : "/logo/arka_white.png"}
              alt="logo"
              width={85}
              height={42}
              style={{ height: 'auto' }}
              className="cursor-pointer hover:opacity-85 transition-opacity"
            />
          </Link>
        </div>

        {/* Middle Column - Centered Menu */}
        <div className="hidden md:flex justify-center items-center gap-8 font-medium">
          <Link href="/" className={navClass("/")}>Beranda</Link>
          <Link href="/package" className={navClass("/package")}>Paket</Link>
          <Link href="/event" className={navClass("/event")}>Event</Link>
          <Link href="/contact" className={navClass("/contact")}>Kontak</Link>
        </div>

        {/* Right Column - Actions */}
        <div className="flex justify-end items-center gap-4">
          {!sessionUser && (
            <Link 
              href="/login" 
              className={isScrolled 
                ? "text-[#1A73E8] font-bold text-sm hover:text-blue-700 px-3 py-2 transition-colors duration-300" 
                : "text-white/90 font-bold text-sm hover:text-white px-3 py-2 transition-colors duration-300"
              }
            >
              Login
            </Link>
          )}

          {/* Capsule Container */}
          <div className={isScrolled 
            ? "flex items-center bg-[#1A73E8] text-white pl-4 pr-1.5 py-1.5 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-blue-500/15 border border-blue-400/25 gap-3 md:gap-4 transition-all duration-300" 
            : "flex items-center bg-white/10 text-white pl-4 pr-1.5 py-1.5 rounded-full border border-white/20 backdrop-blur-sm gap-3 md:gap-4 transition-all duration-300 hover:bg-white/15"
          }>
            {/* Phone Info */}
            <a 
              href="https://wa.me/6281328872526"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs md:text-sm font-bold hover:text-blue-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">081328872526</span>
            </a>

            {/* Separator */}
            <div className={isScrolled ? "w-[1px] h-4 bg-blue-300/40" : "w-[1px] h-4 bg-white/30"}></div>

            {/* CTA Button Inside Capsule */}
            {sessionUser ? (
              <Link 
                href={`/${userRole}/home`}
                className={isScrolled 
                  ? "flex items-center gap-2 bg-white text-[#1A73E8] hover:bg-blue-50 font-bold pl-3 pr-1.5 py-1 rounded-full text-xs md:text-sm transition-all duration-300 shadow-[0_2px_8px_rgba(26,115,232,0.12)] hover:shadow-[0_4px_12px_rgba(26,115,232,0.22)] hover:scale-[1.02] active:scale-95" 
                  : "flex items-center gap-2 bg-white text-[#0F2B5C] hover:bg-slate-100 font-bold pl-3 pr-1.5 py-1 rounded-full text-xs md:text-sm transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95"
                }
              >
                <span>Dashboard</span>
                <img 
                  src={profileImage || "/images/default-avatar.png"} 
                  alt="Profile" 
                  className="w-6 h-6 rounded-full object-cover border border-blue-200" 
                />
              </Link>
            ) : (
              <Link
                href="/register"
                className={isScrolled 
                  ? "bg-white text-[#1A73E8] hover:bg-blue-50 font-bold px-4 py-1.5 rounded-full text-xs md:text-sm transition-all duration-300 shadow-[0_2px_8px_rgba(26,115,232,0.12)] hover:shadow-[0_4px_12px_rgba(26,115,232,0.22)] hover:scale-[1.02] active:scale-95" 
                  : "bg-white text-[#0F2B5C] hover:bg-slate-100 font-bold px-4 py-1.5 rounded-full text-xs md:text-sm transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95"
                }
              >
                Mulai
              </Link>
            )}
          </div>
        </div>

      </nav>
    </header>
  );
}