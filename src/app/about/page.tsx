import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO, PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "About",
  description: "Cerita di balik NTAPZUP — zine store pop culture streetwear Indonesia.",
};

export default function AboutPage() {
  return (
    <div>
      <div className="border-b-3 border-ink bg-ink text-paper relative overflow-hidden">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-12 relative">
          <div className="font-jp text-[100px] absolute -right-6 -top-4 opacity-[0.06] select-none hidden md:block">
            私たちの話
          </div>
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // CERITA KAMI
          </div>
          <h1 className="font-display text-5xl md:text-6xl leading-none">
            TENTANG
            <br />
            <span className="text-red">NTAPZUP</span>
          </h1>
          <p className="font-mono-x text-xs mt-4 text-paper/70 max-w-xl">
            Bukan sekadar toko kaos — ini zine yang bisa kamu pakai.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Manifesto */}
        <section>
          <div className="tape" style={{ top: "-10px", left: "12px" }}>
            MANIFESTO
          </div>
          <div className="nb-border nb-shadow bg-paper p-8 pt-10">
            <p className="font-display text-xl md:text-2xl leading-snug">
              &ldquo;Setiap kaos itu edisi terbatas. Dicetak dengan sablon DTF
              premium di atas katun combed 24s, dirilis seperti majalah —
              dengan nomor edisi, tanggal rilis, dan jumlah terbatas.{" "}
              <span className="text-red">
                Kalau edisinya habis, ya sudah. Tunggu volume berikutnya.
              </span>
              &rdquo;
            </p>
            <p className="font-mono-x text-[10px] mt-4 opacity-50 uppercase tracking-wider">
              — Team NTAPZUP, Indonesia 2026
            </p>
          </div>
        </section>

        {/* Cerita */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="nb-border-2 bg-paper p-5">
            <h2 className="font-display text-xl mb-3">
              KENAPA NAMA &ldquo;NTAPZUP&rdquo;?
            </h2>
            <p className="text-sm leading-relaxed opacity-80">
              Dari ucapan paling Indonesia: <strong>&ldquo;eNTaP ZiUP&rdquo;</strong> —
              nah, tapz up. Nggak ada filosofi dalam; kami cuma pengin kamu
              <em> stay upz, stay fresh</em> tiap hari. Motto itu juga jadi
              standar tiap desain yang kami rilis.
            </p>
          </div>
          <div className="nb-border-2 bg-paper p-5">
            <h2 className="font-display text-xl mb-3">
              DESAIN DARI MANA?
            </h2>
            <p className="text-sm leading-relaxed opacity-80">
              Dua jalur: <strong>pop culture</strong> (anime, comic, dan
              ikon-ikon yang kita semua besarkan) dan{" "}
              <strong>NTAPZUP Originals</strong> (karya ilustrator lokal —
              lihat Aether Wing dan Urban Punk Croc). Semua print dicetak
              DTF dengan warna pekat, bukan press-on murahan.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="nb-border bg-ink text-paper p-6 flex flex-wrap gap-8 justify-center text-center">
          <div>
            <div className="font-display text-4xl text-red">
              {PRODUCTS.length}
            </div>
            <div className="font-mono-x text-[9px] uppercase tracking-[2px] opacity-60">
              Edisi vol. 01
            </div>
          </div>
          <div>
            <div className="font-display text-4xl text-red">100%</div>
            <div className="font-mono-x text-[9px] uppercase tracking-[2px] opacity-60">
              Cotton combed 24s
            </div>
          </div>
          <div>
            <div className="font-display text-4xl text-red">1</div>
            <div className="font-mono-x text-[9px] uppercase tracking-[2px] opacity-60">
              Varian warna per desain
            </div>
          </div>
          <div>
            <div className="font-display text-4xl text-red">0</div>
            <div className="font-mono-x text-[9px] uppercase tracking-[2px] opacity-60">
              Retur yang diterima
            </div>
          </div>
        </section>

        {/* Jam operasional & kontak */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="nb-border-2 bg-paper p-5">
            <h2 className="font-display text-xl mb-4">
              JAM OPERASIONAL <span className="font-jp text-xs opacity-40">営業時間</span>
            </h2>
            <div className="font-mono-x text-xs space-y-2">
              <div className="flex justify-between border-b border-ink/10 pb-2">
                <span>Senin – Jumat</span>
                <span className="font-bold">09:00 – 18:00 WIB</span>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-2">
                <span>Sabtu – Minggu</span>
                <span className="font-bold">13:00 – 21:00 WIB</span>
              </div>
            </div>
            <p className="font-mono-x text-[10px] opacity-50 mt-3 leading-relaxed">
              {STORE_INFO.hoursNote}
            </p>
          </div>

          <div className="nb-border-2 bg-paper p-5">
            <h2 className="font-display text-xl mb-4">
              TEMUKAN KAMI <span className="font-jp text-xs opacity-40">リンク</span>
            </h2>
            <div className="flex gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/qr-linktree.png"
                alt="QR Linktree NTAPZUP"
                className="w-24 h-24 border-2 border-ink bg-paper p-1 shrink-0"
              />
              <div className="font-mono-x text-xs space-y-2">
                <a
                  href={STORE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-red transition-colors"
                >
                  ↗ Instagram @ntapzup
                </a>
                <a
                  href={STORE_INFO.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-red transition-colors"
                >
                  ↗ TikTok @ntapzup
                </a>
                <a
                  href={STORE_INFO.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-red transition-colors"
                >
                  ↗ Shopee NTAPZUP
                </a>
                <a
                  href={STORE_INFO.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-red font-bold"
                >
                  ↗ Semua link (Linktree)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ mini */}
        <section>
          <h2 className="font-display text-3xl mb-6">
            FAQ <span className="font-jp text-sm opacity-40">よくある質問</span>
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Kok nggak bisa retur?",
                a: "Semua produk kami final sale (no return / no exchange) — kebijakan ini tercantum jelas sebelum checkout. Karena itu cek size chart dulu dengan teliti!",
              },
              {
                q: "Sablonnya awet nggak?",
                a: "DTF print dengan tinta pigment — warna pekat, tekstur rubbery, tahan cuci bertahun-tahun kalau dirawat sesuai care guide.",
              },
              {
                q: "Bedanya sama kaos distro biasa?",
                a: "Konsep edisi terbatas ala zine: tiap desain punya nomor edisi, tanggal rilis, dan satu varian warna saja. Begitu vol. 01 habis, tidak dicetak ulang.",
              },
              {
                q: "Kirimnya pakai apa?",
                a: "Kurir lokal (JNE/SiCepat/Instant sesuai zona). Ongkir ditampilkan random Rp 5.000–12.000 sebagai demo — pakai kode promo NTAPZUP buat gratis ongkir.",
              },
            ].map((f, i) => (
              <details key={i} className="nb-border-2 bg-paper group">
                <summary className="font-mono-x font-bold text-sm uppercase p-4 cursor-pointer list-none flex items-center justify-between hover:bg-paper-dark transition-colors">
                  <span className="flex items-center gap-3">
                    <span className="text-red font-display">Q{i + 1}.</span>
                    {f.q}
                  </span>
                  <span className="font-display text-lg transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-sm p-4 pt-0 leading-relaxed opacity-80">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center pb-6">
          <div className="speech inline-block mb-6 !rotate-[-1deg]">
            <p className="font-display text-lg">
              &ldquo;{STORE_INFO.motto}&rdquo;
            </p>
          </div>
          <div>
            <Link href="/shop" className="btn-primary inline-block px-10 py-4 text-sm font-bold">
              MULAI KOLEKSI EDISI PERTAMA →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
