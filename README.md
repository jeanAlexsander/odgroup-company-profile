# Oemah Daun Groups

Company profile Oemah Daun Groups — kelompok usaha yang berbasis di Purwokerto, Jawa Tengah.

## Menjalankan aplikasi

Gunakan Node.js 22.13 atau lebih baru. Dari folder utama proyek:

```sh
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000/).

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Beranda grup dan kartu kelima entitas |
| `/about` | Tentang grup, cerita, visi & misi, nilai |
| `/brands` | Daftar lengkap entitas |
| `/brands/<slug>` | Company profile masing-masing entitas |
| `/contact` | Kontak grup dan kontak tiap entitas |

Kelima entitas:

- `nava-hotel` — Nava Hotel
- `ayam-goreng-oemah-wangi` — Ayam Goreng Oemah Wangi
- `oemah-daun-cafe-resto` — Oemah Daun Cafe & Resto
- `table-nine` — Table Nine Resto
- `multy-celuler` — Multy Celuler

## Mengubah data entitas

Semua teks, kontak, gambar, dan warna entitas berada di satu file:
`app/brands/data.ts`. Menambah atau mengubah entitas di sana akan langsung
bermuncul di beranda, halaman `/brands`, halaman detail, dan footer.

Foto ilustrasi tiap entitas ada di `public/brands/<slug>/` (3 foto per entitas,
diunduh dari Pexels dengan lisensi gratis). Ganti file `.jpg` tersebut dengan
foto outlet resmi saat tersedia — nama file tetap sama agar tidak perlu mengubah
path di `app/brands/data.ts`.

Data alamat, kontak, jam buka, dan menu diisi dari akun Instagram resmi, Google
Maps, serta situs publik lainnya. Field bertanda `TODO` (tahun berdiri, email
beberapa entitas, akun Instagram Nava Hotel) belum tersedia di sumber publik dan
perlu dikonfirmasi. Jam buka Table Nine dan Multy Celuler mengikuti akun
Instagram resmi; beberapa sumber lain mencantumkan jam berbeda.

## Animasi

Situs memakai Framer Motion untuk transisi intro, choreografi hero yang berbeda
per entitas, reveal saat scroll, katalog bergiliran, lightbox galeri, progres
scroll, dan efek kursor. Semua efek berat otomatis dimatikan pada perangkat
sentuh atau saat `prefers-reduced-motion: reduce` aktif.

## Pengembangan

```sh
npm run check   # next typegen + tsc --noEmit
npm test        # pengujian geometri existing
npm run build   # build produksi
```

> Catatan: `tests/about/*` dan `tests/work/*` adalah skrip pengukuran dari studi
> layout sebelumnya, bukan pengujian konten company profile ini.
