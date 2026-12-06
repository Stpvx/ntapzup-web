"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { Product, UNIFORM_SPEC } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState(false);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      setTimeout(() => setError(false), 800);
      return;
    }
    addItem(product.id, size, qty);
    setToast(true);
    setTimeout(() => setToast(false), 2400);
  };

  return (
    <div className="space-y-5">
      {/* Size selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono-x text-xs uppercase tracking-wider font-bold">
            Pilih Ukuran:
          </span>
          <Link
            href="/size-chart"
            className="font-mono-x text-[10px] underline uppercase hover:text-red"
          >
            Size Chart →
          </Link>
        </div>
        <div className={`grid grid-cols-4 gap-2 ${error ? "animate-shake" : ""}`}>
          {product.sizes.map((s) => (
            <button
              key={s.size}
              onClick={() => setSize(s.size)}
              className={`py-3 font-mono-x font-bold text-sm border-3 transition-all ${
                size === s.size
                  ? "bg-ink text-paper border-ink nb-shadow-red"
                  : "bg-paper border-ink hover:bg-paper-dark nb-shadow-sm active:translate-x-0.5 active:translate-y-0.5"
              }`}
              title={`Lebar ${s.chest}cm × Panjang ${s.length}cm`}
            >
              {s.size}
            </button>
          ))}
        </div>
        {size && (
          <p className="font-mono-x text-[10px] mt-2 opacity-60">
            ✓ {product.sizes.find((s) => s.size === size)?.size} — Lebar{" "}
            {product.sizes.find((s) => s.size === size)?.chest}cm × Panjang{" "}
            {product.sizes.find((s) => s.size === size)?.length}cm (oversize
            fit)
          </p>
        )}
        {error && (
          <p className="font-mono-x text-xs text-red font-bold mt-2">
            ⚠ PILIH UKURAN DULU!
          </p>
        )}
      </div>

      {/* Qty */}
      <div className="flex items-center gap-4">
        <span className="font-mono-x text-xs uppercase tracking-wider font-bold">
          Jumlah:
        </span>
        <div className="flex items-center border-3 border-ink nb-shadow-sm bg-paper">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="px-4 py-2 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
            aria-label="Kurangi"
          >
            −
          </button>
          <span className="px-4 py-2 font-mono-x font-bold border-x-3 border-ink min-w-[50px] text-center">
            {qty}
          </span>
          <button
            onClick={() => setQty(qty + 1)}
            className="px-4 py-2 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
            aria-label="Tambah"
          >
            +
          </button>
        </div>
        <span className="font-mono-x text-[10px] opacity-50">
          max. tanpa batas (stok demo)
        </span>
      </div>

      {/* Warning no-return */}
      <div className="border-2 border-red bg-red/5 p-3 flex gap-2">
        <span className="font-display text-red text-lg leading-none">!</span>
        <p className="font-mono-x text-[10px] leading-relaxed text-ink/80">
          {UNIFORM_SPEC.noReturn}
        </p>
      </div>

      {/* Button */}
      <button
        onClick={handleAdd}
        className="btn-primary w-full py-4 text-sm font-bold"
      >
        + TAMBAH KE KERANJANG —{" "}
        {((product.price * qty) / 1000).toFixed(0)}K
      </button>

      {/* Toast — jelas terlihat di desktop & mobile */}
      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-[70] nb-border nb-shadow-red bg-paper p-4 animate-pop-in">
          <div className="flex gap-3 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images.cover}
              alt={product.name}
              className="w-12 h-12 object-cover border-2 border-ink shrink-0"
            />
            <div className="min-w-0">
              <p className="font-mono-x font-bold text-xs uppercase">
                ✓ Masuk keranjang!
              </p>
              <p className="font-mono-x text-[10px] mt-0.5 opacity-70 truncate">
                {product.name} · {size} × {qty}
              </p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Link
              href="/cart"
              className="btn-primary px-3 py-1.5 text-[10px] inline-block flex-1 text-center"
            >
              Lihat Cart
            </Link>
            <Link
              href="/checkout"
              className="btn-secondary px-3 py-1.5 text-[10px] inline-block flex-1 text-center"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
