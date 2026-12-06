import Link from "next/link";
import { PRODUCTS, STORE_INFO, formatRupiah } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  const newest = [...PRODUCTS].sort(
    (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  );
  const heroProducts = newest.slice(0, 4);
  const rest = newest.slice(4);

  // Tiga mockup asli untuk kolase hero (desain nyata, bukan AI)
  const heroMockups = [
    {
      href: "/product/kuromi",
      src: "/images/products/kuromi-1.jpg",
      label: "ED.001 — KUROMI",
      alt: "Mockup kaos KUROMI: KURUMU NUI",
    },
    {
      href: "/product/zero-two",
      src: "/images/products/zero-two-1.jpg",
      label: "ED.002 — ZERO TWO",
      alt: "Mockup kaos ZERO TWO 002",
    },
    {
      href: "/product/saitama",
      src: "/images/products/saitama-1.jpg",
      label: "ED.004 — SAITAMA",
      alt: "Mockup kaos SAITAMA: HERO FOR FUN",
    },
  ];

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative border-b-3 border-ink overflow-hidden">
        <div className="absolute inset-0 speed-lines opacity-30" />
        {/* Jepang dekoratif besar */}
        <div className="absolute -right-8 top-8 font-jp text-[120px] leading-none text-ink/5 select-none hidden lg:block writing-vertical">
          週刊NTAPZUP
        </div>

        <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Kiri: Tipografi */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="edition-badge">VOL. 01 · 2026</div>
                <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red font-bold animate-blink">
                  ● GRAND OPENING
                </div>
              </div>

              <h1 className="font-display leading-[0.9] text-[clamp(2.8rem,9vw,6.5rem)]">
                SETIAP KAOS
                <br />
                ADALAH
                <br />
                <span className="text-red bg-ink px-2">EDISI</span>
                <br />
                TERBATAS.
              </h1>

              <p className="font-mono-x text-sm mt-6 max-w-md leading-relaxed">
                NTAPZUP nggak cuma jual kaos — tiap drop dicetak seperti
                majalah/zine edisi terbatas. Pop culture, anime, dan desain
                original. 10 edisi pertama.{" "}
                <span className="bg-red text-paper px-1 font-bold">
                  40% OFF
                </span>{" "}
                selama grand opening.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/shop" className="btn-primary px-8 py-4 text-sm font-bold">
                  BUKA KATALOG →
                </Link>
                <Link href="/about" className="btn-secondary px-8 py-4 text-sm">
                  Tentang NTAPZUP
                </Link>
              </div>

              {/* Kolase mockup — versi mobile (scroll horizontal) */}
              <div className="lg:hidden mt-8">
                <div className="font-mono-x text-[9px] uppercase tracking-[3px] opacity-60 mb-3">
                  ▼ EDISI PERDANA — MOCKUP ASLI
                </div>
                <div className="flex gap-4 overflow-x-auto pb-3 snap-x -mx-1 px-1">
                  {heroMockups.map((m, i) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      className={`shrink-0 w-[42%] snap-start polaroid ${
                        i === 0 ? "-rotate-2" : i === 1 ? "rotate-1" : "-rotate-1"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.src}
                        alt={m.alt}
                        className="w-full aspect-square object-cover img-poster"
                      />
                      <div className="font-mono-x text-[8px] text-center uppercase tracking-wider py-1">
                        {m.label}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Kanan: Kolase mockup asli + background AI */}
            <div className="relative hidden lg:block">
              <div className="nb-border nb-shadow-red rotate-1 bg-paper p-2 relative">
                <div className="relative aspect-[16/10] overflow-hidden border-2 border-ink">
                  {/* Background pop-art (AI) — mockup asli di atasnya */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/misc/hero-bg.jpg"
                    alt=""
                    aria-hidden
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-paper/10" />

                  {/* Mockup asli #1 */}
                  <Link
                    href={heroMockups[0].href}
                    className="absolute block w-[37%] top-[8%] left-[2%] -rotate-6 polaroid hover:z-10"
                    title={heroMockups[0].label}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={heroMockups[0].src}
                      alt={heroMockups[0].alt}
                      className="w-full aspect-square object-cover img-poster"
                    />
                    <div className="font-mono-x text-[8px] text-center uppercase tracking-wider py-0.5">
                      ED.001
                    </div>
                  </Link>

                  {/* Mockup asli #2 */}
                  <Link
                    href={heroMockups[1].href}
                    className="absolute block w-[35%] top-[12%] right-[4%] rotate-[4deg] polaroid hover:z-10"
                    title={heroMockups[1].label}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={heroMockups[1].src}
                      alt={heroMockups[1].alt}
                      className="w-full aspect-square object-cover img-poster"
                    />
                    <div className="font-mono-x text-[8px] text-center uppercase tracking-wider py-0.5">
                      ED.002
                    </div>
                  </Link>

                  {/* Mockup asli #3 */}
                  <Link
                    href={heroMockups[2].href}
                    className="absolute block w-[34%] bottom-[4%] left-[33%] -rotate-2 polaroid hover:z-10"
                    title={heroMockups[2].label}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={heroMockups[2].src}
                      alt={heroMockups[2].alt}
                      className="w-full aspect-square object-cover img-poster"
                    />
                    <div className="font-mono-x text-[8px] text-center uppercase tracking-wider py-0.5">
                      ED.004
                    </div>
                  </Link>
                </div>
                <div className="tape" style={{ top: "10px", right: "44px" }}>
                  VOL. 01
                </div>
              </div>

              {/* Sticker motto */}
              <div className="speech absolute -bottom-6 -left-6 max-w-[240px] rotate-[-3deg] bg-paper">
                <p className="font-display text-sm leading-tight">
                  &ldquo;{STORE_INFO.motto}&rdquo;
                </p>
                <p className="font-jp text-[10px] opacity-50 mt-1">
                  ステイ・アップズ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hazard bawah hero */}
        <div className="hazard h-5" />
      </section>

      {/* ===== STAT BAR ===== */}
      <section className="border-b-3 border-ink bg-ink text-paper">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono-x text-center">
          <div>
            <div className="font-display text-3xl text-red">10</div>
            <div className="text-[10px] uppercase tracking-[2px] opacity-60">
              Edisi Terbatas
            </div>
          </div>
          <div>
            <div className="font-display text-3xl text-red">40%</div>
            <div className="text-[10px] uppercase tracking-[2px] opacity-60">
              Grand Opening Off
            </div>
          </div>
          <div>
            <div className="font-display text-3xl text-red">24s</div>
            <div className="text-[10px] uppercase tracking-[2px] opacity-60">
              Combed Cotton
            </div>
          </div>
          <div>
            <div className="font-display text-3xl text-red">DTF</div>
            <div className="text-[10px] uppercase tracking-[2px] opacity-60">
              Sablon Premium
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEWEST DROP (muncul satu per satu) ===== */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red font-bold mb-1">
              // FRESH FROM THE PRESS
            </div>
            <h2 className="font-display text-3xl md:text-4xl">
              EDISI TERBARU <span className="font-jp text-lg opacity-40">新作</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-mono-x text-xs uppercase underline hover:text-red shrink-0"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {heroProducts.map((p, i) => (
            <Reveal key={p.id} delay={i * 130}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== LOOKBOOK STRIP (auto-scroll) ===== */}
      <section className="border-y-3 border-ink bg-paper-dark overflow-hidden">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-end justify-between mb-5 gap-4">
            <div>
              <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red font-bold mb-1">
                // STYLING LOOKBOOK
              </div>
              <h2 className="font-display text-3xl md:text-4xl">
                LOOKBOOK <span className="font-jp text-lg opacity-40">着こなし</span>
              </h2>
            </div>
          </div>

          {/* Strip auto-scroll: produk lewat satu per satu */}
          <div className="marquee-pause relative">
            <div className="flex gap-4 w-max animate-marquee-slow py-2">
              {[...PRODUCTS, ...PRODUCTS].map((p, i) => (
                <Link
                  key={`${p.id}-${i}`}
                  href={`/product/${p.slug}`}
                  className="group shrink-0 w-[180px] nb-border-2 nb-shadow-sm bg-paper nb-hover"
                >
                  <div className="relative aspect-[3/4] overflow-hidden border-b-2 border-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images.model}
                      alt={`Lookbook ${p.name}`}
                      className="w-full h-full object-cover img-poster group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-ink/85 text-paper font-mono-x text-[9px] uppercase tracking-wider py-1 px-2 text-center truncate">
                      {p.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            {/* Fade tepi */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper-dark to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper-dark to-transparent" />
          </div>
          <p className="font-mono-x text-[9px] opacity-40 mt-3 uppercase">
            * Foto lookbook dihasilkan AI untuk preview styling — mockup desain
            asli ada di tiap halaman edisi.
          </p>
        </div>
      </section>

      {/* ===== REKOMENDASI (animasi satu per satu) ===== */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-6">
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red font-bold mb-1">
            // REKOMENDASI REDAKSI
          </div>
          <h2 className="font-display text-3xl md:text-4xl">
            PILIHAN UNTUKMU <span className="font-jp text-lg opacity-40">おすすめ</span>
          </h2>
          <p className="font-mono-x text-[10px] opacity-50 mt-2 uppercase tracking-wider">
            Enam edisi lain yang layak kamu koleksi — muncul satu per satu.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 150}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/shop" className="btn-ink px-10 py-4 inline-block text-sm font-bold">
            KATALOG LENGKAP — 10 EDISI →
          </Link>
        </div>
      </section>

      {/* ===== PROMO BANNER ===== */}
      <section className="border-t-3 border-ink bg-ink text-paper">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center relative overflow-hidden">
          <div className="halftone-red absolute inset-0 opacity-20" />
          <div className="relative">
            <div className="font-mono-x text-[10px] uppercase tracking-[4px] text-red mb-3">
              /// PROMO GRAND OPENING ///
            </div>
            <h3 className="font-display text-3xl md:text-5xl leading-tight">
              SEMUA EDISI <span className="text-red">{formatRupiah(96000)}</span>
              <br />
              <span className="text-paper/50 line-through text-2xl">
                {formatRupiah(160000)}
              </span>{" "}
              <span className="text-red">-40%</span>
            </h3>
            <p className="font-mono-x text-xs uppercase tracking-[2px] mt-4 text-paper/70">
              + Paket kode promo{" "}
              <span className="bg-red px-2 py-0.5 font-bold">NTAPZUP</span> =
              GRATIS ONGKIR se-Indonesia
            </p>
            <Link
              href="/shop"
              className="btn-primary inline-block mt-6 px-10 py-4 text-sm font-bold"
            >
              KLAIM SEKARANG →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
