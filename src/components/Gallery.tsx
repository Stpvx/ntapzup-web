"use client";

import { useState } from "react";
import { Product } from "@/lib/products";

interface GalleryImage {
  src: string;
  label: string;
}

export default function Gallery({ product }: { product: Product }) {
  // Susun daftar gambar & buang duplikat file yang sama
  // (mis. produk dengan cover == foto belakang), supaya tombol panah
  // selalu menampilkan gambar yang BENAR-BENAR berbeda.
  const seen = new Set<string>();
  const images: GalleryImage[] = [];
  const candidates: GalleryImage[] = [
    { src: product.images.cover, label: "COVER" },
    ...(product.images.front
      ? [{ src: product.images.front, label: "DEPAN" }]
      : []),
    ...(product.images.back
      ? [{ src: product.images.back, label: "BELAKANG" }]
      : []),
    { src: product.images.model, label: "LOOKBOOK" },
  ];
  for (const img of candidates) {
    if (!img.src || seen.has(img.src)) continue;
    seen.add(img.src);
    images.push(img);
  }

  const [active, setActive] = useState(0);
  const safeActive = Math.min(active, images.length - 1);
  const current = images[safeActive] ?? images[0];

  const go = (dir: 1 | -1) => {
    setActive((a) => {
      const base = Math.min(a, images.length - 1);
      return (base + dir + images.length) % images.length;
    });
  };

  // Swipe di mobile
  const touchStartX = { current: 0 };

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        className="relative nb-border nb-shadow bg-paper overflow-hidden"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={`${product.name} — ${current.label}`}
          className="w-full aspect-square object-cover img-poster select-none"
          draggable={false}
        />
        {/* Label view */}
        <div className="absolute top-3 left-3 bg-ink text-paper font-mono-x text-[10px] tracking-[2px] uppercase px-2.5 py-1">
          {current.label}
        </div>
        {/* Counter */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-paper border-2 border-ink font-mono-x text-[10px] font-bold px-2.5 py-1 tracking-wider">
          {safeActive + 1}/{images.length}
        </div>
        {/* Edition tape */}
        <div className="tape top-3 right-12">{product.edition}</div>

        {/* Nav arrows — besar & jelas */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center bg-paper border-3 border-ink nb-shadow-sm font-display text-2xl leading-none hover:bg-red hover:text-paper active:translate-y-[-45%] transition-colors"
              aria-label="Foto sebelumnya"
            >
              ‹
            </button>
            <button
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center bg-paper border-3 border-ink nb-shadow-sm font-display text-2xl leading-none hover:bg-red hover:text-paper active:translate-y-[-45%] transition-colors"
              aria-label="Foto berikutnya"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, i) => (
            <button
              key={img.label + i}
              onClick={() => setActive(i)}
              className={`relative border-3 overflow-hidden aspect-square transition-all ${
                i === safeActive
                  ? "border-red nb-shadow-red scale-[1.02]"
                  : "border-ink opacity-70 hover:opacity-100 nb-shadow-sm"
              }`}
              aria-label={`Lihat ${img.label}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 left-0 right-0 bg-ink/80 text-paper font-mono-x text-[8px] uppercase tracking-wider py-0.5 text-center">
                {img.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
