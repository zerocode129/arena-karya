import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plex.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        {/* Navbar memegang kendali navigasi di posisi teratas */}
        <Navbar />
        
        {/* Main adalah arena panggung utama tempat kontenmu (seperti halaman Event) akan bersinar */}
        <main className="flex-1 pt-20">
          {children}
        </main>
        
        {/* Footer bertugas sebagai penutup halaman yang solid */}
        <Footer />
      </body>
    </html>
  );
}