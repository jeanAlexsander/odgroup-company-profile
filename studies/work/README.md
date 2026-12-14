# Work Lab • Studi halaman Work Humaan

Proyek Next.js lokal untuk mempelajari [Work Humaan](https://www.humaan.com/work)
pada 1521, 1440, dan 390 px. Ini latihan independen, bukan salinan produksi dan
tidak berafiliasi dengan Humaan. Rincian angka ada di `PERBANDINGAN.md`.

## Mulai

```sh
npm ci
npm run dev
```

Buka [localhost:3000/work](http://localhost:3000/work). Beranda lokal menampilkan
halaman yang sama. Build produksi lokal:

```sh
npm run build
npm run start -- --hostname 127.0.0.1 --port 3107
```

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Halaman `/work` yang sama |
| `/work` | Hero, 10 kategori, 16 kartu, footer |
| `/work?category=<slug>` | Filter di halaman yang sama |
| `/work/<slug>` | Stub pengaman tautan (bukan halaman kasus asli) |

Slug kategori: `featured`, `professional-services`, `not-for-profit`,
`innovation`, `property-home`, `education`, `health-wellbeing`, `industry`,
`community-purpose`, `ui-ux`. Slug tak dikenal kembali ke `featured`.

## Cakupan

- Next.js App Router, React, TypeScript, Turbopack, Lenis, framer-motion, CSS biasa.
- Hero dengan kotak kata terukur, kategori, grid 16 kartu (landscape span 2),
  reveal scroll, hover poster, footer.
- `prefers-reduced-motion` mematikan Lenis, animasi hero, reveal, hover, dan drag.
- Media poster disajikan lokal dari `public/work/`; URL asal di `SOURCES.txt`.
- Tidak ada deploy, pelacak, form terhubung, atau koneksi ke layanan Humaan.
  Kontak memakai `example.com`.

## Peta kode

| File | Peran |
| --- | --- |
| `app/work/page.tsx` | Rakit halaman |
| `app/work/interactions.tsx` | Navigasi, hero, footer |
| `app/work/data.ts` | 16 proyek + kategori |
| `app/work/grid.tsx` | Grid dan bar kategori |
| `app/work/card.tsx` | Kartu + reveal |
| `app/work/filter.tsx` | Filter `?category=` |
| `app/work.css` | Geometri halaman kerja |
| `app/effects.tsx`, `app/kinetics.ts` | Lenis, glow, konstanta gerak |
| `app/work/fetch-media.mjs` | Unduh poster sekali |
| `tests/measure.mjs` | Harness ukur Playwright |
| `tests/work.spec.ts` | 15 tes UI |

## Tes dan audit

```sh
npm run check
npm test
npm run build
node tests/production.mjs
npm run test:ui
```

Untuk audit langsung, jalankan server di port 3107 lalu:

```sh
node tests/audit.mjs
node tests/measure.mjs --target local --base http://127.0.0.1:3107/work --out measurements/after
```

Target referensi ada di `tests/work-targets.json`; capture mentah di
`measurements/reference/`, baseline di `measurements/before/`, hasil akhir di
`measurements/after/`, filter di `measurements/filters/`, audit di
`measurements/audit/`, dan log di `measurements/final/`.

## Perbedaan utama dari referensi

- Font Inter, bukan Neue Montreal; lebar kata hero dikoreksi dengan `scaleX`.
- Sembilan kartu video belum punya hover video; hanya poster.
- Halaman kategori dan detail asli tidak dibuat; tautan kartu menuju stub.
- Navigasi memakai anchor lokal; Expertise bukan megamenu.
- Footer mengikuti pola about-lab, bukan sticky CTA persis seperti referensi.
- Reveal/hover adalah pendekatan lokal, bukan salinan animasi produksi.
