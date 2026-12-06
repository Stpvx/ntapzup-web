import type { Metadata } from "next";
import { SIZES, TOLERANCE } from "@/lib/products";

export const metadata: Metadata = {
  title: "Size Chart",
  description: "Tabel ukuran kaos oversize NTAPZUP — S, M, L, XL.",
};

export default function SizeChartPage() {
  return (
    <div>
      <div className="border-b-3 border-ink bg-ink text-paper">
        <div className="hazard-red h-4" />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="font-mono-x text-[10px] uppercase tracking-[3px] text-red mb-2">
            // PANDUAN UKURAN
          </div>
          <h1 className="font-display text-5xl">
            SIZE CHART <span className="font-jp text-xl opacity-40 align-middle">寸法表</span>
          </h1>
          <p className="font-mono-x text-xs mt-3 text-paper/70 max-w-xl">
            Ukur kaos favoritmu yang udah pas badan, bandingkan dengan tabel
            ini. Semua edisi NTAPZUP pakai potongan oversize / boxy unisex.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tabel ukuran */}
          <div>
            <div className="nb-border nb-shadow bg-paper overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-ink text-paper">
                    <th className="font-mono-x text-xs uppercase tracking-wider py-3 px-4 text-left">
                      Ukuran
                    </th>
                    <th className="font-mono-x text-xs uppercase tracking-wider py-3 px-4 text-center">
                      Lebar Dada (A)
                    </th>
                    <th className="font-mono-x text-xs uppercase tracking-wider py-3 px-4 text-center">
                      Panjang (B)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map((s, i) => (
                    <tr
                      key={s.size}
                      className={`border-b-2 border-ink/15 ${
                        i % 2 === 0 ? "bg-paper" : "bg-paper-dark/50"
                      }`}
                    >
                      <td className="font-display text-2xl py-3 px-4">
                        {s.size}
                      </td>
                      <td className="font-mono-x text-sm py-3 px-4 text-center font-bold">
                        {s.chest} cm
                      </td>
                      <td className="font-mono-x text-sm py-3 px-4 text-center font-bold">
                        {s.length} cm
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="nb-border-2 bg-paper p-4 mt-4">
              <p className="font-mono-x text-[10px] leading-relaxed">
                <strong>Catatan:</strong> toleransi jahitan {TOLERANCE}.
                Lebar diukur dari ketiak ke ketiak (flat), panjang dari bahu
                tertinggi ke ujung bawah kaos.
              </p>
            </div>

            <div className="border-2 border-red bg-red/5 p-4 mt-4">
              <p className="font-mono-x text-[10px] leading-relaxed">
                <strong>Rekomendasi:</strong> biasanya ambil 1 ukuran lebih
                kecil dari kaos reguler kamu kalau mau fit pas — karena ini
                potongan oversize. Kalau ragu, ukur kaos yang udah kamu punya!
              </p>
            </div>
          </div>

          {/* Gambar size chart official */}
          <div>
            <div className="nb-border nb-shadow bg-paper p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/size-chart.png"
                alt="Size chart resmi NTAPZUP"
                className="w-full object-contain"
              />
            </div>
            <p className="font-mono-x text-[10px] opacity-50 mt-2 uppercase text-center">
              Chart resmi dari workshop NTAPZUP
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
