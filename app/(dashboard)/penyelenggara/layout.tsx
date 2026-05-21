"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Home, CreditCard, Calendar, Users, User, UserSearch, Menu } from "lucide-react";

export default function OrganizerLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const menuItems = [
        { icon: <Home size={24} />, path: "/penyelenggara/home" },
        { icon: <CreditCard size={24} />, path: "/penyelenggara/package" },
        { icon: <Calendar size={24} />, path: "/penyelenggara/event" },
        { icon: <UserSearch size={24} />, path: "/penyelenggara/participant" },
        { icon: <Users size={24} />, path: "/penyelenggara/settings" },
        { icon: <User size={24} />, path: "/penyelenggara/profile" },
    ];

    return (
        // PARENT UTAMA
        <div className="flex h-screen overflow-hidden bg-[#F4F6F9]">

            {/* SIDEBAR - Sekarang ditaruh di luar flex-col supaya menutup gap dari atas sampai bawah */}
            <aside className="w-16 flex flex-col justify-start items-center py-5 gap-4 shrink-0 bg-[#F4F6F9]">
                {/* Hamburger dipindah ke dalam Sidebar agar sejajar vertikal */}
                <button className="mb-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Menu size={24} className="text-gray-700" />
                </button>

                {menuItems.map((item, index) => {
                    const isActive = pathname === item.path || pathname === item.path + "/dashboard";
                    return (
                        <Link
                            key={index}
                            href={item.path}
                            className={`p-3 rounded-2xl transition-all ${isActive
                                ? "bg-primary text-white"
                                : "text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                                }`}
                        >
                            {item.icon}
                        </Link>
                    );
                })}
            </aside>

            {/* AREA KANAN (Header + Content) */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <header className="h-16 flex items-center justify-between px-4 shrink-0 bg-[#F4F6F9]">
                    <div className="flex items-center">
                        <Link href="/">
                            <Image src="/logo/arka_blue.png" alt="ARKA" width={100} height={43} className="object-contain" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-3 pr-5">
                        <div className="text-right">
                            <p className="text-md font-medium text-gray-800">Alif Mijen</p>
                        </div>
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 bg-white">
                            <Image src="/images/profile-placeholder.svg" alt="Profile" width={40} height={40} className="object-cover" />
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto bg-[#F4F6F9]">
                    <div className="bg-white min-h-full rounded-tl-3xl shadow-sm">
                        {children}
                    </div>
                </main>
            </div>

        </div>
    );
}