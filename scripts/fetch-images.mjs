// NTAPZUP — build-time image fetcher
// Repo ini sengaja tidak menyimpan file gambar (binary) di git.
// Gambar situs (foto produk, lookbook, brand) diambil dari folder Google Drive
// publik "ntapzup/web-assets" dalam bentuk 2 arsip zip, lalu diekstrak ke public/images.
// Script ini berjalan otomatis lewat lifecycle "postinstall" dan sebelum "next build".
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TARGET = join(__dirname, "..", "public", "images");

// File sentinel: jika semua sudah ada, anggap gambar lengkap dan skip download.
const SENTINELS = [
  join(TARGET, "products", "kuromi-1.jpg"),
  join(TARGET, "models", "kuromi.jpg"),
  join(TARGET, "brand", "logo-portrait.png"),
  join(TARGET, "misc", "hero-bg.jpg"),
];

const ARCHIVES = [
  { name: "images-web-1.zip", id: "1Q9JuIHbnCzq8pTds6YmF1MKuqnjP1OSn" }, // products/
  { name: "images-web-2-v2.zip", id: "1IfTA3N_h1RZCUPy-dG_BPylr-v_7tKU-" }, // models/ + brand/ + misc/ (v2: model dengan desain asli + hero-bg)
];

const downloadUrl = (id) =>
  `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(archive) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(downloadUrl(archive.id), { redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000 || buf[0] !== 0x50 || buf[1] !== 0x4b) {
        throw new Error("respons bukan arsip ZIP (kemungkinan halaman login Drive)");
      }
      return buf;
    } catch (err) {
      lastError = err;
      console.error(`  ${archive.name}: percobaan ${attempt} gagal — ${err.message}`);
      if (attempt < 4) await sleep(2000 * attempt);
    }
  }
  throw lastError;
}

function extract(zipBuffer) {
  const entries = unzipSync(new Uint8Array(zipBuffer));
  let count = 0;
  for (const [relPath, data] of Object.entries(entries)) {
    if (relPath.endsWith("/")) continue; // entri direktori, skip
    if (relPath.includes("..")) throw new Error(`entri zip mencurigakan: ${relPath}`);
    const outPath = join(TARGET, relPath);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, Buffer.from(data));
    count++;
  }
  return count;
}

async function main() {
  if (SENTINELS.every(existsSync)) {
    console.log("[images] sudah ada, skip download.");
    return;
  }
  console.log("[images] mengunduh arsip gambar dari Google Drive...");
  rmSync(TARGET, { recursive: true, force: true });
  mkdirSync(TARGET, { recursive: true });
  for (const archive of ARCHIVES) {
    const zipBuffer = await download(archive);
    const count = extract(zipBuffer);
    console.log(`  ${archive.name}: ${count} file diekstrak.`);
  }
  console.log("[images] selesai.");
}

main().catch((err) => {
  console.error("[images] GAGAL:", err.message);
  process.exit(1);
});
