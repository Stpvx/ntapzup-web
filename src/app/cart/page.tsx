"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatRupiah, UNIFORM_SPEC } from "@/lib/products";

export default function CartPage() {
  const {
    detailed,
    subtotal,
    shipping,
    promoApplied,
    total,
    updateQty,
    removeItem,
    clearCart,
    applyPromo,
    removePromo,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoMsg, setPromoMsg] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handlePromo = () => {
    if (!promoCode.trim()) return;
    const result = applyPromo(promoCode);
    setPromoMsg(result);
    if (result.ok) setPromoCode("");
  };

  return (
    <div>
      {/* Header */}
      <div className="border-b-3 border-ink bg-ink text-paper">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // REVIEW PESANAN
          </div>
          <h1 className="font-display text-5xl">
            KERANJANG <span className="font-jp text-xl opacity-40 align-middle">買物</span>
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {detailed.length === 0 ? (
          /* Keranjang kosong */
          <div className="text-center py-24 nb-border bg-paper relative overflow-hidden">
            <div className="halftone-light absolute inset-0" />
            <div className="relative">
              <div className="font-jp text-7xl opacity-10 mb-4">空</div>
              <h2 className="font-display text-3xl mb-2">
                KERANJANG KOSONG
              </h2>
              <p className="font-mono-x text-xs opacity-60 uppercase tracking-wider">
                Waktunya berburu edisi terbatas.
              </p>
              <Link
                href="/shop"
                className="btn-primary inline-block mt-6 px-8 py-4 text-sm font-bold"
              >
                BUKA KATALOG →
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Kiri: List item */}
            <div className="lg:col-span-2 space-y-4">
              {detailed.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="nb-border bg-paper p-4 flex gap-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.images.cover}
                    alt={item.product.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 object-cover border-2 border-ink shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="font-display text-lg leading-tight hover:text-red transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <div className="font-mono-x text-[10px] uppercase opacity-60 mt-1">
                          {item.product.edition} · Size {item.size} ·{" "}
                          {item.product.color}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.size)}
                        className="font-mono-x text-[10px] border-2 border-ink px-2 py-1 hover:bg-red hover:text-paper hover:border-red transition-colors shrink-0"
                        aria-label={`Hapus ${item.product.name}`}
                      >
                        HAPUS ✕
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                      {/* Qty stepper */}
                      <div className="flex items-center border-2 border-ink bg-paper">
                        <button
                          onClick={() =>
                            updateQty(item.productId, item.size, item.qty - 1)
                          }
                          className="px-3 py-1.5 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
                          aria-label="Kurangi"
                        >
                          −
                        </button>
                        <span className="px-3 py-1.5 font-mono-x font-bold border-x-2 border-ink min-w-[40px] text-center text-sm">
                          {item.qty}
                        </span>
                        <button
                          onClick={() =>
                            updateQty(item.productId, item.size, item.qty + 1)
                          }
                          className="px-3 py-1.5 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
                          aria-label="Tambah"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="font-mono-x text-[10px] opacity-50">
                          {formatRupiah(item.product.price)} × {item.qty}
                        </div>
                        <div className="font-mono-x font-bold text-red text-lg">
                          {formatRupiah(item.subtotal)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Action row */}
              <div className="flex justify-between items-center pt-2">
                <Link
                  href="/shop"
                  className="font-mono-x text-xs uppercase underline hover:text-red"
                >
                  ← Lanjut belanja
                </Link>
                <button
                  onClick={clearCart}
                  className="font-mono-x text-[10px] uppercase opacity-50 hover:opacity-100 hover:text-red transition-all"
                >
                  Kosongkan keranjang
                </button>
              </div>
            </div>

            {/* Kanan: Summary */}
            <div className="space-y-4">
              <div className="nb-border nb-shadow bg-paper p-5 sticky top-28">
                <h2 className="font-display text-2xl mb-5">
                  RINGKASAN <span className="font-jp text-xs opacity-40">合計</span>
                </h2>

                {/* Promo */}
                <div className="mb-5">
                  {promoApplied ? (
                    <div className="border-2 border-red bg-red/10 p-3">
                      <div className="flex items-center justify-between">
                        <div className="font-mono-x text-xs font-bold text-red uppercase">
                          ✓ PROMO NTAPZUP AKTIF
                        </div>
                        <button
                          onClick={() => {
                            removePromo();
                            setPromoMsg(null);
                          }}
                          className="font-mono-x text-[9px] underline opacity-60 hover:opacity-100"
                        >
                          hapus
                        </button>
                      </div>
                      <p className="font-mono-x text-[10px] mt-1 text-ink/70">
                        Ongkir jadi GRATIS (Rp 0)
                      </p>
                    </div>
                  ) : (
                    <>
                      <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-2 opacity-70">
                        Kode Promo:
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handlePromo()}
                          placeholder="NTAPZUP"
                          className="input-brutal text-xs !py-2 uppercase flex-1"
                        />
                        <button
                          onClick={handlePromo}
                          className="btn-ink px-4 py-2 text-[10px]"
                        >
                          PAKE
                        </button>
                      </div>
                      {promoMsg && (
                        <p
                          className={`font-mono-x text-[10px] mt-2 ${
                            promoMsg.ok ? "text-red font-bold" : "text-ink/60"
                          }`}
                        >
                          {promoMsg.message}
                        </p>
                      )}
                      <p className="font-mono-x text-[9px] opacity-40 mt-1.5 uppercase">
                        Hint: coba &ldquo;NTAPZUP&rdquo; ;)
                      </p>
                    </>
                  )}
                </div>

                {/* Ongkir info */}
                <div className="border-2 border-ink/20 bg-paper-dark p-3 mb-5">
                  <div className="font-mono-x text-[9px] uppercase tracking-wider opacity-60 mb-1">
                    ONGKIR (ZONA RANDOM)
                  </div>
                  <div className="font-mono-x text-xs">
                    Estimasi kurir lokal:{" "}
                    <span className="font-bold">
                      {promoApplied ? (
                        <>
                          <span className="line-through opacity-40 mr-1">
                            {formatRupiah(shipping)}
                          </span>
                          GRATIS
                        </>
                      ) : (
                        formatRupiah(shipping)
                      )}
                    </span>
                  </div>
                  <p className="font-mono-x text-[8px] opacity-40 mt-1">
                    * Tarif acak Rp 5.000–12.000 · gratis dengan kode promo
                  </p>
                </div>

                {/* Totals */}
                <div className="space-y-2 font-mono-x text-sm border-t-2 border-ink/20 pt-4">
                  <div className="flex justify-between">
                    <span className="text-xs uppercase opacity-60">
                      Subtotal ({detailed.length} item)
                    </span>
                    <span className="font-bold">{formatRupiah(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs uppercase opacity-60">Ongkir</span>
                    <span
                      className={`font-bold ${
                        promoApplied ? "text-red" : ""
                      }`}
                    >
                      {promoApplied
                        ? "GRATIS"
                        : formatRupiah(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t-3 border-ink pt-3 text-lg">
                    <span className="font-display">TOTAL</span>
                    <span className="font-bold text-red">
                      {formatRupiah(total)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="btn-primary block text-center py-4 mt-6 text-sm font-bold"
                >
                  LANJUT CHECKOUT →
                </Link>

                <p className="font-mono-x text-[9px] opacity-40 mt-3 text-center leading-relaxed uppercase">
                  {UNIFORM_SPEC.noReturn}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
