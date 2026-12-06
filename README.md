# Portfolio Landing — Ivan Rayhan

Portfolio pribadi dengan CMS/admin panel sederhana untuk mengelola konten secara dinamis: profil/resume dan studi kasus portofolio (business process flow, ERD, dokumentasi teknis, user testing, dan proses pembuatan), masing-masing dilengkapi diagram Mermaid yang bisa diedit sebagai teks.

## Menjalankan secara lokal

```bash
npm install
cp .env.local.example .env.local   # lalu ganti ADMIN_USERNAME/ADMIN_PASSWORD/SESSION_SECRET
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk situs publik, dan [http://localhost:3000/admin](http://localhost:3000/admin) untuk admin panel.

## Struktur konten

Semua konten (profil, pengalaman, pendidikan, pengaturan situs, dan studi kasus portofolio) disimpan di `data/content.json` dan dibaca/ditulis lewat `src/lib/content.ts`. Tidak perlu database eksternal.

- `src/lib/types.ts` — bentuk data (`Profile`, `CaseStudy`, dll).
- `src/app/api/*` — REST API untuk CRUD (dipakai oleh admin panel).
- `src/app/admin/*` — UI admin (dilindungi login).
- `src/app/portfolio/*` — halaman publik studi kasus.

Setiap studi kasus punya field `businessProcessFlow.mermaid` dan `erd.mermaid`, ditulis sebagai kode [Mermaid](https://mermaid.js.org/) (flowchart/erDiagram) dan dirender jadi diagram di sisi klien — bisa diedit langsung dari admin panel tanpa perlu upload gambar.

## Login admin

Kredensial diatur lewat environment variable (lihat `.env.local.example`):

- `ADMIN_USERNAME` (default `admin`)
- `ADMIN_PASSWORD` (default `changeme123` — **wajib diganti sebelum deploy**)
- `SESSION_SECRET` — string acak panjang untuk menandatangani cookie sesi

## Catatan deployment

Konten disimpan sebagai file JSON di disk (`data/content.json`), bukan database. Ini cocok untuk deployment di server dengan disk persisten (VPS, container dengan volume, dsb). **Tidak cocok untuk platform serverless read-only seperti Vercel** kecuali `data/` dipindah ke storage eksternal (mis. database atau object storage) — karena perubahan dari admin panel tidak akan tersimpan permanen di lingkungan serverless.
