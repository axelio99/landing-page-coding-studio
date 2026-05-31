"use client";

import { useEffect, useState } from "react";

const stats = [
  { value: "50+", label: "Proyek Selesai" },
  { value: "40+", label: "Klien Puas" },
  { value: "3+", label: "Tahun Berpengalaman" },
  { value: "100%", label: "On-Time Delivery" },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #f0f6ff 0%, #ffffff 55%, #f5f3ff 100%)",
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-sky-100/40 blur-2xl" />
        {/* Subtle grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#2563eb" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 xl:gap-24 items-center">

          {/* ── Left ── */}
          <div
            className={`transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {/* Live badge */}
            <div className="badge mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-blue-500 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-blue-600" />
              </span>
              Menerima Proyek Baru · Konsultasi Gratis
            </div>

            {/* Headline */}
            <h1 className="text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-black text-slate-900 leading-[1.08] tracking-tight mb-6">
              Solusi Digital
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)" }}
              >
                Tepat Sasaran
              </span>
              <br />
              untuk Bisnis Anda
            </h1>

            {/* Subtext */}
            <p className="text-[1.0625rem] text-slate-500 leading-[1.75] max-w-lg mb-9">
              Kami membangun <strong className="text-slate-700 font-semibold">website, landing page, dashboard admin</strong>, dan sistem internal yang profesional untuk UMKM, sekolah, instansi, dan startup — dengan harga yang bersahabat.
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20ingin%20konsultasi%20gratis!"
                target="_blank" rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg className="w-[18px] h-[18px] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Konsultasi Gratis via WhatsApp
              </a>
              <a href="#portfolio" className="btn-outline">
                Lihat Portfolio
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 sm:gap-0 sm:divide-x sm:divide-slate-200">
              {stats.map((s, i) => (
                <div key={i} className={`${i > 0 ? "sm:pl-6" : ""} ${i < stats.length - 1 ? "sm:pr-6" : ""}`}>
                  <p className="text-2xl font-black text-slate-900 tracking-tight mb-0.5">{s.value}</p>
                  <p className="text-[12px] text-slate-400 font-semibold uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Browser Mockup ── */}
          <div
            className={`hidden lg:flex justify-center items-center transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative w-full max-w-[460px]">

              {/* Main browser card */}
              <div className="relative rounded-3xl shadow-[0_24px_80px_rgba(37,99,235,0.14)] border border-slate-200/70 overflow-hidden bg-white">
                {/* Browser chrome */}
                <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 bg-white/80 border border-slate-200 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0" />
                    <span className="text-[11px] text-slate-400 font-mono">codingstudio.id</span>
                  </div>
                </div>

                {/* Content area */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-7 min-h-[280px]">
                  {/* Mock nav */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-20 h-3 bg-white/25 rounded-full" />
                    <div className="flex gap-2">
                      {[1,2,3].map(i => <div key={i} className="w-10 h-2.5 bg-white/15 rounded-full" />)}
                    </div>
                    <div className="w-16 h-7 bg-white/25 rounded-lg" />
                  </div>

                  {/* Mock hero text */}
                  <div className="mb-5 space-y-2">
                    <div className="h-5 w-4/5 bg-white/30 rounded-lg" />
                    <div className="h-5 w-3/5 bg-white/20 rounded-lg" />
                  </div>
                  <div className="space-y-1.5 mb-6">
                    <div className="h-2.5 bg-white/15 rounded-full" />
                    <div className="h-2.5 w-5/6 bg-white/10 rounded-full" />
                  </div>

                  {/* Mock CTA */}
                  <div className="flex gap-2.5 mb-6">
                    <div className="h-9 w-36 bg-white/30 rounded-xl" />
                    <div className="h-9 w-24 bg-white/15 rounded-xl border border-white/20" />
                  </div>

                  {/* Mock cards */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {["🌐","📊","⚡","🎨","🔒","📱"].map((icon, i) => (
                      <div key={i} className="h-14 bg-white/10 rounded-xl flex items-center justify-center text-xl backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-colors">
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge: top-left */}
              <div className="absolute -left-10 top-16 animate-float" style={{ animationDelay: "0s" }}>
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100/80 px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-lg flex-shrink-0">🌐</div>
                  <div>
                    <div className="text-[11px] font-black text-slate-800">Website Modern</div>
                    <div className="text-[10px] text-slate-400 font-medium">Responsive & Fast</div>
                  </div>
                </div>
              </div>

              {/* Floating badge: top-right */}
              <div className="absolute -right-8 top-8 animate-float" style={{ animationDelay: "0.6s" }}>
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100/80 px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-lg flex-shrink-0">📊</div>
                  <div>
                    <div className="text-[11px] font-black text-slate-800">Dashboard Admin</div>
                    <div className="text-[10px] text-slate-400 font-medium">Real-time Data</div>
                  </div>
                </div>
              </div>

              {/* Floating badge: bottom-right */}
              <div className="absolute -right-6 bottom-16 animate-float" style={{ animationDelay: "1.2s" }}>
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100/80 px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-lg flex-shrink-0">⚡</div>
                  <div>
                    <div className="text-[11px] font-black text-slate-800">On-Time Delivery</div>
                    <div className="text-[10px] text-slate-400 font-medium">100% tepat waktu</div>
                  </div>
                </div>
              </div>

              {/* Dot grid decoration */}
              <div className="absolute -bottom-8 -left-8 grid grid-cols-5 gap-2 opacity-25">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-slate-400 animate-bounce" />
      </div>
    </section>
  );
}
