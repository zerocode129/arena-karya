import type { Metadata } from "next";
import { Inter } from "next/font/google"; // ✅ ganti font
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Arena Karya",
  description: "Halaman Login Arena Karya",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-inter">
        {children}
      </body>
    </html>
  );
}