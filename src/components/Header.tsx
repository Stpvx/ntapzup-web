"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatRupiah } from "@/lib/products";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/size-chart", label: "Size Chart" },
  { href: "/care", label: "Care" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const {
    count,
    detailed,
    subtotal,
    shipping,
    total,
    promoApplied,
    updateQty,
    removeItem,
  } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Tutup drawer saat pindah halaman
  useEffect(() => {
    setCartOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Ticker atas */}
      <div className="bg-ink text-paper overflow-hidden border-b-3 border-ink">
        <div className="animate-marquee whitespace-nowrap py-1.5 font-mono-x text-[11px] tracking-[3px] uppercase">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <span key={i} className="mx-4">
                ✦ NTAPZUP DROP 01 — 10 EDISI TERBATAS ✦ GRAND OPENING SALE 40%
                OFF ✦ KODE PROMO{" "}
                <span className="text-red font-bold">NTAPZUP</span> = GRATIS
                ONGKIR ✦
              </span>
            ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-paper border-b-3 border-ink">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo-portrait.png"
              alt="NTAPZUP logo"
              className="w-11 h-11 object-contain border-2 border-ink nb-shadow-sm group-hover:rotate-3 transition-transform"
            />
            <div className="hidden sm:block leading-none">
              <div className="font-display text-2xl tracking-wide">
                NTAPZ<span className="text-red">UP</span>
              </div>
              <div className="font-mono-x text-[9px] tracking-[2px] uppercase opacity-60">
                Zine Store · Vol.01
              </div>
            </div>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`nav-link ${
                  pathname === n.href ? "active font-bold" : ""
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="hidden md:inline-block btn-primary text-xs px-4 py-2"
            >
              Belanja Sekarang
            </Link>

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative btn-secondary px-4 py-2 text-xs flex items-center gap-2"
              aria-label="Buka keranjang"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="font-mono-x font-bold">CART</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-red text-paper font-mono-x text-[11px] font-bold w-5 h-5 flex items-center justify-center border-2 border-ink rounded-full">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden btn-secondary p-2"
              aria-label="Menu"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                {menuOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav — slide down dengan animasi */}
        {menuOpen && (
          <nav className="md:hidden border-t-3 border-ink bg-paper-dark animate-slide-down">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`font-mono-x text-sm uppercase tracking-wider py-3.5 px-2 border-b-2 border-ink/10 ${
                    pathname === n.href ? "text-red font-bold" : ""
                  }`}
                >
                  → {n.label}
                </Link>
              ))}
              <Link
                href="/shop"
                className="btn-primary text-center px-4 py-3.5 text-xs font-bold mt-3"
              >
                BELANJA SEKARANG →
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* ===== CART DRAWER ===== */}
      {cartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="absolute inset-0 bg-ink/60 animate-fade-in"
            onClick={() => setCartOpen(false)}
          />
          <aside className="relative w-full max-w-md h-full bg-paper border-l-3 border-ink overflow-y-auto animate-slide-in-right">
            <div className="sticky top-0 bg-ink text-paper px-5 py-4 flex items-center justify-between z-10">
              <h2 className="font-display text-xl">
                KERANJANG{" "}
                <span className="font-jp text-sm opacity-70 ml-1">買い物カゴ</span>
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="font-mono-x border-2 border-paper px-2 py-1 hover:bg-red transition-colors"
              >
                TUTUP ✕
              </button>
            </div>

            <div className="p-5">
              {detailed.length === 0 ? (
                <div className="text-center py-16">
                  <div className="halftone-light w-24 h-24 mx-auto mb-4 flex items-center justify-center border-3 border-ink nb-shadow">
                    <span className="font-display text-3xl opacity-30">?</span>
                  </div>
                  <p className="font-mono-x text-sm uppercase tracking-wider">
                    Keranjang masih kosong
                  </p>
                  <Link
                    href="/shop"
                    className="btn-primary inline-block mt-4 px-6 py-3 text-xs"
                  >
                    Lihat Koleksi
                  </Link>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {detailed.map((item) => (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex gap-3 border-2 border-ink nb-shadow-sm bg-paper p-2"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.images.cover}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover border-2 border-ink"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-mono-x font-bold text-xs uppercase truncate">
                            {item.product.name}
                          </div>
                          <div className="font-mono-x text-[10px] opacity-70">
                            Size {item.size} · {item.product.color}
                          </div>
                          {/* Qty stepper — bisa tambah/kurang/remove langsung */}
                          <div className="flex items-center justify-between mt-2 gap-2">
                            <div className="flex items-center border-2 border-ink bg-paper">
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.qty - 1)
                                }
                                className="px-2.5 py-1 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
                                aria-label={`Kurangi ${item.product.name}`}
                              >
                                −
                              </button>
                              <span className="px-2.5 py-1 font-mono-x font-bold text-xs border-x-2 border-ink min-w-[34px] text-center">
                                {item.qty}
                              </span>
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.qty + 1)
                                }
                                className="px-2.5 py-1 font-mono-x font-bold hover:bg-red hover:text-paper transition-colors"
                                aria-label={`Tambah ${item.product.name}`}
                              >
                                +
                              </button>
                            </div>
                            <span className="font-mono-x text-xs font-bold text-red">
                              {formatRupiah(item.subtotal)}
                            </span>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.size)}
                            className="font-mono-x text-[9px] uppercase underline opacity-50 hover:opacity-100 hover:text-red mt-1.5"
                          >
                            Hapus item ini
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-3 border-ink pt-4 space-y-2 font-mono-x text-sm">
                    <div className="flex justify-between">
                      <span className="uppercase text-xs">Subtotal</span>
                      <span className="font-bold">{formatRupiah(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="uppercase text-xs">
                        Ongkir{" "}
                        {promoApplied && (
                          <span className="text-red line-through">
                            {formatRupiah(shipping)}
                          </span>
                        )}
                      </span>
                      <span
                        className={`font-bold ${
                          promoApplied ? "text-red" : ""
                        }`}
                      >
                        {promoApplied
                          ? "GRATIS!"
                          : formatRupiah(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t-2 border-ink pt-2 text-base">
                      <span className="uppercase font-bold">Total</span>
                      <span className="font-bold text-red">
                        {formatRupiah(total)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/cart"
                    className="btn-primary block text-center px-6 py-4 mt-6 text-sm"
                  >
                    Lanjut ke Keranjang →
                  </Link>
                  <Link
                    href="/checkout"
                    className="btn-ink block text-center px-6 py-4 mt-3 text-sm"
                  >
                    Checkout Langsung ⚡
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
