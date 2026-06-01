# HBICS — Website Profil Sekolah & PPDB (Demo / MVP)

Redesign demo untuk **Sekolah Kristen Harapan Bangsa Balikpapan** (Harapan Bangsa Integrated Christian School).
Dibangun sebagai purwarupa UI/UX premium — **tanpa backend**, semua interaksi berjalan di sisi klien.

> Referensi konten: https://hbics.sch.id

## ✨ Fitur

- **7 halaman**: Beranda, Tentang, Akademik, Fasilitas, PPDB, Berita, Kontak
- **Beranda** — hero animatif, statistik berhitung (counter), jenjang pendidikan, program unggulan, testimoni, berita, CTA
- **Tentang** — kisah, visi & misi, filosofi *Sekolah K.A.R.Y.A*, timeline perjalanan
- **Akademik** — pemilih jenjang interaktif, kurikulum Cambridge, daftar mapel & ekskul, program khas
- **PPDB** (unggulan):
  - **Kalkulator biaya** interaktif (jenjang × program × diskon sibling, real-time)
  - **Formulir pendaftaran multi-langkah** dengan ringkasan & integrasi WhatsApp prefilled
  - Program & diskon (Trust, Early Bird, Diskon Khusus, Sibling, Beasiswa)
- **Berita** — filter kategori + galeri mozaik
- **Kontak** — info, peta Google Maps embed, form pesan
- Animasi scroll-reveal, tilt cards, page transitions (Framer Motion)
- Responsif penuh (mobile → desktop), floating WhatsApp button

## 🛠️ Teknologi

- React 18 + Vite
- Tailwind CSS (palet brand kustom: navy + biru royal + aksen emas)
- Framer Motion (animasi)
- React Router (navigasi multi-halaman)
- lucide-react (ikon)

## 🚀 Menjalankan

```bash
npm install      # sekali saja
npm run dev      # mode pengembangan -> http://localhost:5173
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

## 📁 Struktur

```
src/
├─ components/   # Navbar, Footer, PageHero, Logo, FloatingWhatsApp, ui (animasi & helper)
├─ data/         # school.js — sumber konten terpusat (mudah diedit)
├─ pages/        # Home, About, Academics, Facilities, PPDB, News, Contact
├─ App.jsx       # routing + transisi halaman
└─ index.css     # tema & utilities
```

## 📝 Catatan Demo

- Tidak ada server/database. Form menampilkan status sukses di klien; data PPDB dapat dikirim via WhatsApp prefilled.
- Angka biaya pada kalkulator adalah **ilustrasi**, bukan biaya resmi sekolah.
- Visual galeri menggunakan placeholder gradien — siap diganti dengan foto asli saat produksi.
- Seluruh konten (statistik, program, diskon) terpusat di [`src/data/school.js`](src/data/school.js) agar mudah diperbarui.
