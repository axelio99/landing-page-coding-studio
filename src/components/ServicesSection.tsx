const services = [
  {
    icon: "🌐",
    title: "Website Company Profile",
    desc: "Tampilan profesional yang merepresentasikan bisnis Anda — responsive, SEO-friendly, dan mudah dikelola.",
    features: ["Responsive Design", "SEO Optimized", "CMS Ready", "SSL Certificate"],
    from: "#3b82f6", to: "#2563eb",
    price: "Mulai Rp 1,5 Juta",
    badge: "Populer",
  },
  {
    icon: "📄",
    title: "Landing Page",
    desc: "Halaman penjualan berkinerja tinggi yang dirancang untuk mengubah pengunjung menjadi leads atau pelanggan.",
    features: ["High-Conversion Layout", "Analytics Ready", "A/B Test Friendly", "Fast Load"],
    from: "#6366f1", to: "#4f46e5",
    price: "Mulai Rp 800 Ribu",
    badge: "Cepat",
  },
  {
    icon: "📊",
    title: "Dashboard Admin",
    desc: "Panel kontrol lengkap untuk mengelola data, laporan, dan operasional bisnis Anda secara real-time.",
    features: ["Real-time Charts", "Role & Permission", "Export PDF/Excel", "Mobile Friendly"],
    from: "#0ea5e9", to: "#0284c7",
    price: "Mulai Rp 3 Juta",
    badge: "Fitur Lengkap",
  },
  {
    icon: "⚙️",
    title: "Sistem Internal",
    desc: "Otomatisasi proses bisnis dengan sistem custom yang memangkas waktu kerja manual secara signifikan.",
    features: ["Custom Workflow", "API Integration", "Multi-User", "Auto Report"],
    from: "#8b5cf6", to: "#7c3aed",
    price: "Mulai Rp 5 Juta",
    badge: "Custom",
  },
  {
    icon: "🛒",
    title: "Toko Online / E-Commerce",
    desc: "Platform belanja online lengkap — manajemen produk, keranjang, dan pembayaran otomatis terintegrasi.",
    features: ["Payment Gateway", "Inventory Mgmt", "Order Tracking", "WhatsApp Order"],
    from: "#10b981", to: "#059669",
    price: "Mulai Rp 3,5 Juta",
    badge: "Jualan Online",
  },
  {
    icon: "🏫",
    title: "Website Sekolah",
    desc: "Portal digital untuk sekolah, pesantren, dan lembaga pendidikan — informasi, absensi, dan nilai online.",
    features: ["Data Siswa", "Pengumuman", "Absensi Online", "Laporan Nilai"],
    from: "#f59e0b", to: "#d97706",
    price: "Mulai Rp 2,5 Juta",
    badge: "Edukasi",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="section-label mx-auto w-fit">Layanan</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Solusi Digital untuk<br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              Setiap Kebutuhan
            </span>
          </h2>
          <p className="text-[15px] text-slate-500 leading-relaxed">
            Dari website sederhana hingga sistem yang kompleks — kami siap mengerjakan semuanya dengan standar kualitas terbaik.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <div key={i} className="card group flex flex-col p-7">

              {/* Icon + badge row */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-[22px] shadow-md group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `linear-gradient(135deg, ${svc.from}, ${svc.to})` }}
                >
                  {svc.icon}
                </div>
                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  {svc.badge}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-[15.5px] font-black text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                {svc.title}
              </h3>
              <p className="text-[13.5px] text-slate-500 leading-relaxed mb-5 flex-1">{svc.desc}</p>

              {/* Features */}
              <ul className="space-y-1.5 mb-6">
                {svc.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2 text-[13px] text-slate-600">
                    <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.78 5.78l-4.5 4.5a.75.75 0 01-1.06 0l-2-2a.75.75 0 111.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 011.06 1.06z"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mb-0.5">Harga mulai dari</p>
                  <p className="text-[14px] font-black text-blue-600">{svc.price}</p>
                </div>
                <a
                  href={`https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(svc.title)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[12.5px] font-bold px-3.5 py-2 rounded-xl transition-all text-white"
                  style={{ background: `linear-gradient(135deg, ${svc.from}, ${svc.to})` }}
                >
                  Pesan
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[13.5px] text-slate-400 mt-10">
          Butuh sesuatu yang tidak ada di daftar?{" "}
          <a
            href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20punya%20kebutuhan%20khusus"
            target="_blank" rel="noopener noreferrer"
            className="text-blue-600 font-semibold hover:underline"
          >
            Diskusikan kebutuhan custom Anda →
          </a>
        </p>
      </div>
    </section>
  );
}
