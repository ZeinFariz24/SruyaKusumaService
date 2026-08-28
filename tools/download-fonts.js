#!/usr/bin/env node
/* ============================================================
 * CUSTOM UI — Self-host Google Fonts
 * File  : tools/download-fonts.js
 *
 * Fungsi : Mengunduh font Inter & Plus Jakarta Sans (woff2) dari
 *          Google Fonts ke css/fonts/ dan membuat css/fonts.css
 *          berisi @font-face lokal — sehingga tampilan konsisten
 *          saat offline / tanpa akses internet.
 *
 * Cara pakai:
 *   node tools/download-fonts.js
 *
 * Catatan:
 *   - Membutuhkan Node.js ≥ 18 (global fetch).
 *   - font-weight yang diunduh mengikuti css2 URL di bawah
 *     (Inter 400/500/600/700, Plus Jakarta Sans 600/700/800).
 *     Jika ingin menambah weight, ubah parameter `family`.
 *   - Aman dijalankan ulang (idempotent).
 * ============================================================ */

"use strict";

const fs = require("fs");
const path = require("path");

const CSS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";

// User-Agent browser → Google mengembalikan versi woff2.
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

const FONT_DIR = path.join(__dirname, "..", "css", "fonts");
const OUT_CSS = path.join(__dirname, "..", "css", "fonts.css");

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} untuk ${url}`);
  return res.text();
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} untuk ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

// Deteksi subset dari unicode-range (rangkaian range khas Google Fonts).
// Urutan penting: cek range paling spesifik terlebih dahulu.
function subsetTag(unicodeRange) {
  if (unicodeRange.includes("0460-052F")) return "cyrillic-ext";
  if (unicodeRange.includes("1F00-1FFF")) return "greek-ext";
  if (unicodeRange.includes("0400-045F")) return "cyrillic";
  if (unicodeRange.includes("0370-0377")) return "greek";
  if (unicodeRange.includes("1EA0-1EF9")) return "vietnamese";
  if (unicodeRange.includes("0100-02BA")) return "latin-ext";
  if (unicodeRange.includes("0000-00FF")) return "latin";
  return "subset";
}

(async () => {
  fs.mkdirSync(FONT_DIR, { recursive: true });

  const css = await fetchText(CSS_URL);
  const blocks = css.match(/@font-face\s*{[^}]*}/g) || [];
  if (!blocks.length) throw new Error("Tidak ada @font-face ditemukan dari Google Fonts.");

  console.log(`Mengunduh ${blocks.length} file font ke css/fonts/ …`);
  const out = [];
  const usedNames = new Map(); // jaminan nama file unik (anti-tabrakan)

  for (const block of blocks) {
    const family = (block.match(/font-family:\s*'([^']+)'/) || [])[1] || "Font";
    const weight = (block.match(/font-weight:\s*(\d+)/) || [])[1] || "400";
    const style = (block.match(/font-style:\s*(\w+)/) || [])[1] || "normal";
    const unicodeRange = (block.match(/unicode-range:\s*([^;]+);?/) || [])[1] || "";
    const url = (block.match(/url\((https:[^)]+\.woff2)\)/) || [])[1];

    if (!url) {
      console.warn(`  ⚠ Lewati blok tanpa URL: ${family} ${weight}`);
      continue;
    }

    const clean = family.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const styleSuffix = style === "italic" ? "-italic" : "";
    const base = `${clean}-${weight}${styleSuffix}-${subsetTag(unicodeRange)}`;
    const seq = (usedNames.get(base) || 0) + 1;
    usedNames.set(base, seq);
    const name = seq === 1 ? `${base}.woff2` : `${base}-${seq}.woff2`;

    const data = await fetchBuffer(url);
    fs.writeFileSync(path.join(FONT_DIR, name), data);

    out.push(`@font-face {
  font-family: '${family}';
  font-style: ${style};
  font-weight: ${weight};
  font-display: swap;
  src: url('fonts/${name}') format('woff2');
  ${unicodeRange ? `unicode-range: ${unicodeRange};` : ""}
}`);
    console.log(`  ✓ ${name} (${(data.length / 1024).toFixed(1)} KB)`);
  }

  fs.writeFileSync(OUT_CSS, out.join("\n"));
  console.log(`\nSelesai: ${out.length} @font-face ditulis ke css/fonts.css`);
})().catch((err) => {
  console.error("Gagal:", err.message);
  process.exit(1);
});
