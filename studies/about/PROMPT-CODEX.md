# Prompt untuk Codex Desktop

Salin isi blok berikut setelah membuka folder about-lab.

```text
Sempurnakan proyek Next.js lokal ini agar halaman /about semakin dekat dengan https://www.humaan.com/about, terutama komposisi, ritme dan respons terhadap scroll. Kerjakan langsung pada proyek ini. Pertahankan React, Next.js, Turbopack, Lenis, framer-motion dan CSS. Jangan deploy. Jangan memasang pelacak, menghubungkan formulir, atau menyalin bundle produksi.

Baca README.md dan app/kinetics.ts terlebih dahulu. Jalankan npm ci bila dependency belum tersedia. Jalankan baseline npm run check, npm test, npm run build dan node tests/production.mjs. Setelah build, jalankan npm run test:ui jika Chromium Playwright tersedia. Jika belum, gunakan npx playwright install chromium lalu ulangi. Jika REA MCP tersedia, periksa binary_session dengan {} dan gunakan hanya alat relevan untuk analisis tampilan publik. Jika tidak tersedia, lanjutkan dengan browser dan pengukuran DOM. Jangan mengaku memakai REA jika tidak ada panggilan yang berhasil.

Buka referensi dan hasil lokal berdampingan pada ukuran konten yang sama. Mulai dengan 1521 × 720, 1440 × 900 dan 390 × 844. Periksa lebar aktual clientWidth dan scrollbar. Tunggu font dan gambar selesai dimuat. Ambil screenshot awal dan sesudah scroll 440, 1050, 1790 px pada desktop. Periksa scroll naik kembali. Ukur koordinat baris judul, gambar, mask, warna, tinggi navigasi dan awal paragraf. Pada lebar 1521, target posisi y judul pertama sekitar 355,55 lalu -40,45 pada scroll 440. Target foto sekitar 216 lalu -48. Pertahankan keselarasan mask dan foto hingga selisih kurang dari 1 px. Jangan menumpuk easing kedua pada hasil scroll Lenis.

Perbaiki selisih terbesar pada hero terlebih dahulu, lalu navigasi mobile, peralihan ke galeri, grid klien, testimoni, foto grup biru, gerak kolom profil dan footer. Bandingkan bagian selain hero relatif ke posisi elemennya karena teks contoh memengaruhi panjang halaman. Cocokkan animasi masuk dan hover dari beberapa frame. Pisahkan ukuran yang teramati dari perkiraan. Gunakan file font dan video lokal bila tersedia serta diizinkan. Jika belum ada, pertahankan fallback dan dokumentasikan selisihnya. Jangan mengubah teks kutipan contoh menjadi klaim nyata.

Uji lagi setelah perubahan. Pastikan tidak ada horizontal overflow, error hydration, event listener ganda atau frame animasi tertinggal. Cek tombol sebelumnya dan berikutnya, jeda galeri, keyboard, sentuhan dan prefers-reduced-motion. Simpan laporan ringkas di PERBANDINGAN.md berisi ukuran sebelum dan sesudah, perubahan kode, tes yang benar-benar dijalankan dan perbedaan yang tersisa. Jangan berhenti di tahap rencana.
```
