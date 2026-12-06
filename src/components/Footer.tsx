import Link from "next/link";
import { STORE_INFO } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper border-t-3 border-red">
      {/* Hazard stripe */}
      <div className="hazard-red h-4" />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="font-display text-3xl mb-2">
              NTAPZ<span className="text-red">UP</span>
            </div>
            <p className="font-mono-x text-xs uppercase tracking-[2px] text-paper/70 mb-3">
              {STORE_INFO.motto}
            </p>
            <p className="font-jp text-xs text-paper/40 mb-4">
              漫画ストリートウェア · ニュースタイル
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo-landscape.png"
              alt="NTAPZUP logo"
              className="w-32 opacity-90"
            />
          </div>

          {/* Links */}
          <div className="font-mono-x text-sm">
            <div className="text-red text-xs uppercase tracking-[3px] mb-4 font-bold">
              // NAVIGASI
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              <Link href="/shop" className="hover:text-red transition-colors uppercase text-xs">
                → Shop
              </Link>
              <Link href="/size-chart" className="hover:text-red transition-colors uppercase text-xs">
                → Size Chart
              </Link>
              <Link href="/care" className="hover:text-red transition-colors uppercase text-xs">
                → Care Guide
              </Link>
              <Link href="/about" className="hover:text-red transition-colors uppercase text-xs">
                → About
              </Link>
              <Link href="/cart" className="hover:text-red transition-colors uppercase text-xs">
                → Keranjang
              </Link>
              <Link href="/checkout" className="hover:text-red transition-colors uppercase text-xs">
                → Checkout
              </Link>
            </div>

            <div className="text-red text-xs uppercase tracking-[3px] mb-3 mt-6 font-bold">
              // SOSIAL
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={STORE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red transition-colors uppercase text-xs"
              >
                ↗ Instagram @ntapzup
              </a>
              <a
                href={STORE_INFO.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red transition-colors uppercase text-xs"
              >
                ↗ TikTok @ntapzup
              </a>
              <a
                href={STORE_INFO.shopee}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red transition-colors uppercase text-xs"
              >
                ↗ Shopee NTAPZUP
              </a>
            </div>
          </div>

          {/* Info & QR */}
          <div>
            <div className="text-red text-xs uppercase tracking-[3px] mb-4 font-bold font-mono-x">
              // JAM OPERASIONAL
            </div>
            <div className="font-mono-x text-xs space-y-1 mb-5 text-paper/80">
              <p>{STORE_INFO.hoursWeekday}</p>
              <p>{STORE_INFO.hoursWeekend}</p>
              <p className="text-paper/50 text-[10px] mt-2">
                {STORE_INFO.hoursNote}
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/qr-linktree.png"
                alt="QR Linktree NTAPZUP"
                className="w-20 h-20 border-2 border-paper/40 bg-paper p-1"
              />
              <div className="font-mono-x text-[10px] text-paper/60 leading-relaxed uppercase">
                Scan untuk semua
                <br />
                link NTAPZUP
                <br />
                <span className="text-paper/40">IG · TT · Shopee</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-paper/20 mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono-x text-[10px] uppercase tracking-wider text-paper/40">
            © 2026 NTAPZUP — Semua desain adalah karya original
          </p>
          <p className="font-mono-x text-[10px] uppercase tracking-wider text-paper/40">
            Dibuat dengan <span className="text-red">♥</span> di Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
