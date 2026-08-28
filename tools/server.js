#!/usr/bin/env node
/* ============================================================
 * CUSTOM UI — Local Static Dev Server
 * File  : tools/server.js
 *
 * Fungsi : Menyajikan file statis proyek ini untuk pengembangan
 *          lokal, tanpa perlu XAMPP / Apache.
 *
 * Cara pakai:
 *   node tools/server.js                 → http://127.0.0.1:4173
 *   node tools/server.js --port=8080     → ganti port
 *   node tools/server.js --host=0.0.0.0  → akses dari jaringan
 *   PORT=9000 node tools/server.js       → via environment variable
 *
 * Akses:
 *   http://127.0.0.1:4173            → landing.html (halaman utama)
 *   http://127.0.0.1:4173/docs.html
 *   http://127.0.0.1:4173/dashboard.html
 * ============================================================ */

"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

// Root proyek = folder parent dari tools/. Dengan ini server tetap
// menyajikan proyek yang benar dari mana pun perintah dijalankan.
const ROOT = path.resolve(__dirname, "..");

// Halaman utama — proyek ini tidak memiliki index.html.
const HOME_PAGE = "/landing.html";

// Peta MIME type untuk seluruh aset proyek.
const MIME_TYPES = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "application/javascript",
  mjs: "application/javascript",
  json: "application/json; charset=utf-8",
  map: "application/json",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  ico: "image/x-icon",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  otf: "font/otf",
  eot: "application/vnd.ms-fontobject",
  txt: "text/plain; charset=utf-8",
  xml: "application/xml",
  pdf: "application/pdf",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  wav: "audio/wav",
};

// Parsing argumen CLI (--port=..., --host=...) dengan fallback ke env.
function parseArgs(argv) {
  const envPort = Number(process.env.PORT);
  const args = {
    port: Number.isNaN(envPort) ? 4173 : envPort,
    host: process.env.HOST || "127.0.0.1",
  };
  for (const arg of argv) {
    const m = /^--([a-z-]+)=(.*)$/i.exec(arg);
    if (!m) continue;
    if (m[1].toLowerCase() === "port") args.port = Number(m[2]);
    else if (m[1].toLowerCase() === "host") args.host = m[2];
  }
  if (!Number.isInteger(args.port) || args.port < 0 || args.port > 65535) {
    console.error("Port tidak valid. Gunakan angka 0–65535.");
    process.exit(1);
  }
  return args;
}

// Konversi URL path ke path file di dalam ROOT.
// Mengembalikan: string path valid | 400 (encoding rusak) | 403 (traversal).
function resolvePath(urlPath) {
  let clean;
  try {
    clean = decodeURIComponent(urlPath.split("?")[0]).split("#")[0];
  } catch {
    return 400; // percent-encoding tidak valid
  }
  const relative = clean === "/" ? HOME_PAGE : clean;
  const filePath = path.normalize(path.join(ROOT, relative));
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) return 403;
  return filePath;
}

const server = http.createServer((req, res) => {
  const filePath = resolvePath(req.url);

  if (filePath === 400 || filePath === 403) {
    res.writeHead(filePath, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(filePath === 403 ? "403 Forbidden" : "400 Bad Request");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    const ext = path.extname(filePath).slice(1).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    });
    res.end(data);
  });
});

const { port, host } = parseArgs(process.argv.slice(2));

server.listen(port, host, () => {
  console.log("Custom UI — Local Dev Server");
  console.log(`  → http://${host}:${port}${HOME_PAGE}`);
  console.log("  Tekan Ctrl+C untuk menghentikan server.");
});

// Penutupan bersih saat dihentikan via Ctrl+C / SIGTERM.
process.on("SIGINT", () => {
  console.log("\nServer dihentikan.");
  server.close(() => process.exit(0));
});
