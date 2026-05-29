"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  
  // State untuk autentikasi dan profil
  const [sessionUser, setSessionUser] = useState<any>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string>("peserta");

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
          peserta: "participants",
          penyelenggara: "organizers",
          juri: "judges"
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
    };
  }, []);

  const navClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname.startsWith(href);

    return isActive
      ? "border-b-2 border-[#1A73E8] pb-2 font-semibold text-[#1A73E8]"
      : "text-gray-500 hover:text-[#1A73E8]";
  };

  return (
    <header className="fixed top-0 z-[99] w-full bg-[#F2F6FF] shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo/arka_blue.png"
            alt="logo"
            width={80}
            height={40}
            className="cursor-pointer"
          />
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-8">
          <Link href="/" className={navClass("/")}>Beranda</Link>
          <Link href="/package" className={navClass("/package")}>Paket</Link>
          <Link href="/event" className={navClass("/event")}>Event</Link>
          <Link href="/contact" className={navClass("/contact")}>Kontak</Link>
        </div>

        {/* Auth / Profile Area */}
        <div className="flex items-center gap-4">
          {sessionUser ? (
            // JIKA SUDAH LOGIN
            <Link href={`/${userRole}/beranda`}>
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-[#1A73E8] transition-all shadow-sm flex items-center justify-center bg-gray-200">
                <img 
                  src={profileImage || "/images/default-avatar.png"} 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </Link>
          ) : (
            // JIKA BELUM LOGIN
            <>
              <Link href="/login" className="text-[#1A73E8] font-medium px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors">
                Login
              </Link>
              <Link
                href="/register"
                className="bg-[#1A73E8] hover:bg-blue-700 transition-colors text-white px-5 py-2 rounded-lg flex items-center justify-center shadow-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>

      </nav>
    </header>
  );
}