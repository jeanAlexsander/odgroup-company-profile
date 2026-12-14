# About Lab • Studi gerak Humaan

Proyek Next.js lokal untuk mempelajari [About Humaan](https://www.humaan.com/about). Ini latihan independen dan tidak berafiliasi dengan Humaan. Halaman yang dibuat hanya /about. Beranda lokal menampilkan halaman yang sama agar mudah dibuka. Navigasi mengarah ke bagian di halaman ini.

## Mulai di Codex Desktop

1. Ekstrak ZIP, lalu buka folder **about-lab** yang berisi package.json sebagai proyek lokal di Codex Desktop.
2. Gunakan Node.js 24 dan npm. Dari terminal pada folder tersebut, jalankan dua perintah berikut.

```sh
npm ci
npm run dev
```

3. Buka [localhost:3000/about](http://localhost:3000/about). Jika port 3000 terpakai, ikuti alamat yang tercetak di terminal dan tambahkan /about.
4. Gulir perlahan sampai kepala tim menutupi huruf pada judul. Klik galeri untuk jeda atau lanjut, gunakan tombol panah pada testimoni, lalu coba tarik bentuk berwarna di footer. Coba juga lebar 390 px.
5. Tempel prompt dari PROMPT-CODEX.md ke Codex. REA opsional. Aplikasi tidak bergantung pada server MCP.

## Apa yang sudah dibuat

- Next.js App Router, React, TypeScript, Turbopack, Lenis, Framer Motion, CSS biasa. Versi dikunci dalam package-lock.json. CSV Wappalyzer mengambil sampel beranda Humaan dan tidak memuat versi paket atau konfigurasi animasi.
- Navigasi transparan di atas pada desktop dan di bawah pada ponsel, sorotan kursor, hero dengan foto dan mask, galeri horizontal, grid klien, enam kelompok layanan, carousel, foto studio biru berlapis, 20 profil, penghargaan, nilai kerja dan footer interaktif.
- Tidak ada pelacak, pengiriman formulir, atau koneksi ke layanan Humaan. Alamat kontak memakai example.com. Semua gambar disajikan lokal. Font Inter dimuat dari paket npm.
- Proyek ini tidak memuat source code produksi Humaan. Foto dan mask dari situs publik Humaan disertakan untuk studi lokal. Daftar URL ada di SOURCES.txt, sesuai urutan hero, foreground, team, front, back, 12 item strip, lalu 20 profil. Tidak ada lisensi penggunaan ulang merek atau media yang diberikan bersama proyek ini. Sebelum menerbitkan, ganti identitas, foto, mask, profil, daftar klien dan klaim penghargaan dengan materi milikmu atau berizin.

## Parameter yang bisa dicocokkan

Ukuran acuan di bawah dalam piksel CSS. Pengukuran desktop berasal dari jendela 1536 × 720 dengan area konten 1521 px. Saat browser memakai scrollbar overlay, gunakan area konten 1521 px untuk membandingkan. Toleransi beberapa piksel wajar untuk tipe huruf dan scrollbar yang berbeda.

| Elemen | Acuan desktop | Acuan ponsel |
| --- | --- | --- |
| Judul | 223,49 px, line-height 183,26 px, weight 500 | 56,80 px, line-height 46,58 px pada lebar 390 |
| Baris pertama | x 40,63 dan y 355,55 | x 20 dan y 90 |
| Foto awal | x 0, y 216, lebar 1521, tinggi 1533 | y 181, lebar konten 375 |
| Navigasi | sekitar 440 × 44, 20 px dari atas | dekat bawah dengan ruang untuk safe area |
| Profil | empat kolom berselang-seling | satu kolom |

Di desktop, ketika scroll berubah dari 0 ke 440 px, posisi baris pertama berubah dari 355,55 menjadi −40,45. Foto berubah dari 216 menjadi −48. Itulah alasan transform CSS judul menambah kembali 10% jarak scroll dan foto 40%. Pada scroll 1050, posisi foto sekitar −414. Rumus tersebut mengacu pada gerak setelah posisi scroll stabil. Durasi masuk, easing, gerak galeri, warna transisi dan breakpoint pada proyek ini merupakan perkiraan. Pada ponsel dan mode reduced motion, offset parallax hero dinonaktifkan.

## Peta kode

| Berkas | Bagian yang bisa diubah |
| --- | --- |
| app/about/page.tsx | Urutan bagian, daftar, konten editorial |
| app/scene.tsx | Lenis, sorot kursor, hero, reveal, foto biru |
| app/kinetics.ts | Rasio parallax, jeda antarbaris, kecepatan galeri dan kata |
| app/styles.css | Warna, ukuran, responsivitas dan reduced motion |
| app/interactions.tsx | Navigasi, galeri, carousel, profil dan footer |
| app/media.ts | Pemetaan media dan profil |

Jika mengganti foto utama, gunakan mask transparan dengan komposisi yang sama. Gunakan bagian opak untuk orang dan objek yang harus menutupi huruf. Pastikan foto dasar dan lapisan foreground menggunakan koordinat serta transform yang identik. Ubah juga rasio ukuran teks di TitleLine jika mengganti kata.

## Perbedaan dari referensi

Inter menggantikan Neue Montreal. Logo dan logo klien menggunakan tipografi sederhana. Tiga slot video menampilkan poster. Teks panjang dan kutipan memakai contoh, bukan testimoni resmi. Footer memakai elemen yang bisa diseret dan keyframe pantulan, tanpa simulasi tabrakan fisika. Navigasi berupa tautan bagian lokal, tanpa megamenu dan transisi antarhalaman. Waktu animasi dan detail hover masih perlu disandingkan dengan referensi. Tidak ada klaim sama persis per piksel.

## Pengujian

Hentikan server dev terlebih dahulu. Jalankan dari root proyek.

```sh
npm run check
npm test
npm run build
node tests/production.mjs
```

Untuk pemeriksaan tampilan dengan Chromium, setelah build jalankan dua perintah berikut. Instalasi pertama mengunduh Chromium.

```sh
npx playwright install chromium
npm run test:ui
```

Tes UI menjalankan server produksi lokal pada port 3107, memeriksa empat ukuran layar dan mode reduced motion, lalu menyimpan screenshot ke test-results. Tes ini memeriksa proyek lokal saja. Bandingkan dengan situs referensi pada ukuran yang sama. Pada saat pengemasan, pemeriksaan tipe, tiga tes dasar, build dan validasi HTML produksi lolos. Lima tes UI sudah terdaftar tetapi belum dijalankan di browser.
