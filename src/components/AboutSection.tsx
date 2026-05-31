const values = [
  { icon: "🎯", title: "Fokus pada Solusi Bisnis", desc: "Kami tidak sekadar menulis kode — kami memahami kebutuhan bisnis Anda dan memberikan solusi yang benar-benar berdampak." },
  { icon: "🤝", title: "Transparan dari Awal", desc: "Proses jelas, harga pasti, dan update berkala selama pengerjaan. Tidak ada kejutan di akhir proyek." },
  { icon: "🚀", title: "Teknologi Modern", desc: "Stack terkini yang ringan, cepat, dan mudah dikembangkan seiring pertumbuhan bisnis Anda." },
];

const team = [
  { name: "Arif Pratama", role: "Founder · Full-Stack Dev", emoji: "👨‍💻", exp: "5+ tahun" },
  { name: "Siti Rahayu", role: "UI/UX Designer", emoji: "🎨", exp: "4+ tahun" },
  { name: "Budi Santoso", role: "Back-End Developer", emoji: "⚙️", exp: "4+ tahun" },
];

const clients = [
  { icon: "🏪", label: "UMKM & Toko Online" },
  { icon: "🏫", label: "Sekolah & Kampus" },
  { icon: "🏢", label: "Instansi & Lembaga" },
  { icon: "🚀", label: "Startup & Founder" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 mesh-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="section-label mx-auto w-fit">Tentang Kami</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Kenali{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              Coding Studio
            </span>
          </h2>
          <p className="text-[15px] text-slate-500 leading-relaxed">
            Software house lokal yang berdedikasi membantu bisnis kecil dan menengah bertransformasi digital dengan solusi yang tepat sasaran.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start mb-20">

          {/* Story */}
          <div>
            <div className="relative pl-5 border-l-2 border-blue-200 space-y-4 mb-8">
              <p className="text-[15px] text-slate-600 leading-[1.8]">
                <strong className="text-slate-900">Coding Studio Software House</strong> lahir dari kepedulian terhadap UMKM dan institusi lokal yang masih kesulitan mengakses layanan teknologi berkualitas dengan harga terjangkau.
              </p>
              <p className="text-[15px] text-slate-600 leading-[1.8]">
                Kami percaya setiap bisnis — sekecil apapun — berhak mendapatkan solusi digital yang profesional. Tim kami terdiri dari developer dan desainer berpengalaman yang siap mewujudkan visi digital Anda.
              </p>
            </div>

            {/* Who we serve */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Siapa yang Kami Layani</p>
              <div className="grid grid-cols-2 gap-2.5">
                {clients.map((c, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-slate-50 rounded-xl p-3 border border-slate-100">
                    <span className="text-lg">{c.icon}</span>
                    <span className="text-[13px] font-semibold text-slate-700">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-4">
            {values.map((v, i) => (
              <div key={i}
                className="card group flex items-start gap-4 p-6">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <div>
                  <h3 className="font-black text-[14.5px] text-slate-900 mb-1">{v.title}</h3>
                  <p className="text-[13.5px] text-slate-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8">Tim Profesional</p>
          <div className="grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
            {team.map((m, i) => (
              <div key={i} className="card group text-center p-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  {m.emoji}
                </div>
                <p className="font-black text-[14px] text-slate-900 mb-0.5">{m.name}</p>
                <p className="text-[12px] text-slate-400 mb-3">{m.role}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  ✓ {m.exp} pengalaman
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
