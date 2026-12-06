import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Care Guide",
  description: "Panduan perawatan kaos NTAPZUP — cuci, jemur, dan setrika yang benar.",
};

const TIPS = [
  {
    icon: "⏱",
    title: "JANGAN RENDAM TERLALU LAMA",
    titleJp: "長時間浸けない",
    body: "Cukup 20–30 menit biar warna nggak pudar dan sablon nggak gampang mengelupas. Hindari pemutih (bleach) — bisa merusak serat katun dan warna print.",
  },
  {
    icon: "✋",
    title: "CUCK TANGAN LEBIH DISARANKAN",
    titleJp: "手洗い推奨",
    body: "Balik kaos (print di dalam), gosok pelan di bagian kotor. Jangan dipelintir terlalu keras supaya sablon DTF nggak retak.",
  },
  {
    icon: "🌀",
    title: "KALAU PAKAI MESIN CUCI",
    titleJp: "洗濯機を使う場合",
    body: "Balik kaos dulu (print di dalam), pakai siklus normal dengan suhu air biasa. Hindari panas berlebih saat pengeringan.",
  },
  {
    icon: "☀️",
    title: "JEMUR DENGAN SISI DALAM KE LUAR",
    titleJp: "裏返し干し",
    body: "Print menghadap ke dalam supaya sinar matahari nggak memudarkan warna. Jemur di tempat teduh / kering angin lebih bagus.",
  },
  {
    icon: "👕",
    title: "SETRIKA DARI DALAM",
    titleJp: "裏からアイロン",
    body: "Pastikan area print ada di dalam sebelum disetrika. Pakai suhu rendah–sedang. Jangan disetrika langsung di atas sablon DTF.",
  },
];

export default function CarePage() {
  return (
    <div>
      <div className="border-b-3 border-ink bg-ink text-paper">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // PANDUAN PERAWATAN
          </div>
          <h1 className="font-display text-5xl">
            CARE GUIDE <span className="font-jp text-xl opacity-40 align-middle">洗濯表示</span>
          </h1>
          <p className="font-mono-x text-xs mt-3 text-paper/70 max-w-xl">
            Kaos NTAPZUP dibuat buat bertahan lama — tapi cuma kalau kamu
            merawatnya dengan bener. Ikuti 5 aturan sederhana ini.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Tips grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {TIPS.map((tip, i) => (
            <div key={i} className="nb-border nb-shadow bg-paper p-5 nb-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-ink text-paper flex items-center justify-center font-display text-xl border-2 border-ink">
                  {i + 1}
                </div>
                <div>
                  <h2 className="font-display text-lg leading-tight">
                    {tip.title}
                  </h2>
                  <p className="font-jp text-[10px] opacity-40 mt-0.5">
                    {tip.titleJp}
                  </p>
                  <p className="text-sm mt-2 leading-relaxed opacity-80">
                    {tip.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guide image resmi */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <div className="nb-border nb-shadow bg-paper p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/care-guide.png"
                alt="Care guide resmi NTAPZUP"
                className="w-full object-contain"
              />
            </div>
            <p className="font-mono-x text-[10px] opacity-50 mt-2 uppercase text-center">
              Care card yang dikirim bareng paket kamu
            </p>
          </div>

          {/* TL;DR */}
          <div className="nb-border-2 bg-ink text-paper p-6">
            <h3 className="font-display text-2xl mb-4">
              TL;DR — CARA cepat <span className="text-red">:</span>
            </h3>
            <ol className="font-mono-x text-xs space-y-3 leading-relaxed">
              <li className="flex gap-2">
                <span className="text-red font-bold">1.</span>
                Balik kaos sebelum cuci (print ke dalam)
              </li>
              <li className="flex gap-2">
                <span className="text-red font-bold">2.</span>
                Cuci tangan / mesin siklus normal, air biasa
              </li>
              <li className="flex gap-2">
                <span className="text-red font-bold">3.</span>
                No bleach, no rendam lama
              </li>
              <li className="flex gap-2">
                <span className="text-red font-bold">4.</span>
                Jemur dibalik, tempat teduh
              </li>
              <li className="flex gap-2">
                <span className="text-red font-bold">5.</span>
                Setrika dari dalam, suhu rendah
              </li>
            </ol>
            <div className="hazard h-3 mt-6" />
            <p className="font-mono-x text-[10px] mt-4 text-paper/60 leading-relaxed">
              Perawatan bener = sablon DTF awet bertahun-tahun, warna katun
              tetap pekat. Kaos favoritmu bakal jadi vintage item masa depan.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link href="/shop" className="btn-primary inline-block px-10 py-4 text-sm font-bold">
            SIAP NGE-RAWAT? BELANJA →
          </Link>
        </div>
      </div>
    </div>
  );
}
