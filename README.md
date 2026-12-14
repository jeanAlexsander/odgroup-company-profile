# Humaan Lab

Studi lokal gerak dan layout dengan Next.js. About dan Work tersedia dari satu aplikasi.

## Menjalankan aplikasi

Gunakan Node.js 22.13 atau versi lebih baru. Dari folder utama `Humaan-About-Codex`, jalankan:

```sh
npm ci
npm run dev
```

- [Home](http://localhost:3000/) menampilkan showcase, pilihan proyek, dan pengantar studio.
- [About](http://localhost:3000/about) menampilkan studio, galeri, dan profil tim.
- [Work](http://localhost:3000/work) menampilkan proyek dan filter kategori.
- Kartu di Work membuka rute ringkas `/work/<slug>`.

Histori studi dan sumber media ada di `studies/`. Hasil pengukuran sebelumnya ada di `measurements/`.

## Pengujian

```sh
npm run check
npm test
npm run build
npm run test:production
npx playwright install chromium
npm run test:ui
```
