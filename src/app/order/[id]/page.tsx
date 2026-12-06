"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart, Order } from "@/lib/cart";
import { formatRupiah } from "@/lib/products";

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Baca order dari localStorage
    try {
      const raw = localStorage.getItem("ntapzup_order_v1");
      if (raw) {
        const parsed: Order = JSON.parse(raw);
        setOrder(parsed);
      }
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const copyId = () => {
    if (order) {
      navigator.clipboard?.writeText(order.id).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="font-display text-4xl animate-blink">◉</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="font-jp text-7xl opacity-10 mb-4">？</div>
        <h1 className="font-display text-4xl mb-2">PESANAN TIDAK DITEMUKAN</h1>
        <p className="font-mono-x text-xs opacity-60 uppercase mb-6">
          ID pesanan salah atau datanya sudah terhapus.
        </p>
        <Link href="/shop" className="btn-primary inline-block px-8 py-4 text-sm font-bold">
          KEMBALI BELANJA →
        </Link>
      </div>
    );
  }

  const orderDate = new Date(order.date);
  const dateStr = orderDate.toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });

  return (
    <div>
      {/* Success header */}
      <div className="bg-ink text-paper border-b-3 border-ink">
        <div className="hazard-red h-4" />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center relative overflow-hidden">
          <div className="halftone-red absolute inset-0 opacity-15" />
          <div className="relative">
            <div className="stamp inline-block mb-4 !rotate-[-3deg] text-sm">
              ✓ PEMBAYARAN DITERIMA
            </div>
            <h1 className="font-display text-4xl md:text-6xl leading-none">
              ARIGATOU GOZAIMASU<span className="text-red">!</span>
            </h1>
            <p className="font-mono-x text-xs uppercase tracking-[3px] mt-3 text-paper/70">
              Terima kasih sudah memesan di NTAPZUP
            </p>
            <p className="font-jp text-xs text-paper/40 mt-1">
              ご注文ありがとうございます
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Order ID */}
        <div className="nb-border nb-shadow bg-paper p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-mono-x text-[10px] uppercase tracking-[2px] opacity-50 mb-1">
              NOMOR PESANAN
            </div>
            <button
              onClick={copyId}
              className="font-display text-2xl md:text-3xl hover:text-red transition-colors"
              title="Klik untuk copy"
            >
              {order.id}
            </button>
            <p className="font-mono-x text-[9px] opacity-40 mt-1 uppercase">
              {copied ? "✓ tersalin ke clipboard!" : "klik ID untuk copy · simpan baik-baik"}
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono-x text-[10px] uppercase tracking-[2px] opacity-50 mb-1">
              TANGGAL
            </div>
            <div className="font-mono-x text-xs font-bold">{dateStr}</div>
            <div className="mt-2 bg-ink text-paper font-mono-x text-[10px] uppercase tracking-wider px-2.5 py-1 inline-block">
              STATUS: {order.status} ✓
            </div>
          </div>
        </div>

        {/* Timeline status */}
        <div className="nb-border bg-paper p-6">
          <h2 className="font-display text-2xl mb-6">
            ALUR PESANANMU <span className="font-jp text-xs opacity-40">注文の流れ</span>
          </h2>

          <div className="space-y-0">
            {[
              {
                title: "Pembayaran diterima",
                desc: "Pesanan kamu tercatat LUNAS penuh.",
                done: true,
                current: false,
              },
              {
                title: "Pesanan diproses & dikemas",
                desc: "Tim kami QC + packing kaosmu (estimasi 1–2 hari kerja).",
                done: false,
                current: true,
              },
              {
                title: "Diserahkan ke kurir",
                desc: "Nomor resi dikirim ke WhatsApp/email yang kamu daftarkan.",
                done: false,
                current: false,
              },
              {
                title: "Paket sampai tujuan",
                desc: "Lihat halaman Care Guide agar sablon awet lama ya!",
                done: false,
                current: false,
              },
            ].map((step, i, arr) => (
              <div key={i} className="flex gap-4">
                {/* Kolom rail */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 shrink-0 border-3 flex items-center justify-center font-display text-sm ${
                      step.done
                        ? "bg-red text-paper border-ink"
                        : step.current
                        ? "bg-ink text-paper border-ink animate-blink"
                        : "bg-paper text-ink/30 border-ink/30"
                    }`}
                  >
                    {step.done ? "✓" : i + 1}
                  </div>
                  {i < arr.length - 1 && (
                    <div
                      className={`w-0.5 flex-1 min-h-[36px] ${
                        step.done ? "bg-ink" : "bg-ink/20"
                      }`}
                    />
                  )}
                </div>
                {/* Konten */}
                <div className={`pb-6 ${i === arr.length - 1 ? "pb-0" : ""}`}>
                  <div
                    className={`font-mono-x font-bold text-sm uppercase ${
                      step.done || step.current ? "" : "opacity-40"
                    }`}
                  >
                    {step.title}
                    {step.current && (
                      <span className="ml-2 text-red text-[10px]">
                        ● SEDANG BERJALAN
                      </span>
                    )}
                  </div>
                  <p
                    className={`font-mono-x text-[11px] mt-1 ${
                      step.done || step.current ? "opacity-70" : "opacity-30"
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail item */}
        <div className="nb-border bg-paper p-5">
          <h2 className="font-display text-2xl mb-4">DETAIL PESANAN</h2>
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 border-b border-ink/10 pb-3 last:border-0 last:pb-0"
              >
                <Link href={`/product/${item.slug}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/products/${
                      item.slug === "aetherwing" || item.slug === "urban-punk-crocodile"
                        ? `cover-${item.slug}-1`
                        : item.slug === "superman"
                        ? "cover-superman-1"
                        : item.slug === "fantastic-four"
                        ? "cover-fantastic-four-1"
                        : item.slug === "akaza" || item.slug === "kamado"
                        ? `${item.slug}-3`
                        : `${item.slug}-1`
                    }.jpg`}
                    alt={item.name}
                    className="w-14 h-14 object-cover border-2 border-ink hover:opacity-80"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.slug}`}
                    className="font-mono-x text-xs font-bold uppercase hover:text-red truncate block"
                  >
                    {item.name}
                  </Link>
                  <div className="font-mono-x text-[10px] opacity-50">
                    Size {item.size} × {item.qty}
                  </div>
                </div>
                <div className="font-mono-x text-xs font-bold shrink-0">
                  {formatRupiah(item.price * item.qty)}
                </div>
              </div>
            ))}
          </div>

          {/* Biaya */}
          <div className="border-t-3 border-ink mt-4 pt-4 space-y-1.5 font-mono-x text-xs">
            <div className="flex justify-between">
              <span className="uppercase opacity-60">Subtotal</span>
              <span className="font-bold">{formatRupiah(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="uppercase opacity-60">
                Ongkir {order.promoApplied && "→ promo NTAPZUP"}
              </span>
              <span className={`font-bold ${order.promoApplied ? "text-red" : ""}`}>
                {order.promoApplied ? "GRATIS" : formatRupiah(order.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-base border-t-2 border-ink/20 pt-2">
              <span className="font-display">TOTAL DIBAYAR</span>
              <span className="font-bold text-red">
                {formatRupiah(order.total)}
              </span>
            </div>
          </div>

          {/* Pengiriman ke */}
          <div className="border-t-2 border-ink/20 mt-4 pt-4">
            <div className="font-mono-x text-[10px] uppercase tracking-[2px] opacity-50 mb-1">
              KIRIM KE
            </div>
            <div className="text-sm">
              <strong>{order.customer.name}</strong> · {order.customer.phone}
              <br />
              <span className="text-sm opacity-80">{order.customer.address}</span>
              {order.customer.notes && (
                <p className="font-mono-x text-[10px] opacity-60 mt-1">
                  Catatan: {order.customer.notes}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Reminder penting */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/care"
            className="nb-border nb-hover bg-paper p-4 block group"
          >
            <div className="font-mono-x text-[10px] uppercase tracking-[2px] text-red font-bold mb-1">
              // LANGKAH SELANJUTNYA
            </div>
            <div className="font-display text-xl group-hover:text-red transition-colors">
              BACA CARE GUIDE →
            </div>
            <p className="font-mono-x text-[10px] opacity-60 mt-1">
              Cari tahu cara nyuci yang bener biar sablon awet bertahun-tahun.
            </p>
          </Link>
          <div className="nb-border-2 border-red bg-red/5 p-4">
            <div className="font-mono-x text-[10px] uppercase tracking-[2px] text-red font-bold mb-1">
              // INGET YA
            </div>
            <p className="font-mono-x text-[10px] leading-relaxed">
              <strong>Tidak ada retur / tukar.</strong> Semua produk final
              sale. Kalau ada kendala pengiriman, chat kami di jam
              operasional: Senin–Jumat 09:00–18:00 WIB, Sabtu–Minggu
              13:00–21:00 WIB.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-2 pb-6">
          <Link href="/shop" className="btn-primary inline-block px-10 py-4 text-sm font-bold">
            BELANJA EDISI LAIN →
          </Link>
        </div>
      </div>
    </div>
  );
}
