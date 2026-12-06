"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

type SortKey = "newest" | "name" | "price-asc" | "price-desc";

const SERIES_FILTERS = [
  { key: "all", label: "Semua" },
  { key: "anime", label: "Anime" },
  { key: "comic", label: "Comics" },
  { key: "original", label: "NTAPZUP Originals" },
];

export default function ShopPage() {
  const [query, setQuery] = useState("");
  const [series, setSeries] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    let list: Product[] = [...PRODUCTS];

    // Filter series
    if (series === "anime") {
      list = list.filter((p) => p.tags.includes("anime"));
    } else if (series === "comic") {
      list = list.filter((p) => p.tags.includes("comic"));
    } else if (series === "original") {
      list = list.filter((p) => p.tags.includes("original"));
    }

    // Search
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.character.toLowerCase().includes(q) ||
          p.series.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    // Sort
    switch (sort) {
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort(
          (a, b) =>
            new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
        );
    }
    return list;
  }, [query, series, sort]);

  return (
    <div>
      {/* Header katalog */}
      <div className="border-b-3 border-ink bg-ink text-paper relative overflow-hidden">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-8 relative">
          <div className="font-jp text-[90px] absolute -right-4 -top-6 opacity-[0.07] select-none hidden md:block">
            商品目録
          </div>
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // KATALOG LENGKAP
          </div>
          <h1 className="font-display text-5xl md:text-6xl">
            SHOP <span className="font-jp text-xl opacity-40 align-middle">店</span>
          </h1>
          <p className="font-mono-x text-xs mt-3 text-paper/70 max-w-lg">
            {PRODUCTS.length} edisi terbatas. Semua ukuran S–XL, satu varian
            warna per desain. Stok ready — dikirim dari workshop kami.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-[73px] z-40 bg-paper border-b-3 border-ink">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari karakter / series / desain..."
              className="input-brutal text-xs !py-2 pl-9 pr-8"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            {/* Tombol hapus pencarian */}
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center font-mono-x font-bold border-2 border-ink bg-paper hover:bg-red hover:text-paper transition-colors"
                aria-label="Hapus pencarian"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter chips */}
          <div className="flex gap-1.5 flex-wrap">
            {SERIES_FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setSeries(f.key)}
                className={`font-mono-x text-[10px] uppercase tracking-wider px-3 py-1.5 border-2 border-ink transition-all ${
                  series === f.key
                    ? "bg-ink text-paper nb-shadow-red"
                    : "bg-paper hover:bg-paper-dark nb-shadow-sm"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="font-mono-x text-[10px] uppercase border-2 border-ink bg-paper px-2 py-1.5 nb-shadow-sm cursor-pointer"
          >
            <option value="newest">Terbaru</option>
            <option value="name">A-Z</option>
            <option value="price-asc">Harga ↑</option>
            <option value="price-desc">Harga ↓</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="font-mono-x text-[10px] uppercase tracking-wider opacity-50 mb-4">
          Menampilkan {filtered.length} / {PRODUCTS.length} edisi
          {query && ` · pencarian "${query}"`}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 nb-border bg-paper">
            <div className="font-display text-6xl opacity-20 mb-3">∅</div>
            <p className="font-mono-x text-sm uppercase tracking-wider">
              Nggak ketemu, bro.
            </p>
            <p className="font-mono-x text-[10px] opacity-50 mt-2">
              Coba kata kunci lain — misalnya &ldquo;anime&rdquo;, &ldquo;marvel&rdquo;,
              atau &ldquo;demon&rdquo;.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setSeries("all");
              }}
              className="btn-secondary mt-5 px-6 py-2.5 text-xs"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 8) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
