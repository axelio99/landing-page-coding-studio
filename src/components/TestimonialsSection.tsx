const testimonials = [
  {
    name: "Hendra Kusuma",
    role: "Owner · Batik Nusantara",
    emoji: "👨‍💼",
    review: "Coding Studio benar-benar profesional! Website selesai tepat waktu dan hasilnya luar biasa. Penjualan online kami naik drastis setelah launch. Tim-nya ramah dan selalu responsif.",
    project: "E-Commerce",
    highlight: "+200% penjualan",
  },
  {
    name: "Sri Wahyuni",
    role: "Kepala Sekolah · SMP Al-Hikmah",
    emoji: "👩‍🏫",
    review: "Sistem sekolah yang dibuatkan sangat membantu administrasi kami. Guru bisa input nilai dari HP, orang tua bisa pantau perkembangan anak secara real-time. Sangat memuaskan!",
    project: "Sistem Sekolah",
    highlight: "90% lebih efisien",
  },
  {
    name: "Dito Pratama",
    role: "Founder · PayEase App",
    emoji: "🧑‍💻",
    review: "Landing page yang dibuat benar-benar wow! Desainnya modern, animasinya smooth, dan conversion rate-nya tinggi. Kami dapat lebih banyak lead setiap minggunya. Definitely recommended!",
    project: "Landing Page",
    highlight: "35% conversion rate",
  },
  {
    name: "Rudi Hartono",
    role: "Apoteker · Apotek Sehat",
    emoji: "👨‍⚕️",
    review: "Sistem inventori dari Coding Studio mengubah cara kami mengelola stok. Tidak ada lagi obat kadaluarsa terlewat, laporan harian otomatis. Investasi yang sangat worth it!",
    project: "Sistem Internal",
    highlight: "Zero stockout",
  },
  {
    name: "Dewi Anggraini",
    role: "Kepala Dinas · Disdik Kota",
    emoji: "👩‍💼",
    review: "Website dinas kami jauh lebih profesional sekarang. Updatenya mudah, tampilannya bersih, dan sudah banyak pujian dari masyarakat. Coding Studio bekerja sangat baik dan tepat deadline.",
    project: "Website Instansi",
    highlight: "10K+ pengunjung/bulan",
  },
  {
    name: "Sugiyono",
    role: "Ketua · Koperasi Maju Jaya",
    emoji: "🧑‍🤝‍🧑",
    review: "Aplikasi manajemen koperasi sangat membantu. Data anggota, simpan pinjam, laporan keuangan semua terintegrasi. Staff lebih mudah kerja dan tidak ada data yang hilang.",
    project: "Dashboard Admin",
    highlight: "500+ anggota terkelola",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="section-label mx-auto w-fit">Testimoni</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Kata Klien{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              Tentang Kami
            </span>
          </h2>
          {/* Rating */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(s => (
                <svg key={s} className="w-5 h-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-black text-slate-900 text-lg">5.0</span>
            <span className="text-slate-400 text-sm">dari 40+ klien</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="card group p-6 flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review */}
              <p className="text-[13.5px] text-slate-600 leading-[1.75] italic mb-5 flex-1">
                &ldquo;{t.review}&rdquo;
              </p>

              {/* Result chip */}
              <div className="flex items-center gap-2 mb-4 py-2.5 px-3.5 bg-blue-50 rounded-xl border border-blue-100">
                <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.78 5.78l-4.5 4.5a.75.75 0 01-1.06 0l-2-2a.75.75 0 111.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 011.06 1.06z"/>
                </svg>
                <span className="text-[12px] font-bold text-blue-700">{t.highlight}</span>
                <span className="text-slate-300 mx-0.5">·</span>
                <span className="text-[11.5px] text-slate-400">{t.project}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center text-lg flex-shrink-0">
                  {t.emoji}
                </div>
                <div>
                  <p className="font-black text-[13.5px] text-slate-900 leading-tight">{t.name}</p>
                  <p className="text-[12px] text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
