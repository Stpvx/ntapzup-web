import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-jp text-[100px] leading-none opacity-10 select-none">
          四〇四
        </div>
        <h1 className="font-display text-7xl leading-none mt-2">
          4<span className="text-red">0</span>4
        </h1>
        <div className="stamp inline-block mt-4">
          EDISI TIDAK DITEMUKAN
        </div>
        <p className="font-mono-x text-xs mt-6 opacity-60 uppercase tracking-wider">
          Halaman yang kamu cari udah keburu sold out.
        </p>
        <div className="flex gap-3 justify-center mt-8">
          <Link href="/" className="btn-primary px-6 py-3 text-xs">
            Ke Home
          </Link>
          <Link href="/shop" className="btn-secondary px-6 py-3 text-xs">
            Ke Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
