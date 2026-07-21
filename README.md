<div align="center">

# ☕ Kopi Senja

**Landing page modern untuk kedai kopi lokal**

Contoh project UMKM — dirancang dari nol dengan identitas visual custom, bukan template generik.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-gray)](#-lisensi)

</div>

---

## 📖 Tentang Project

**Kopi Senja** adalah landing page satu halaman untuk kedai kopi fiktif, dibuat sebagai portfolio piece untuk menunjukkan pendekatan desain-ke-kode untuk klien UMKM. Fokusnya: identitas visual yang hangat dan khas, struktur konten yang jelas, dan pengalaman yang mulus di semua ukuran layar.

## ✨ Fitur


|
 Fitur 
|
 Deskripsi 
|
|
---
|
---
|
|
 🎨 
**
Desain custom
**
|
 Palet warna & tipografi dirancang khusus (DM Serif Display, Inter, Caveat) — bukan template Tailwind bawaan 
|
|
 📱 
**
Fully responsive
**
|
 Nav horizontal di desktop, hamburger menu slide-down di mobile 
|
|
 🍵 
**
Menu interaktif
**
|
 Daftar menu dikelompokkan per kategori dengan gaya "papan menu" bergaris titik-titik 
|
|
 📍 
**
Info lokasi & jam buka
**
|
 Alamat, jam operasional, dan peta lokasi 
|
|
 💬 
**
CTA kontak langsung
**
|
 Link WhatsApp, Instagram, dan Email siap klik 
|

## 📸 Screenshot

<div align="center">

### Desktop
![Desktop preview](public/screenshot-desktop.png)

### Mobile
<img src="public/screenshot-mobile.png" alt="Mobile preview" width="320" />

</div>

## 🛠️ Tech Stack


|
 Kategori 
|
 Tools 
|
|
---
|
---
|
|
 Framework 
|
[
React 19
](
https://react.dev/
)
|
|
 Build Tool 
|
[
Vite 7
](
https://vitejs.dev/
)
|
|
 Styling 
|
[
Tailwind CSS v4
](
https://tailwindcss.com/
)
|
|
 Font 
|
 Google Fonts — DM Serif Display, Inter, Caveat 
|
|
 Linting 
|
 ESLint 
|

## 🚀 Menjalankan Secara Lokal

```bash
# clone repo
git clone https://github.com/nasyuwaikrima/kopi-senja.git
cd kopi-senja

# install dependencies
npm install

# jalankan dev server
npm run dev
```

Buka `http://localhost:5173` di browser.

### Build untuk production

```bash
npm run build
```

## 📁 Struktur Project

kopi-senja/
├── public/
│ └── kopisenja.png
├── src/
│ ├── components/
│ │ ├── Nav.jsx
│ │ ├── Hero.jsx
│ │ ├── Menu.jsx
│ │ ├── About.jsx
│ │ ├── Location.jsx
│ │ └── Footer.jsx
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── index.html
├── vite.config.js
└── package.json


## 🗺️ Roadmap

- [ ] Integrasi peta interaktif (Google Maps embed)
- [ ] Animasi scroll-reveal per section
- [ ] Dark mode toggle
- [ ] Deploy ke Vercel

## 📄 Lisensi

Project ini dibuat untuk keperluan portfolio/contoh kerja freelance. Bebas digunakan sebagai referensi.

---

<div align="center">

Dibuat dengan ☕ oleh **[nasyuwaikrima](https://github.com/nasyuwaikrima)**

</div>