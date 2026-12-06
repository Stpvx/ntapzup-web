import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { PRODUCTS, getProduct, formatRupiah, UNIFORM_SPEC } from "@/lib/products";
import Gallery from "@/components/Gallery";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Tidak ditemukan" };
  return {
    title: product.name,
    description: `${product.tagline} — Kaos oversize ${product.color} ${product.series}. ${formatRupiah(product.price)} (grand opening -40%).`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b-3 border-ink bg-paper-dark">
        <div className="max-w-6xl mx-auto px-4 py-2.5 font-mono-x text-[10px] uppercase tracking-wider flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-red">
            Home
          </Link>
          <span className="opacity-40">/</span>
          <Link href="/shop" className="hover:text-red">
            Shop
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-red font-bold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Kiri: Gallery */}
          <Gallery product={product} />

          {/* Kanan: Info & Buy */}
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="edition-badge">{product.edition}</span>
              <span className="font-mono-x text-[10px] uppercase tracking-wider border-2 border-ink px-2 py-0.5">
                {product.series}
              </span>
              <span className="font-mono-x text-[10px] uppercase tracking-wider bg-ink text-paper px-2 py-0.5">
                {product.color}
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl leading-[0.95]">
              {product.name}
            </h1>
            <p className="font-mono-x text-xs mt-3 opacity-70 leading-relaxed">
              {product.tagline}
            </p>
            <p className="font-mono-x text-[10px] mt-1 opacity-50 uppercase">
              Origin: {product.origin}
            </p>

            {/* Harga */}
            <div className="flex items-baseline gap-3 mt-6 border-y-3 border-ink py-4">
              <span className="font-display text-4xl text-red">
                {formatRupiah(product.price)}
              </span>
              <span className="font-mono-x text-sm line-through opacity-40">
                {formatRupiah(product.priceOriginal)}
              </span>
              <span className="bg-red text-paper font-display text-sm px-2 py-0.5 border-2 border-ink rotate-2">
                -{product.discount}%
              </span>
            </div>
            <p className="font-mono-x text-[10px] mt-2 opacity-50">
              Harga sama untuk semua ukuran S–XL · Grand opening sale
            </p>

            {/* Add to cart */}
            <div className="mt-8">
              <AddToCart product={product} />
            </div>

            {/* Deskripsi produk — format standar NTAPZUP */}
            <div className="mt-10 nb-border-2 bg-paper p-4">
              <div className="font-mono-x text-[10px] uppercase tracking-[2px] text-red font-bold mb-2">
                // DESKRIPSI PRODUK
              </div>
              <p className="text-sm leading-relaxed">
                Kaos lengan pendek oversize{" "}
                <strong className="font-display">{product.name}</strong> —{" "}
                {product.series}, {product.edition} NTAPZUP. {product.tagline}
              </p>
              <ul className="mt-3 space-y-1.5 font-mono-x text-xs leading-relaxed">
                <li>• Bahan: {UNIFORM_SPEC.bahan}</li>
                <li>• Sablon: {UNIFORM_SPEC.sablon}</li>
                <li>• Potongan: {UNIFORM_SPEC.potongan} — boxy fit, S–XL</li>
                <li>• Warna: {product.color}</li>
                <li>• Ukuran: S · M · L · XL — toleransi jahitan 1–3 cm</li>
                <li>
                  • Harga: {formatRupiah(product.price)} (normal{" "}
                  {formatRupiah(product.priceOriginal)}) — Grand Opening -{product.discount}%
                </li>
              </ul>
              <p className="font-mono-x text-[10px] mt-3 opacity-60 leading-relaxed">
                {UNIFORM_SPEC.bahanDesc} {UNIFORM_SPEC.sablonDesc}
              </p>
              <p className="font-mono-x text-[10px] mt-2 text-red/80 leading-relaxed font-bold">
                Edisi terbatas — begitu habis tidak dicetak ulang.{" "}
                {UNIFORM_SPEC.noReturn}
              </p>
              <div className="flex gap-3 mt-4">
                <Link
                  href="/size-chart"
                  className="btn-secondary px-4 py-2 text-[10px] inline-block"
                >
                  Size Chart
                </Link>
                <Link
                  href="/care"
                  className="btn-secondary px-4 py-2 text-[10px] inline-block"
                >
                  Care Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="border-t-3 border-ink bg-paper-dark">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h2 className="font-display text-3xl mb-6">
            EDISI LAINNYA <span className="font-jp text-sm opacity-40">他の作品</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
