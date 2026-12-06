# NTAPZUP — Pop Culture Streetwear Zine Store

> **Stay upz, stay fresh. Mantap!** — ステイ・アップズ

Toko kaos oversize bertema pop culture / anime dengan konsep **Interactive Manga/Zine Storefront**: setiap kaos dirilis seperti edisi majalah terbatas — ada nomor edisi (ED.001–ED.010), tanggal rilis, dan tipografi neo-brutalist ala zine Jepang.

## Edisi Drop 01 (10 Edisi)

| # | Edisi | Karakter | Warna |
|---|-------|----------|-------|
| 01 | KUROMI: KURUMU NUI | Kuromi (Sanrio) | Hitam |
| 02 | ZERO TWO 002 | Zero Two (Darling in the Franxx) | Hitam |
| 03 | MARIN KITAGAWA | Marin Kitagawa (My Dress-Up Darling) | Hitam |
| 04 | SAITAMA: HERO FOR FUN | Saitama (One-Punch Man) | Hitam |
| 05 | AETHER WING | NTAPZUP Originals | Hitam |
| 06 | URBAN PUNK CROC | NTAPZUP Originals | Hitam |
| 07 | AKAZA: UPPER MOON 3 | Akaza (Demon Slayer) | Hitam |
| 08 | KAMADO TANJIRO | Tanjiro Kamado (Demon Slayer) | Hitam |
| 09 | SUPERMAN: LOOK UP | Superman (DC) | Hitam |
| 10 | FANTASTIC 4: FIRST FAMILY | Fantastic Four (Marvel) | Putih |

**Harga seragam:** Rp 96.000 (grand opening -40% dari Rp 160.000) · S–XL oversize unisex.

## Fitur

- Katalog 10 edisi + halaman detail (galeri multi-foto dengan panah & swipe, deskripsi produk format standar, size chart)
- Keranjang persisten (localStorage) + drawer cart lengkap dengan tombol +/− dan hapus per item
- Kode promo `NTAPZUP` = gratis ongkir · ongkir acak Rp 5.000–12.000
- Checkout demo (Instant Pay — klik bayar = LUNAS, tanpa transaksi nyata)
- Halaman status pesanan pasca-bayar: konfirmasi → proses → kirim + panduan perawatan
- Size chart & care guide (panduan cuci DTF)
- Search + filter + sort di katalog, dengan animasi produk muncul satu per satu
- Lookbook auto-scroll (foto model AI dengan desain produk asli diaplikasikan, hanya preview styling)
- Hero kolase mockup produk asli di atas background pop-art AI

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 (neo-brutalist theme kustom)
- Font: Anton · Space Mono · Archivo · Noto Sans JP
- Tanpa backend — state pesanan disimpan di browser (demo store)

## Menjalankan Lokal

```bash
npm install   # otomatis mengunduh gambar dari Google Drive (postinstall)
npm run dev
```

Buka http://localhost:3000

> **Catatan gambar:** file gambar TIDAK disimpan di repo ini (binary besar).
> `scripts/fetch-images.mjs` mengunduh 2 arsip zip dari folder Google Drive
> publik `ntapzup/web-assets` lalu mengekstraknya ke `public/images/` —
> berjalan otomatis saat `postinstall` dan sebelum `next build`,
> jadi deploy di Vercel tidak perlu setting apa pun.

## Deploy ke Vercel

1. Import repo ini ke Vercel (vercel.com/new → pilih repo ini).
2. Framework preset: **Next.js** (otomatis terdeteksi).
3. Klik Deploy — tidak perlu environment variable apa pun; gambar
   diunduh otomatis dari Drive saat build.

## Struktur

```
src/
  app/          # halaman (home, shop, product/[slug], cart, checkout, order/[id], size-chart, care, about)
  components/   # Header (ticker+drawer cart), Footer, Gallery, AddToCart, ProductCard, Reveal (animasi scroll)
  lib/          # products.ts (data 10 edisi), cart.tsx (state keranjang + pesanan)
scripts/         # fetch-images.mjs (unduh gambar dari Drive saat install/build)
public/images/   # hasil ekstraksi otomatis — TIDAK di-commit (gitignore)
```

---

© NTAPZUP — Dibuat untuk drop edisi terbatas. Jangan lupa cek size chart sebelum checkout: barang final sale, tidak bisa retur. 🔒
