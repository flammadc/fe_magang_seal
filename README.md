# Berita Kini

Portal berita Indonesia hasil penerapan desain Figma "Berita Kini" — technical test SEAL Magang Batch 1 2027. Dibangun dengan Next.js App Router + Tailwind CSS, JavaScript murni (tanpa TypeScript), dan data dari API berita publik.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build produksi:

```bash
npm run build
npm start
```

## Fitur

**Halaman Beranda**

- Hero headline dengan carousel manual (5 berita terbaru bergambar).
- Berita Terpopuler — 3 berita dari kategori berbeda, penomoran 1–3.
- Rekomendasi Untuk Anda — grid 8 artikel, pencarian (`?q=`), filter kategori (`?kategori=`), dan paginasi server-rendered.
- Banner promosi carousel 3 slide.
- Header sticky: putih 104px → biru 80px saat scroll, menu kategori 8 kategori di desktop dan mobile.

**Halaman Detail Berita** (`/berita/[id]`)

- Breadcrumb Beranda › Kategori › Detail.
- Judul, meta kategori/tanggal, gambar 16:9 beserta kredit sumber.
- Ringkasan dari API + tombol "Baca artikel lengkap di {sumber}" menuju tautan asli (tanpa scraping).
- Komentar tersimpan di `localStorage` (balasan 1 tingkat, batas 50 karakter, paginasi lokal).
- Berita Terkait dan sidebar Berita Terpopuler.

**Lainnya**

- Newsletter dengan validasi email + status sukses (tanpa backend).
- Halaman 404 dan error boundary.
- Responsif: 1440px desktop hingga 390px mobile.

## Sumber Data

[berita-indo-api-next.vercel.app](https://github.com/febbyadiatma/berita-indonesia-api) — 3 sumber, 21 endpoint topik diambil paralel, dinormalisasi, didedupe per tautan, diurutkan per tanggal:

| Sumber        | Endpoint                                                                   |
| ------------- | -------------------------------------------------------------------------- |
| CNN Indonesia | 7 topik kategori (nasional … gaya-hidup)                                    |
| CNBC Indonesia | news, market, entrepreneur, syariah, tech, lifestyle                      |
| Antara News   | politik, hukum, ekonomi, olahraga, dunia, hiburan, lifestyle, tekno        |

ID artikel = SHA-1 base64url dari tautan sumber. Gambar dibatasi ke host terpercaya (detik, antaranews, cnnindonesia, cnbcindonesia, dll.) dengan fallback placeholder bila gagal.

Data di-cache 5 menit (`use cache` + `cacheLife`) sehingga build dan halaman detail tidak membebani API.

## Struktur

```
app/
  page.js              # Beranda (hero, populer, rekomendasi, banner)
  berita/[id]/page.js  # Detail berita
  not-found.js         # 404
  error.js             # Error boundary
  layout.js            # Shell: font, header, footer
components/            # 14 komponen UI
lib/
  news.js              # Fetch, normalisasi, dedupe, seleksi konten
  categories.js        # 8 kategori kanonik
  format.js            # Format tanggal Indonesia
design-figma/          # Referensi desain (jangan diubah)
```

## Deploy

Proyek ini dideploy ke Vercel. Deploy manual: `npx vercel --prod`.
