import Link from "next/link";
import { Product, formatRupiah } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block nb-border nb-shadow nb-hover bg-paper"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden border-b-3 border-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images.cover}
          alt={product.name}
          className="w-full h-full object-cover img-poster group-hover:scale-105 transition-transform duration-300"
        />
        {/* Edition badge */}
        <div className="absolute top-2 left-2 edition-badge">
          {product.edition}
        </div>
        {/* Discount badge */}
        <div className="absolute top-2 right-2 bg-red text-paper font-display text-sm px-2 py-0.5 border-2 border-ink rotate-3">
          -{product.discount}%
        </div>
        {/* Stock label */}
        <div className="absolute bottom-2 left-2 font-mono-x text-[9px] uppercase tracking-wider bg-paper border-2 border-ink px-2 py-0.5">
          READY STOCK
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-mono-x text-[9px] uppercase tracking-[1px] px-1.5 py-0.5 bg-paper-dark border border-ink">
            {product.series}
          </span>
          <span className="font-mono-x text-[9px] uppercase" style={{ color: product.themeColor }}>
            {product.color}
          </span>
        </div>
        <h3 className="font-display text-lg leading-tight group-hover:text-red transition-colors">
          {product.name}
        </h3>
        <p className="font-mono-x text-[10px] opacity-60 uppercase tracking-wide mt-0.5 truncate">
          {product.character}
        </p>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="font-mono-x font-bold text-red text-sm">
            {formatRupiah(product.price)}
          </span>
          <span className="font-mono-x text-[11px] line-through opacity-40">
            {formatRupiah(product.priceOriginal)}
          </span>
        </div>
      </div>
    </Link>
  );
}
