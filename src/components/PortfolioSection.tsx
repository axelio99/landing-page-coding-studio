"use client";
import { useState } from "react";

const items = [
  {
    title: "Website Toko Batik Nusantara",
    category: "E-Commerce",
    tech: ["Next.js","Tailwind","Midtrans"],
    emoji: "👘",
    from: "#f97316", to: "#ef4444",
    desc: "Toko online batik lengkap dengan katalog, keranjang belanja, dan payment gateway terintegrasi.",
    result: "+200% penjualan",
  },
  {
    title: "Dashboard Sekolah Al-Hikmah",
    category: "Sistem Sekolah",
    tech: ["Laravel","Vue.js","MySQL"],
    emoji: "🏫",
    from: "#3b82f6", to: "#6366f1",
    desc: "Sistem manajemen sekolah: absensi digital, input nilai, jadwal pelajaran, dan portal orang tua.",
    result: "90% lebih efisien",
  },
  {
    title: "Landing Page Startup FinTech",
    category: "Landing Page",
    tech: ["React","GSAP","Framer"],
    emoji: "💳",
    from: "#10b981", to: "#0ea5e9",
    desc: "Landing page high-converting dengan animasi modern dan demo produk interaktif.",
    result: "35% conversion rate",
  },
  {
    title: "Sistem Inventori Apotek",
    category: "Sistem Internal",
    tech: ["Next.js","PostgreSQL","Prisma"],
    emoji: "💊",
    from: "#8b5cf6", to: "#6366f1",
    desc: "Manajemen stok obat dengan notifikasi kadaluarsa otomatis dan laporan penjualan harian.",
    result: "Zero stockout",
  },
  {
    title: "Website Dinas Pendidikan",
    category: "Website Instansi",
    tech: ["WordPress","Custom Theme","SEO"],
    emoji: "🏛️",
    from: "#0ea5e9", to: "#2563eb",
    desc: "Portal informasi resmi dinas dengan manajemen konten mudah, berita, dan pengumuman.",
    result: "10K+ pengunjung/bulan",
  },
  {
    title: "Aplikasi Manajemen Koperasi",
    category: "Dashboard Admin",
    tech: ["React","Node.js","MongoDB"],
    emoji: "🏪",
    from: "#f59e0b", to: "#f97316",
    desc: "Platform manajemen anggota koperasi, simpan pinjam, dan laporan keuangan otomatis.",
    result: "500+ anggota terkelola",
  },
];

const categories = ["Semua", "E-Commerce", "Sistem Sekolah", "Landing Page", "Sistem Internal", "Website Instansi", "Dashboard Admin"];

export default function PortfolioSection() {
  const [active, setActive] = useState("Semua");
  const filtered = items.filter(it => active === "Semua" || it.category === active);

  return (
    <section id="portfolio" className="py-24 lg:py-32 mesh-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="section-label mx-auto w-fit">Portfolio</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Karya yang Sudah{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              Kami Selesaikan
            </span>
          </h2>
          <p className="text-[15px] text-slate-500 leading-relaxed">
            Dari berbagai industri dan skala — ini bukti nyata kualitas kerja kami.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                active === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-white text-slate-500 border border-slate-200 hover:border-blue-300 hover:text-blue-600"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((it, i) => (
            <div key={i} className="card group overflow-hidden flex flex-col">
              {/* Visual */}
              <div
                className="h-40 flex items-center justify-center relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${it.from}, ${it.to})` }}
              >
                <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{it.emoji}</span>
                <span className="absolute top-3.5 left-3.5 text-[11px] font-bold text-white/90 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/25">
                  {it.category}
                </span>
                <span className="absolute bottom-3.5 right-3.5 text-[11px] font-bold text-white bg-black/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  🏆 {it.result}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-black text-[15px] text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">{it.title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed mb-4 flex-1">{it.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {it.tech.map((t, ti) => (
                    <span key={ti} className="text-[11.5px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20ingin%20melihat%20portfolio%20lengkap!"
            target="_blank" rel="noopener noreferrer"
            className="btn-primary mx-auto"
          >
            Lihat Portfolio Lengkap
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
