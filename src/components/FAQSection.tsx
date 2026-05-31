"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Berapa lama waktu pengerjaan website?",
    a: "Tergantung kompleksitas proyek. Landing page 3–5 hari kerja, website company profile 7–14 hari. Dashboard admin dan sistem internal biasanya 3–6 minggu. Estimasi yang akurat selalu kami berikan di awal sebelum mulai.",
  },
  {
    q: "Apakah ada biaya bulanan setelah website jadi?",
    a: "Tidak ada biaya bulanan dari kami. Yang perlu Anda siapkan hanya hosting dan domain (sekitar Rp 200–500 ribu/tahun) yang dibayar langsung ke penyedia hosting. Kami bantu rekomendasi dan setup-nya.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "DP 50% di awal untuk memulai, pelunasan 50% setelah website selesai dan disetujui. Untuk proyek di atas Rp 10 juta, skema pembayaran bisa lebih fleksibel — bisa kita diskusikan bersama.",
  },
  {
    q: "Apakah saya bisa request revisi desain?",
    a: "Tentu! Selama masa pengerjaan, revisi desain tidak dibatasi jumlahnya. Kami ingin memastikan hasilnya benar-benar sesuai harapan Anda. Setelah launch, revisi minor masih diterima dalam 30 hari pertama.",
  },
  {
    q: "Bisakah saya update konten website sendiri?",
    a: "Ya! Semua website kami dilengkapi CMS yang mudah digunakan tanpa perlu mengerti coding. Anda bisa update teks, foto, dan informasi kapan saja. Kami juga sertakan tutorial penggunaan setelah serah terima.",
  },
  {
    q: "Apakah Coding Studio melayani klien dari luar kota?",
    a: "Tentu. Semua proses konsultasi dan pengerjaan bisa dilakukan remote melalui WhatsApp, Zoom, atau Google Meet. Kami sudah menangani klien dari berbagai kota di seluruh Indonesia.",
  },
  {
    q: "Apa yang membedakan Coding Studio dari jasa web lain?",
    a: "Kami tidak hanya fokus pada teknis, tapi memahami kebutuhan bisnis Anda. Setiap proyek kami kerjakan dengan konsultasi mendalam, desain 100% custom (bukan template), dan dukungan purna jual 3 bulan. Harga transparan tanpa biaya tersembunyi.",
  },
  {
    q: "Bagaimana cara memulai proyek dengan Coding Studio?",
    a: "Klik tombol WhatsApp di halaman ini dan ceritakan kebutuhan Anda. Tim kami merespons dalam kurang dari 1 jam di hari kerja. Setelah diskusi, kami kirimkan proposal lengkap dan Anda bisa langsung mulai.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 mesh-bg">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">FAQ</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
            Pertanyaan{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              yang Sering Ditanya
            </span>
          </h2>
          <p className="text-[15px] text-slate-500">Temukan jawaban atas pertanyaan umum sebelum memulai proyek bersama kami.</p>
        </div>

        {/* Accordion */}
        <div className="space-y-2.5 mb-12">
          {faqs.map((faq, i) => (
            <div key={i}
              className={`bg-white rounded-2xl border transition-all duration-250 overflow-hidden ${
                open === i ? "border-blue-200 shadow-[0_4px_24px_rgba(37,99,235,0.08)]" : "border-slate-100 hover:border-slate-200"
              }`}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4.5 text-left gap-4"
              >
                <span className={`text-[14.5px] font-semibold leading-snug ${open === i ? "text-blue-600" : "text-slate-900"}`}>
                  {faq.q}
                </span>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-250 ${
                  open === i ? "bg-blue-600 text-white rotate-180" : "bg-slate-100 text-slate-400"
                }`}>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              <div className={`transition-all duration-300 overflow-hidden ${open === i ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-6 pb-5">
                  <div className="h-px bg-slate-100 mb-4" />
                  <p className="text-[13.5px] text-slate-500 leading-[1.75]">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom card */}
        <div className="bg-white rounded-2xl border border-slate-100 p-7 text-center shadow-sm">
          <p className="text-xl mb-1">💬</p>
          <h3 className="font-black text-slate-900 text-[15px] mb-1.5">Masih ada pertanyaan?</h3>
          <p className="text-[13.5px] text-slate-400 mb-5">Hubungi kami langsung — tim kami siap membantu kapanpun.</p>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20punya%20pertanyaan!"
            target="_blank" rel="noopener noreferrer"
            className="btn-primary mx-auto"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat di WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
