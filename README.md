# Custom UI — Bootstrap 5.3.8 dengan Aksen Merah

Design system front-end profesional, responsif, dan unik yang dibangun di atas **Bootstrap 5.3.8** dengan aksen warna **merah**, dilengkapi color mode **Dark / Light / Auto**, lebih dari 30 komponen, dan template aplikasi website lengkap untuk **PT. Surya Kusuma Services** (Layanan Keamanan).

---

## ✨ Fitur Utama

| Fitur | Keterangan |
|---|---|
| 🎨 Design Tokens | CSS custom properties (`--cui-*`) untuk warna, spacing, radius, elevation, motion |
| 🌓 Color Mode | Dark / Light / Auto (ikuti sistem), tersimpan di `localStorage` |
| 🧩 Komponen | 30+ komponen: buttons, forms, cards, timeline, stepper, skeleton, kanban, dll |
| 📐 Layout | Container, Section, Divider, Spacer, Shadow, Shadow-Inset, Border |
| 📄 Halaman Siap Pakai | landing, docs, dashboard, login, register, password, reset-password, 404 |
| 📱 Responsive | Optimal dari 320px hingga ultrawide |
| ♿ Accessibility | Navigasi keyboard, kontras WCAG AA, ARIA |
| ⚡ Performance | CSS & JS minified |

---

## 📁 Struktur Folder

```
template1/
├── scss/
│   └── custom.scss           ← Sumber style (EDIT DI SINI)
├── css/
│   ├── custom.css            ← Hasil kompilasi (readable)
│   ├── custom.min.css        ← Hasil kompilasi (minified)
│   ├── fonts.css             ← @font-face lokal (Inter, Plus Jakarta Sans)
│   ├── aos.css               ← Library AOS
│   ├── css/                  ← FontAwesome 6 (CSS + webfonts)
│   ├── fonts/                ← File woff2 self-hosted
│   └── webfonts/
├── js/
│   ├── custom.js             ← Logika kustom (readable)
│   ├── custom.min.js         ← Bundle minified
│   ├── bootstrap.bundle.min.js
│   └── aos.js
├── node_modules/             ← Bootstrap 5.3.8 + Popper
├── tools/
│   └── server.js             ← Server statis lokal (dev)
├── landing.html              ← Landing page perusahaan
├── docs.html                 ← Dokumentasi UI (halaman ini)
├── dashboard.html            ← Dashboard operasional
├── login.html                ← Halaman masuk
├── register.html             ← Pendaftaran
├── password.html             ← Lupa password
├── reset-password.html       ← Reset password
├── 404.html                  ← Halaman tidak ditemukan
├── package.json
└── README.md / README.text
```

---

## 🚀 Instalasi

```bash
# 1. Install dependency
npm install

# 2. Jalankan server pengembangan lokal (opsional)
node tools/server.js
# → buka http://127.0.0.1:4173
# Alternatif: buka landing.html langsung di browser,
# atau via XAMPP (htdocs/ownweb/frontend/template1)

# Tooling build (opsional, jika ingin rebuild):
npm install -D sass terser
```

---

## 🖥️ Local Development Server

Server statis ringan (Node.js murni, tanpa dependency) untuk preview halaman:

```bash
node tools/server.js                 # default → http://127.0.0.1:4173
node tools/server.js --port=8080     # ganti port
node tools/server.js --host=0.0.0.0  # akses dari perangkat lain di jaringan
```

- `/` disajikan sebagai `landing.html` (proyek tidak punya `index.html`).
- Root server otomatis mengikuti folder proyek — jalankan dari mana saja.
- Hentikan server dengan `Ctrl+C`.

---

## 🔨 Perintah Build (CLI)

Semua perintah sudah tersedia sebagai npm scripts (sass & terser otomatis terpasang via `npm install`):

```bash
npm run build:css   # Kompilasi SCSS → css/custom.css + css/custom.min.css
npm run build:js    # Minify js/custom.js → js/custom.min.js
npm run build       # Jalankan keduanya sekaligus
npm run serve       # Jalankan server lokal (tools/server.js)
```

Setara dengan perintah manual:

```bash
# Kompilasi SCSS → CSS (readable)
sass scss/custom.scss css/custom.css

# Kompilasi SCSS → CSS (minified)
sass --style=compressed scss/custom.scss css/custom.min.css

# Minify JS bundle
terser js/custom.js -c -m -o js/custom.min.js
```

> **Catatan:** Saat kompilasi muncul peringatan *deprecation* dari SCSS Bootstrap — itu berasal dari source Bootstrap, bersifat kosmetik, dan tidak memengaruhi hasil (output terverifikasi identik).

---

## 🖥️ Halaman

| Halaman | Isi |
|---|---|
| **landing.html** | Hero, Tentang, Keunggulan, Layanan, Legalitas, Kerja sama (carousel berjalan), Gallery (CSS columns + lightbox), Testimoni (carousel), Karir (accordion), Kontak (form + validasi) |
| **docs.html** | Sidebar 16 menu + search, live preview, code copy, dark mode, table of contents |
| **dashboard.html** | Stat cards, chart (SVG), activity feed, progress proyek, kanban, tabel personel |
| **login.html** | Form login + password toggle + validasi → redirect ke dashboard |
| **register.html** | Form daftar + stepper + cek kecocokan password |
| **password.html** | Form lupa password |
| **reset-password.html** | Form password baru + validasi cocok |
| **404.html** | Halaman tidak ditemukan |

