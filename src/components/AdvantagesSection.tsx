const advantages = [
  { icon: "💰", title: "Harga Transparan", desc: "Proposal detail di awal. Tidak ada biaya kejutan atau tambahan tersembunyi.", stat: "0 biaya tersembunyi" },
  { icon: "⚡", title: "Pengerjaan Cepat", desc: "Landing page 3–7 hari, website company profile 7–14 hari kerja.", stat: "3–14 hari kerja" },
  { icon: "📱", title: "100% Responsive", desc: "Tampil sempurna di HP, tablet, dan desktop — tanpa kompromi.", stat: "All devices" },
  { icon: "🔒", title: "Keamanan Terjamin", desc: "SSL certificate, proteksi serangan umum, dan backup rutin.", stat: "SSL + Backup" },
  { icon: "📞", title: "Support Purna Jual", desc: "Garansi revisi dan dukungan teknis 3 bulan gratis setelah launch.", stat: "3 bulan gratis" },
  { icon: "🎯", title: "Desain Sesuai Brand", desc: "Desain custom 100% — bukan template. Disesuaikan dengan identitas bisnis Anda.", stat: "100% Custom" },
  { icon: "🔄", title: "Revisi Bebas", desc: "Selama pengerjaan, Anda bebas meminta revisi hingga benar-benar puas.", stat: "Unlimited revisi" },
  { icon: "📈", title: "SEO Friendly", desc: "Dioptimasi agar website Anda mudah ditemukan di Google sejak hari pertama.", stat: "Google Optimized" },
];

const processSteps = [
  { step: "01", title: "Konsultasi", desc: "Diskusikan kebutuhan via WhatsApp atau meeting online — gratis, tanpa kewajiban." },
  { step: "02", title: "Proposal", desc: "Kami kirim proposal lengkap: harga transparan, timeline, dan scope jelas." },
  { step: "03", title: "Development", desc: "Tim mulai mengerjakan dengan update progres berkala setiap tahap." },
  { step: "04", title: "Review & Revisi", desc: "Anda review hasil dan minta revisi sampai benar-benar sesuai harapan." },
  { step: "05", title: "Launch", desc: "Website live! Kami dampingi dengan dukungan teknis 3 bulan pasca-launch." },
];

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="section-label mx-auto w-fit">Keunggulan</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Mengapa Memilih{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              Coding Studio?
            </span>
          </h2>
          <p className="text-[15px] text-slate-500 leading-relaxed">
            Komitmen kami bukan sekadar membuat website — tapi memastikan Anda puas dari awal hingga akhir.
          </p>
        </div>

        {/* Advantages grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {advantages.map((a, i) => (
            <div key={i} className="card group p-6">
              <span className="text-2xl mb-3 block group-hover:scale-110 transition-transform duration-200">{a.icon}</span>
              <h3 className="font-black text-[14.5px] text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">{a.title}</h3>
              <p className="text-[13px] text-slate-500 leading-relaxed mb-3">{a.desc}</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                ✓ {a.stat}
              </span>
            </div>
          ))}
        </div>

        {/* Process — dark card */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{ background: "linear-gradient(145deg, #0f172a 0%, #1e3a6e 100%)" }}
        >
          <div className="px-8 py-12 lg:px-14 lg:py-14">
            <div className="max-w-xl mx-auto text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
                Bagaimana Proses Kerjanya?
              </h3>
              <p className="text-blue-200/80 text-[14px]">
                Sederhana, transparan, dan hasilnya selalu bisa Anda pantau.
              </p>
            </div>

            <div className="grid sm:grid-cols-5 gap-6 relative">
              {/* connector */}
              <div className="hidden sm:block absolute top-7 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

              {processSteps.map((s, i) => (
                <div key={i} className="text-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-base mx-auto mb-4 shadow-lg shadow-blue-900/40 hover:scale-105 transition-transform">
                    {s.step}
                  </div>
                  <p className="font-bold text-white text-sm mb-1.5">{s.title}</p>
                  <p className="text-blue-200/70 text-[12px] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20ingin%20mulai%20proyek!"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-blue-700 font-bold text-[15px] px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Mulai Proyek Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
