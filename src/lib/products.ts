export interface SizeInfo {
  size: string;
  chest: number; // lebar dada cm
  length: number; // panjang cm
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  character: string;
  series: string;
  origin: string;
  edition: string;
  releaseOrder: number;
  priceOriginal: number;
  price: number;
  discount: number;
  color: "HITAM" | "PUTIH";
  colorHex: string;
  sizes: SizeInfo[];
  images: {
    cover: string;
    front?: string;
    back?: string;
    model: string;
  };
  tagline: string;
  tags: string[];
  themeColor: string;
  releaseDate: string;
}

export const SIZES: SizeInfo[] = [
  { size: "S", chest: 49, length: 67 },
  { size: "M", chest: 51, length: 70 },
  { size: "L", chest: 53, length: 72 },
  { size: "XL", chest: 55, length: 75 },
];

export const TOLERANCE = "1-3 cm (toleransi jahitan)";

export const PRODUCTS: Product[] = [
  {
    id: "p01",
    slug: "kuromi",
    name: "KUROMI: KURUMU NUI",
    character: "Kuromi",
    series: "Sanrio Universe",
    origin: "Sanrio — rival gelap My Melody",
    edition: "ED.001",
    releaseOrder: 1,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/kuromi-1.jpg",
      front: "/images/products/kuromi-2.jpg",
      back: "/images/products/kuromi-3.jpg",
      model: "/images/models/kuromi.jpg",
    },
    tagline: "Rival paling nakal dari My Melody, sekarang jadi cover zine.",
    tags: ["anime", "kawaii", "sanrio", "y2k"],
    themeColor: "#E84393",
    releaseDate: "2026-01-10",
  },
  {
    id: "p02",
    slug: "zero-two",
    name: "ZERO TWO 002",
    character: "Zero Two",
    series: "Darling in the Franxx",
    origin: "DARLING in the FRANXX — Partner Killer",
    edition: "ED.002",
    releaseOrder: 2,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/zero-two-1.jpg",
      front: "/images/products/zero-two-2.jpg",
      back: "/images/products/zero-two-3.jpg",
      model: "/images/models/zero-two.jpg",
    },
    tagline: "Partner Killer yang selalu menyapa dengan 'Darling~'",
    tags: ["anime", "mecha", "darling"],
    themeColor: "#E4487C",
    releaseDate: "2026-01-10",
  },
  {
    id: "p03",
    slug: "marine-kitagawa",
    name: "MARIN KITAGAWA",
    character: "Marin Kitagawa",
    series: "My Dress-Up Darling",
    origin: "Sono Bisque Doll wa Koi wo Suru — gyaru cosplay",
    edition: "ED.003",
    releaseOrder: 3,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/marine-kitagawa-1.jpg",
      front: "/images/products/marine-kitagawa-2.jpg",
      back: "/images/products/marine-kitagawa-3.jpg",
      model: "/images/models/marine-kitagawa.jpg",
    },
    tagline: "Gyaru paling ceria yang jatuh cinta pada dunia cosplay.",
    tags: ["anime", "gyaru", "cosplay"],
    themeColor: "#D4A017",
    releaseDate: "2026-01-17",
  },
  {
    id: "p04",
    slug: "saitama",
    name: "SAITAMA: HERO FOR FUN",
    character: "Saitama",
    series: "One-Punch Man",
    origin: "One-Punch Man — Caped Baldy, Rank A-39",
    edition: "ED.004",
    releaseOrder: 4,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/saitama-1.jpg",
      front: "/images/products/saitama-2.jpg",
      back: "/images/products/saitama-3.jpg",
      model: "/images/models/saitama.jpg",
    },
    tagline: "Hero terkuat se-jagad... yang jadi hero cuma buat fun.",
    tags: ["anime", "action", "comedy"],
    themeColor: "#E9B824",
    releaseDate: "2026-01-17",
  },
  {
    id: "p05",
    slug: "aetherwing",
    name: "AETHER WING",
    character: "Spirit Wolf & Aether Eagle",
    series: "NTAPZUP Originals",
    origin: "Desain original NTAPZUP — semangat alam liar",
    edition: "ED.005",
    releaseOrder: 5,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/cover-aetherwing-1.jpg",
      front: "/images/products/aetherwing-2.jpg",
      back: "/images/products/aetherwing-3.jpg",
      model: "/images/models/aetherwing.jpg",
    },
    tagline: "Serigala aether dan elang bulan dalam satu panji dua sisi.",
    tags: ["original", "nature", "illustration"],
    themeColor: "#17A2B8",
    releaseDate: "2026-01-24",
  },
  {
    id: "p06",
    slug: "urban-punk-crocodile",
    name: "URBAN PUNK CROC",
    character: "Urban Punk Crocodile",
    series: "NTAPZUP Originals",
    origin: "Desain original NTAPZUP — buaya jalanan",
    edition: "ED.006",
    releaseOrder: 6,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/cover-urban-punk-1.jpg",
      front: "/images/products/urban-punk-crocodile-2.jpg",
      back: "/images/products/urban-punk-crocodile-3.jpg",
      model: "/images/models/urban-punk-crocodile.jpg",
    },
    tagline: "Sticker 'Hello my name is' versi buaya gang kota.",
    tags: ["original", "punk", "streetwear"],
    themeColor: "#7CB518",
    releaseDate: "2026-01-24",
  },
  {
    id: "p07",
    slug: "akaza",
    name: "AKAZA: UPPER MOON 3",
    character: "Akaza",
    series: "Demon Slayer",
    origin: "Kimetsu no Yaiba — 上弦の参 (Jōgen no San)",
    edition: "ED.007",
    releaseOrder: 7,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/akaza-3.jpg",
      model: "/images/models/akaza.jpg",
    },
    tagline: "Iblis peringkat Upper Moon 3 dengan jurus 破壊殺 (Destructive Kill).",
    tags: ["anime", "demon-slayer", "dark"],
    themeColor: "#E4405F",
    releaseDate: "2026-01-31",
  },
  {
    id: "p08",
    slug: "kamado",
    name: "KAMADO TANJIRO",
    character: "Tanjiro Kamado",
    series: "Demon Slayer",
    origin: "Kimetsu no Yaiba — 竈門炭治郎, the Water Breather",
    edition: "ED.008",
    releaseOrder: 8,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/kamado-3.jpg",
      model: "/images/models/kamado.jpg",
    },
    tagline: "Angin lembut bernapas air, pedang berkalung kanji.",
    tags: ["anime", "demon-slayer", "ukiyo-e"],
    themeColor: "#C0392B",
    releaseDate: "2026-01-31",
  },
  {
    id: "p09",
    slug: "superman",
    name: "SUPERMAN: LOOK UP",
    character: "Superman",
    series: "DC Comics",
    origin: "DC — Kal-El, the Man of Steel",
    edition: "ED.009",
    releaseOrder: 9,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "HITAM",
    colorHex: "#111111",
    sizes: SIZES,
    images: {
      cover: "/images/products/cover-superman-1.jpg",
      front: "/images/products/superman-2.jpg",
      back: "/images/products/superman-3.jpg",
      model: "/images/models/superman.jpg",
    },
    tagline: "S-shield berisi langit — karena di sana ada harapan.",
    tags: ["comic", "dc", "typography"],
    themeColor: "#2E86C1",
    releaseDate: "2026-02-07",
  },
  {
    id: "p10",
    slug: "fantastic-four",
    name: "FANTASTIC 4: FIRST FAMILY",
    character: "Fantastic Four",
    series: "Marvel Comics",
    origin: "Marvel — keluarga super pertama, est. 1961",
    edition: "ED.010",
    releaseOrder: 10,
    priceOriginal: 160000,
    price: 96000,
    discount: 40,
    color: "PUTIH",
    colorHex: "#F5F2E9",
    sizes: SIZES,
    images: {
      cover: "/images/products/cover-fantastic-four-1.jpg",
      front: "/images/products/fantastic-four-2.jpg",
      back: "/images/products/fantastic-four-3.jpg",
      model: "/images/models/fantastic-four.jpg",
    },
    tagline: "Retro sitcom edisi terbatas — keluarga super paling chill.",
    tags: ["comic", "marvel", "retro"],
    themeColor: "#2471A3",
    releaseDate: "2026-02-07",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatRupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

export const STORE_INFO = {
  name: "NTAPZUP",
  motto: "Stay upz, stay fresh. Mantap!",
  instagram: "https://www.instagram.com/ntapzup",
  tiktok: "https://www.tiktok.com/@ntapzup",
  shopee: "https://shopee.co.id/ntapzup",
  linktree: "https://q.me-qr.com/tv4kb14g",
  hoursWeekday: "Senin–Jumat · 09:00–18:00 WIB",
  hoursWeekend: "Sabtu–Minggu · 13:00–21:00 WIB",
  hoursNote: "Chat di luar jam operasional akan dibalas di jam kerja berikutnya.",
};

export const UNIFORM_SPEC = {
  bahan: "100% Cotton Premium — Combed 24s",
  bahanDesc: "Katun tebal, lembut, dan breathable. Nyaman dipakai seharian.",
  sablon: "DTF Print (Direct to Film)",
  sablonDesc:
    "Tinta pigment dengan tekstur rubbery, warna pekat dan tidak mudah pudar.",
  potongan: "Potongan Oversize / Unisex",
  potonganDesc: "Boxy fit untuk semua gender. Tersedia S–XL.",
  noReturn:
    "Barang yang sudah dibeli TIDAK DAPAT ditukar / dikembalikan. Pastikan ukuran sudah benar sebelum checkout — cek halaman Size Chart.",
};