---

## 🌓 Color Mode (Dark / Light / Auto)

Dikelola oleh `js/custom.js` (diadaptasi dari `ColorModes.txt`):

- Pilih tema via dropdown di navbar, footer, atau tombol floating.
- Preferensi tersimpan di `localStorage` dengan kunci `theme`.
- Mode `auto` mengikuti pengaturan sistem (`prefers-color-scheme`).
- Atribut tema: `data-bs-theme="light" | "dark"` pada `<html>`.
- Tombol pemilih cukup diberi atribut `data-bs-theme-value="light|dark|auto"`.

```html
<button data-bs-theme-value="dark">Dark</button>
```

---

## 🎨 Customization

Semua token bisa diubah di `scss/custom.scss`:

```scss
$primary: #dc2626;   // ganti warna aksen
$font-family-display: "Plus Jakarta Sans", sans-serif;

// lalu kompilasi ulang:
// sass scss/custom.scss css/custom.css
```

Design token runtime (CSS variables):

| Token | Contoh Nilai |
|---|---|
| `--cui-primary` | `#dc2626` |
| `--cui-surface` | `#ffffff` / `#211414` (dark) |
| `--cui-radius` | `.625rem` |
| `--cui-shadow-lg` | `0 .75rem 2.5rem rgba(69,10,10,.14)` |
| `--cui-dur` / `--cui-ease` | `250ms` / `cubic-bezier(.4,0,.2,1)` |

---

## 🧩 Komponen & Utilities Kustom

**Layout:** `.section`, `.section-sm`, `.divider`, `.divider-dot`, `.spacer-1..7`, `.shadow-soft(-sm/-lg)`, `.shadow-inset`, `.border-soft`, `.border-soft-strong`

**Tombol:** `.btn-soft`, `.btn-pill`, `.btn-icon`, `.btn-fab`, `card-icon`

**Kartu:** `.card-hover`, `.card-glow`, `.stat-card`, `.service-card`, `.testimonial-card`, `.legal-card`

**Data:** `.badge-soft`, `.avatar(-sm/-lg)`, `.avatar-stack`, `.alert-soft`, `.timeline`, `.stepper`, `.skeleton`, `.activity-feed`, `.kanban-col`

**Lainnya:** `.sidebar`, `.topbar`, `.floating-group`, `.floating-btn`, `.back-to-top`, `.navbar-glass`, `.eyebrow`, `.text-gradient`, `.hero-card`, `.code-block`, `.dropzone`, `.auth-wrap`, `.auth-card`

---

## 🔌 API JavaScript

### `cuiToast(message, type)`

Menampilkan toast notifikasi global.

```js
cuiToast("Data berhasil disimpan!", "success"); // success | danger | warning | info
```

### Data Attributes

| Atribut | Fungsi |
|---|---|
| `data-bs-theme-value` | Tombol pilih tema |
| `data-sidebar-toggle` | Toggle sidebar (docs/dashboard) |
| `data-doc-search` | Pencarian sidebar dokumentasi |
| `data-password-toggle` | Lihat/sembunyikan password |
| `data-dropzone` | Upload drag & drop |
| `data-counter` | Animasi angka saat terlihat (dengan `data-counter-suffix`/`data-counter-prefix`) |
| `data-gallery` | Buka lightbox gallery (modal dibuat otomatis) |

#### Gallery Lightbox

Tambahkan atribut pada elemen yang memuat `<img>` — modal dibuat otomatis oleh `custom.js`, tanpa markup modal tambahan:

```html
<a href="#" data-gallery="Judul Foto" data-caption="Keterangan foto">
  <img src="foto.jpg" alt="Judul Foto">
</a>
```

---

## 📦 Library yang Digunakan

- **Bootstrap 5.3.8** (SCSS source, dikompilasi ulang)
- **Inter & Plus Jakarta Sans** — self-hosted (`css/fonts.css` + `css/fonts/`), tidak butuh internet; refresh via `node tools/download-fonts.js`
- **FontAwesome 6** — ikon `fa-solid` via CSS + webfonts (folder `css/css`)
- **AOS** — animasi scroll reveal (`data-aos="fade-up"` dll.)
- **Gallery grid** — CSS columns (masonry CSS murni di `scss/custom.scss`, tanpa library JS)

---

## ♿ Aksesibilitas

- Kontras teks vs latar memenuhi WCAG AA pada mode terang & gelap.
- Seluruh komponen interaktif dapat dioperasikan via keyboard.
- Label, role, dan `aria-label` tersedia pada elemen penting.

---

## 📄 Lisensi

Proyek ini menggunakan **Bootstrap 5.3.8** (MIT) dan **FontAwesome Free** (CC BY 4.0 / OFL). Digunakan untuk keperluan pengembangan UI.

---

© 2026 PT. Surya Kusuma Services — Custom UI v1.0.0
