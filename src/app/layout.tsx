import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coding Studio Software House — Jasa Website, Landing Page & Sistem Digital untuk UMKM & Startup",
  description:
    "Coding Studio Software House menyediakan jasa pembuatan website profesional, landing page, dashboard admin, dan sistem internal untuk UMKM, sekolah, instansi, dan startup kecil. Konsultasi gratis via WhatsApp!",
  keywords: [
    "jasa website",
    "software house",
    "landing page",
    "dashboard admin",
    "sistem internal",
    "UMKM",
    "website sekolah",
    "coding studio",
    "pembuatan website",
    "website profesional",
  ],
  openGraph: {
    title: "Coding Studio Software House — Jasa Website & Sistem Digital",
    description:
      "Wujudkan transformasi digital bisnis Anda bersama Coding Studio. Website profesional, landing page, dashboard admin, dan sistem internal dengan harga terjangkau.",
    type: "website",
    locale: "id_ID",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="antialiased font-sans bg-white text-slate-900">{children}</body>
    </html>
  );
}
