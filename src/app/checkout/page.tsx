"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, OrderCustomer } from "@/lib/cart";
import { formatRupiah, UNIFORM_SPEC, STORE_INFO } from "@/lib/products";

export default function CheckoutPage() {
  const { detailed, subtotal, shipping, promoApplied, total, placeOrder } =
    useCart();
  const router = useRouter();

  const [form, setForm] = useState<OrderCustomer>({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);

  const set = (k: keyof OrderCustomer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((err) => ({ ...err, [k]: "" }));
  };

  const validate = (): boolean => {
    const err: Record<string, string> = {};
    if (form.name.trim().length < 2) err.name = "Nama minimal 2 huruf";
    if (!/^(\+62|62|0)8[0-9]{7,12}$/.test(form.phone.replace(/[\s-]/g, "")))
      err.phone = "Format nomor HP Indonesia tidak valid (contoh: 0812...)";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Format email tidak valid";
    if (form.address.trim().length < 10)
      err.address = "Alamat terlalu pendek — tulis lengkap dengan kota & kode pos";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handlePay = () => {
    if (!validate()) {
      document
        .querySelector(".animate-shake")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPaying(true);
    // Simulasi proses pembayaran (demo)
    setTimeout(() => {
      const order = placeOrder(form);
      if (order) {
        router.push(`/order/${order.id}`);
      } else {
        setPaying(false);
      }
    }, 1800);
  };

  if (detailed.length === 0 && !paying) {
    return (
      <div>
        <div className="border-b-3 border-ink bg-ink text-paper">
          <div className="hazard-red h-4" />
          <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="font-display text-5xl">CHECKOUT</h1>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="font-jp text-7xl opacity-10 mb-4">無</div>
          <h2 className="font-display text-3xl mb-2">
            BELUM ADA YANG DICHECKOUT
          </h2>
          <p className="font-mono-x text-xs opacity-60 uppercase">
            Isi keranjang dulu sebelum bayar.
          </p>
          <Link
            href="/shop"
            className="btn-primary inline-block mt-6 px-8 py-4 text-sm font-bold"
          >
            BELANJA DULU →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="border-b-3 border-ink bg-ink text-paper">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // DEMO PAYMENT
          </div>
          <h1 className="font-display text-5xl">
            CHECKOUT <span className="font-jp text-xl opacity-40 align-middle">精算</span>
          </h1>
          <p className="font-mono-x text-[10px] mt-2 text-paper/60 uppercase">
            Ini mode demo — klik bayar & pesanan langsung LUNAS.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Kiri: Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Data penerima */}
            <div className="nb-border bg-paper p-5">
              <h2 className="font-display text-2xl mb-5">
                1. DATA PENERIMA <span className="text-red">*</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={errors.name ? "animate-shake" : ""}>
                  <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-1.5">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Nama kamu"
                    className="input-brutal text-sm"
                  />
                  {errors.name && (
                    <p className="font-mono-x text-[10px] text-red mt-1">
                      ⚠ {errors.name}
                    </p>
                  )}
                </div>

                <div className={errors.phone ? "animate-shake" : ""}>
                  <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-1.5">
                    No. HP (WA) *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="0812xxxxxxx"
                    className="input-brutal text-sm"
                  />
                  {errors.phone && (
                    <p className="font-mono-x text-[10px] text-red mt-1">
                      ⚠ {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="kamu@email.com"
                    className="input-brutal text-sm"
                  />
                  {errors.email && (
                    <p className="font-mono-x text-[10px] text-red mt-1">
                      ⚠ {errors.email}
                    </p>
                  )}
                </div>

                <div className={`sm:col-span-2 ${errors.address ? "animate-shake" : ""}`}>
                  <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-1.5">
                    Alamat Lengkap Pengiriman *
                  </label>
                  <textarea
                    value={form.address}
                    onChange={set("address")}
                    placeholder="Jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, provinsi, kode pos"
                    rows={3}
                    className="input-brutal text-sm resize-none"
                  />
                  {errors.address && (
                    <p className="font-mono-x text-[10px] text-red mt-1">
                      ⚠ {errors.address}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="font-mono-x text-[10px] uppercase tracking-wider block mb-1.5">
                    Catatan (opsional)
                  </label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={set("notes")}
                    placeholder="Contoh: titip pos ronda / warna kemasan kadonya"
                    className="input-brutal text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Metode bayar */}
            <div className="nb-border bg-paper p-5">
              <h2 className="font-display text-2xl mb-4">2. PEMBAYARAN</h2>
              <div className="border-3 border-red bg-red/5 p-4 relative">
                <div className="absolute -top-3 left-4 bg-red text-paper font-mono-x text-[9px] uppercase tracking-wider px-2 py-0.5">
                  Demo Mode
                </div>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <div className="font-mono-x font-bold text-sm uppercase">
                      ⚡ Instant Pay (Demo)
                    </div>
                    <p className="font-mono-x text-[10px] opacity-60 mt-1">
                      Klik tombol bayar → dianggap LUNAS penuh. Nggak ada
                      transaksi nyata.
                    </p>
                  </div>
                  <div className="stamp">LUNAS?</div>
                </div>
              </div>
              <p className="font-mono-x text-[9px] opacity-40 mt-3 uppercase">
                Di produksi nanti: QRIS · VA Bank · E-wallet. Untuk demo ini,
                cukup klik bayar.
              </p>
            </div>

            {/* Warning */}
            <div className="nb-border-2 border-red bg-red/5 p-4 flex gap-3">
              <span className="font-display text-red text-2xl leading-none">!</span>
              <div className="font-mono-x text-[10px] leading-relaxed">
                <strong className="uppercase">Penting:</strong>{" "}
                {UNIFORM_SPEC.noReturn}
              </div>
            </div>
          </div>

          {/* Kanan: Summary */}
          <div>
            <div className="nb-border nb-shadow bg-paper p-5 sticky top-28">
              <h2 className="font-display text-2xl mb-4">
                PESANANMU <span className="font-jp text-xs opacity-40">注文</span>
              </h2>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 mb-4">
                {detailed.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3 items-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product.images.cover}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover border-2 border-ink shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-mono-x text-[10px] font-bold uppercase truncate">
                        {item.product.name}
                      </div>
                      <div className="font-mono-x text-[9px] opacity-50">
                        {item.size} × {item.qty}
                      </div>
                    </div>
                    <div className="font-mono-x text-[10px] font-bold shrink-0">
                      {formatRupiah(item.subtotal)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 font-mono-x text-xs border-t-2 border-ink/20 pt-4">
                <div className="flex justify-between">
                  <span className="uppercase opacity-60">Subtotal</span>
                  <span className="font-bold">{formatRupiah(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="uppercase opacity-60">
                    Ongkir {promoApplied && "→ promo"}
                  </span>
                  <span className={`font-bold ${promoApplied ? "text-red" : ""}`}>
                    {promoApplied ? "GRATIS" : formatRupiah(shipping)}
                  </span>
                </div>
                <div className="flex justify-between border-t-3 border-ink pt-2 text-lg">
                  <span className="font-display">TOTAL</span>
                  <span className="font-bold text-red">
                    {formatRupiah(total)}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={paying}
                className="btn-primary w-full py-4 mt-6 text-sm font-bold"
              >
                {paying ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-blink">◉</span> MEMPROSES
                    PEMBAYARAN...
                  </span>
                ) : (
                  <>BAYAR SEKARANG — {formatRupiah(total)}</>
                )}
              </button>

              <Link
                href="/cart"
                className="font-mono-x text-[10px] underline uppercase hover:text-red block text-center mt-3"
              >
                ← Edit keranjang
              </Link>

              <p className="font-mono-x text-[8px] opacity-40 mt-4 leading-relaxed uppercase">
                {STORE_INFO.hoursWeekday} · {STORE_INFO.hoursWeekend}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay paying */}
      {paying && (
        <div className="fixed inset-0 z-[80] bg-ink/80 flex items-center justify-center">
          <div className="nb-border bg-paper p-8 text-center nb-shadow-red max-w-xs">
            <div className="font-display text-5xl mb-3 animate-blink">◉</div>
            <div className="font-display text-xl">MEMPROSES...</div>
            <p className="font-mono-x text-[10px] mt-2 opacity-60 uppercase">
              Menghubungi server demo (nggak beneran)
            </p>
            <div className="hazard h-3 mt-4" />
          </div>
        </div>
      )}
    </div>
  );
}
