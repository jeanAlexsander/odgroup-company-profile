# Perbandingan `/about` lokal vs https://www.humaan.com/about

Tanggal kerja: 14 Desember 2026. Proyek: `C:\1CodePerimental\Humaan-About-Codex\about-lab`.
Referensi: `https://www.humaan.com/about` (dibuka publik, tanpa login).
Lokal: `http://127.0.0.1:3107/about` (build produksi `next start`).

Alat ukur: Playwright 1.66 + Chromium bawaan paket, DOM `getBoundingClientRect`/`getComputedStyle`.
Tidak ada klaim pemakaian REA dalam laporan ini; semua angka berasal dari Playwright/DOM dan CSS.
Tidak ada deploy, tracker baru, koneksi formulir, atau penyalinan bundle produksi.

## Ringkasan hasil

- Seluruh pemeriksaan akhir lolos: `npm run check` (exit 0), `npm test` (3/3), `npm run build` (exit 0),
  `node tests/production.mjs` (2 rute OK), `npm run test:ui` (11/11).
- Tidak ada overflow horizontal atau error konsol di lokal pada 1521, 1440, 390, dan 360.
- Metrik yang paling dekat dengan referensi: foto hero, nav desktop, sel/gap grid klien di 1521,
  lebar blockquote, tinggi blockquote, scene biru, geometri kartu profil, dan CTA/footer mobile.
- Sisa terbesar: tinggi section kutipan (toolbar masih in-flow, bukan di bawah section),
  tinggi section profil desktop/mobile (padding vs margin referensi), dan tinggi footer desktop
  (CTA lokal 2 baris selebar 1358 px; referensi 3 baris selebar 744 px).

## Metode dan basis angka

- Viewport uji: 1521×720, 1440×900, 390×844, dan 360×800 (360 hanya audit, bukan tabel target).
- Chromium headless melaporkan `clientWidth = innerWidth`; scrollbar overlay 0 px. Jadi
  `contentWidth` = lebar viewport pada semua capture. Target px di bawah adalah basis 1521;
  untuk lebar lain nilai CSS memakai `vw`/`vh` dan diskalakan oleh browser.
- Untuk referensi, `overflow.maxRight` tidak valid (elemen ber-transform/overflow). Bukti overflow
  yang dipakai adalah `scrollWidthReal`; nilainya sama dengan `clientWidth` di ketiga viewport.
- Section non-hero dibandingkan lewat landmark (kartu, sel, blockquote, CTA, lokasi, footer bar),
  bukan lewat tinggi halaman, karena teks contoh berbeda dari teks asli dan ikut mengubah tinggi.
- `sebelum` = capture baseline Task 1–2 atau nilai tes lama yang terdokumentasi di ledger.
  Tanda "—" berarti tidak ada capture baseline untuk field itu (bukan nol).
- Angka footer/profil "sesudah" memakai probe setelah discroll ke section (`probe15`/`probe16`).
  Capture pada scroll 0 dapat menampilkan CTA/opacity yang belum settle (contoh CTA mobile 82 px
  saat tersembunyi vs 122 px setelah terlihat).

### Waktu capture dan lebar konten

| Viewport | Referensi (UTC) | Lokal (UTC) | contentWidth ref/lokal | scrollWidthReal ref/lokal | Scrollbar |
|---|---|---|---|---|---|
| 1521×720 | 2026-12-14T09:35:10Z | 2026-12-14T11:56:13Z | 1521 / 1521 | 1521 / 1521 | overlay, 0 px |
| 1440×900 | 2026-12-14T09:35:19Z | 2026-12-14T11:56:21Z | 1440 / 1440 | 1440 / 1440 | overlay, 0 px |
| 390×844 | 2026-12-14T09:35:29Z | 2026-12-14T11:56:26Z | 390 / 390 | 390 / 390 | overlay, 0 px |
| 360×800 | — (hanya audit lokal) | audit 2026-12-14 | 360 / 360 | 360 / 360 | overlay, 0 px |

Referensi mencatat 1 error konsol per capture: gambar pelacak LinkedIn diblokir CSP situs
(`img-src ... px.ads.linkedin.com`). Lokal mencatat 0 error konsol.

## Tabel 1 — Hero dan bagian atas, 1521×720

| Metrik | Target / README | Sebelum | Sesudah | Delta sesudah | Status |
|---|---|---|---|---|---|
| Baris pertama judul, y | 352,08 (1536: 355,55; referensi terukur 351,08) | 355,55 | 352,08 | 0,00 (ref +1,00) | membaik |
| Baris pertama judul, x | 40,63 (referensi 39,23) | 40,63 | 40,61 | -0,02 (ref +1,38) | tetap |
| Font judul / line-height | 221,31 / 181,47 | — | 221,305 / 181,471 | -0,005 / +0,001 | tetap |
| Foto (`plate`) y / ukuran | 216 / 1521×1533,16 | 216 | 216 / 1521×1533,16 | 0 | tetap |
| Mask `.cut` vs `plate` | selisih < 1 px | — | 0 px, ukuran sama | 0 | tetap |
| Intro y / lebar | 2026,69 / 1440,53 | — | 2023,70 / 1429,73 | -2,99 / -10,80 | sisa kecil (teks contoh) |
| Nav box / posisi | 443,09×45 @ (538,95, 20) | 443,08×45 @ (538,96, 20) | 443,08×45 @ (538,96, 20) | ±0,01 | tetap |

Catatan: README menulis baris pertama 355,55 px dan foto 216/1533. Angka 355,55 adalah basis 1536;
saat viewport 1521, target 23,148vw menghasilkan 352,08. Referensi terukur 351,08, jadi selisih
1 px. Ini keputusan basis yang sudah dicatat di ledger, bukan pelonggaran toleransi.
Font lokal adalah Inter dengan weight 485 dan letter-spacing sekitar -0,062em untuk mendekati
Neue Montreal 500; ini sumber sisa lebar baris judul.

## Tabel 2 — Section utama, 1521×720

| Metrik | Target / referensi | Sebelum | Sesudah | Delta sesudah | Status |
|---|---|---|---|---|---|
| Tinggi galeri | 495 | — | 494,31 | -0,69 | baik |
| Sel klien | 275,23 persegi | 278,66 | 275,27 | +0,04 | membaik |
| Gap grid klien | 8,048 | 7,605 | 8,046 | -0,002 | membaik |
| Lebar grid klien | 1408,36 | 1423,66 | 1408,47 | +0,11 | membaik |
| Lebar daftar capabilities | 1096,48 | 1167,39 (grid lama) | 1096,42 | -0,06 | membaik |
| Tinggi grup capabilities pertama | 248,95 | — | 249,00 | +0,05 | baik |
| Lebar section kutipan | 1116,59 | 1049,48 | 1116,56 | -0,03 | membaik |
| Lebar blockquote | 1036,13 | 1049,48 | 1036,09 | -0,04 | membaik |
| Tinggi blockquote | 362,11 | 357,42 | 362,14 | +0,03 | membaik |
| Tinggi section kutipan | 539,14 | 449,05 | 463,77 | -75,37 | sisa |
| Tinggi scene biru | 1217,19 | 1216,80 | 1216,80 | -0,39 | tetap |
| Judul biru 1, top | 23% (279,86 px) | 10% (121,67 px) | 23% (279,86 px) | 0 | membaik |
| Judul biru 2, top | 34% (413,71 px) | 23% (279,86 px) | 34% (413,71 px) | 0 | membaik |
| Line-height judul biru | 1,0 | 0,83 | 1,0 | 0 | membaik |
| Kartu profil | 345,05×423,73 | 344,78×423,41 | 344,78×423,41 | -0,27×-0,32 | sisa kecil |
| Gap kartu profil | 20,12 | 20,23 | 20,23 | +0,11 | sisa kecil |
| Jarak vertikal antar kolom profil | 262,58 | 261,74 | 261,74 | -0,84 | baik |
| Tinggi section profil | 2337,20 | 2583,16 | 2583,16 | +245,96 | sisa |
| Tinggi footer | 770,13 (settled) | 687,81 | 717,13 | -53,00 | membaik, sisa |
| Font CTA footer | 70,417 | 67,84 | 70,42 | +0,003 | membaik |
| Kotak CTA footer | 744,31×213,25 | 1358,28×135,69 | 1358,28×140,84 | — | sisa (teks/markup) |
| Font lokasi footer | 17,101 | 17,49 | 17,096 | -0,005 | membaik |
| Gap kolom lokasi | 70,417 | 121,68 | 70,42 | +0,003 | membaik |
| Margin-bottom lokasi | 90,536 | 106,47 (7vw) | 90,50 | -0,04 | membaik |
| Tinggi footer bar | 91,83 | 56,88 | 82,19 | -9,64 | membaik, sisa |
| Padding-top footer bar | 30,179 | 35,74 (2,35vw) | 30,18 | 0 | membaik |
| Border-top footer bar | `1px solid rgb(130, 215, 255)` | `#bcddeb` | cocok | — | membaik |

Sisa yang perlu dibaca bersama angka di atas:

- Kutipan: lebar, blockquote, dan tinggi blockquote sudah sama; section masih 75,37 px lebih pendek
  karena `.quoteTools` berada di alur normal (margin-top 3vw) sedangkan referensi menempatkan
  toolbar di dasar blok yang lebih tinggi. Tidak ada overflow.
- Profil desktop: kartu, gap, dan offset kolom cocok; section lebih tinggi 245,96 px karena lokal
  memakai padding 14vw atas / 10vw bawah (212,94 + 152,10), sedangkan referensi memakai margin
  luar 201,19 px dan tinggi kolom yang dipotong reveal.
- Footer desktop: CTA lokal selebar 1358 px sehingga teks muat 2 baris (140,84 px); CTA referensi
  dibatasi 744 px sehingga menjadi 3 baris (213,25 px). Footer lokal juga tidak meniru heading
  yang tumpang-tindih di atas footer seperti referensi.
- Capabilities: ujung kanan daftar sama (≈1152,7), tetapi x kolom ketiga lokal 953,81 vs referensi
  855,45 karena track otomatis mengikuti metrik font Inter; bukan pergeseran container.

## Tabel 3 — Mobile 390×844

| Metrik | Target / referensi | Sebelum | Sesudah | Delta sesudah | Status |
|---|---|---|---|---|---|
| Baris pertama judul, y | 90,27 (README 90) | — | 89,69 | -0,58 | baik |
| Font judul | 56,75 / lh 46,53 (README 56,80/46,58) | — | 56,80 / 46,58 | +0,05 | baik |
| Foto y | 180,55 (README menulis 181 dengan lebar 375) | 188,37 (48,3vw) | 180,56 | +0,01 | membaik |
| Foto ukuran | 390×393,45 | — | 390×393,11 | -0,34 | baik |
| Nav y | 775 (30 px dari bawah) | — | 777 (28 px dari bawah) | +2 | dipertahankan |
| Nav 6 tautan muat di 360/390 | ya | — | ya, 21,6–368,4 di 390 (20,4–339,6 di 360) | — | membaik |
| Tinggi galeri | 164 | — | 163,98 | -0,02 | baik |
| Sel klien | 114 | 113,63 | 114,34 | +0,34 | membaik |
| Daftar capabilities | 350, 1 kolom | — | 351, 1 kolom | +1 | baik |
| Blockquote | 252 | 319,8 | 319,8 | +67,8 | sisa (teks/min-height) |
| Section kutipan | 464 | 377,48 | 387,48 | -76,52 | sisa |
| Scene biru | 312 | 312 | 312 | 0 | tetap |
| Judul biru 1/2, top | 23% / 34% | 11% / 24% | 23% / 34% | 0 | membaik |
| Kartu profil | 350×429,81 | — | 351×431,05 | +1×+1,24 | baik |
| Gap kartu profil | 20 | 15,6 (4vw) | 20 | 0 | membaik |
| Padding section profil | referensi 0 internal, sisi 20 | 93,6 / 19,5 / 39 | 50 / 19,5 / 60 | — | trade-off |
| Tinggi section profil | 8976,25 | 9065,41 | 9130,94 | +154,69 | sisa (trade-off) |
| Tinggi footer | 844 | 534,22 | 844 | 0 | membaik |
| Font CTA | 40 | 31,59 | 40 | 0 | membaik |
| Kotak CTA | 350×122 | — | 351×122 | +1×0 | baik |
| Lokasi: layout/font/gap | grid 2 kolom 150/150, gap 50, font 16, item pertama span | flex, 13,26 px, gap 15,6 | cocok layout, 16 px, gap 50 | — | membaik |
| Tinggi lokasi | 204 | — | 147,88 | -56,12 | sisa (baris alamat) |
| Tinggi footer bar | 136,25 | 36 | 80,88 | -55,37 | sisa (baris legal/sosial) |
| Border-top footer bar | `1px solid rgb(130, 215, 255)` | — | cocok | — | membaik |

Catatan mobile:

- README menulis foto 375 px lebar; pengukuran referensi 390 menunjukkan foto full-bleed 390 px
  dengan y 180,55. Target yang dipakai adalah hasil ukur referensi (full-bleed), sesuai aturan
  Task 4. Selisih 0,01 px terhadap referensi.
- Nav dipertahankan 28 px dari bawah (referensi 30 px) agar aman terhadap safe-area; ini nilai
  non-hero yang sengaja tidak diubah.
- Trade-off profil mobile: gap 4vw→20 px membuat gap sama dengan referensi, tetapi padding
  50/60 px menaikkan tinggi section dari 9065,41 ke 9130,94 (referensi 8976,25). Referensi tidak
  punya padding internal; lokal mempertahankan padding agar ada napas dari section sebelumnya.
- Baris alamat/email pada lokasi referensi tidak ada di teks contoh, jadi tinggi lokasi dan
  footer bar lebih pendek. Layout kolom, gap, font, dan border sudah mengikuti referensi.

## Tabel 4 — 1440×900 (ringkas)

| Metrik | Referensi | Lokal sesudah | Delta |
|---|---|---|---|
| Baris pertama judul, y | 332,33 | 333,33 | +1,00 |
| Foto y / tinggi | 270 / 1451,52 | 270 / 1451,52 | 0 |
| Nav box | 443,09×45 @ 20 | 443,08×45 @ 20 | ±0,01 |
| Sel klien | 265,61 | 260,61 | -5,00 |
| Tinggi footer | 765,66 | 680,08 | -85,58 |

Pada 1440 sel klien lokal lebih kecil 5 px karena grid mengikuti padding 3,7vw dan lebar konten;
di 1521 sel kembali sama (275,27 vs 275,23). Footer 1440 lebih pendek karena alasan yang sama
dengan footer 1521 (CTA 2 baris dan struktur heading).

## Tabel 5 — Diukur, di luar cakupan (tanpa target baru)

Angka lokal di bawah hanya untuk memastikan tidak ada regresi/overflow; tidak dibandingkan
dengan target referensi karena Task 3–9 tidak mengubah bagian ini.

| Bagian | 1521×720 | 390×844 | Catatan |
|---|---|---|---|
| Awards | y 11539,55; h 602,72; grid 1408,47×275,27; sel 275,27; gap 8,046 | y 14460,61; h 449,52; grid 351×232,67; 3 kolom 114,34; gap 3,998 | Grid memakai `.logos` yang sama dengan klien; sudah dicek agar tidak gepeng. |
| Values | y 12355,20; h 511,77; lists 1211,28×207,23; 2 kolom 575,22/575,23 | y 15003,72; h 361,95; lists 351×204,39; 2 kolom 169,66 | Tidak diubah. |
| Careers | y 11281,67; h 29,73; font 25,857 | y 14343,84; h 19,27; font 16,77 | Tidak diubah. |

Capabilities sudah diperbaiki pada Task 6 dan masuk Tabel 2; awards/values/careers sengaja
dibiarkan karena di luar urutan kerja yang disetujui.

## Perubahan kode per file

### `app/styles.css`

- Hero: tinggi `.hero` `calc(135.84vw + 36.57vh)`, `.plate` top `30vh`, judul top
  `23.148vw` / `14.55vw`; `.cut` memakai geometri `.plate`; mobile `.plate` full-bleed
  top `46.3vw`, judul `max(80px, 23vw)` / `14.565vw`. Alasan: baris pertama 352,08 dan foto
  216/1533,16 pada 1521; mobile 180,56 sesuai referensi.
- Nav mobile: enam tautan muat di 360/390 tanpa overlap; nav tetap 28 px dari bawah.
- Galeri: satu animasi CSS `slide`; nilai frame/gap mobile disesuaikan. Alasan: menghapus gerak
  ganda (scroll + animasi) dan mempertahankan satu jam animasi.
- Klien: padding `.block` 3,7vw, `.logos` gap 0,529vw (1,025vw mobile), sel persegi. Alasan:
  sel 275,27 vs 275,23 dan gap 8,046 vs 8,048.
- Capabilities: `.lists` lebar 72,086vw, track otomatis dengan `justify-content: space-between`,
  ritme judul/daftar mengikuti referensi; mobile 1 kolom. Alasan: lebar 1096,42 vs 1096,48 dan
  tinggi grup 249,00 vs 248,95.
- Kutipan: `.quotes` 73,41vw dengan padding sisi 2,646vw; blockquote 3,968vw / line-height 1,2 /
  min-height 23,81vw; tombol 54×56 tanpa latar, gap 0. Alasan: lebar section/blockquote dan
  tinggi blockquote sama dengan referensi; tombol fokusable.
- Scene biru: judul `top: 23%` dan `34%`, line-height 1,0; override mobile lama dihapus;
  mask `back.png`/`front.png` dan layer tetap. Alasan: posisi judul mengikuti referensi.
- Profil: grid 4 kolom desktop / 1 kolom mobile, gap dan padding disesuaikan, `figcaption`
  mobile 12 px dengan padding 3,2 px, radius figure 7vw. Alasan: kartu 344,78×423,41 vs
  345,05×423,73; mobile 351×431,05 vs 350×429,81.
- Footer: CTA 4,63vw, lokasi 1,124vw / line-height 1,53, gap 4,63vw, margin bawah 90,5 px,
  footer bar padding 30,18 px dan border `#82d7ff`; mobile footer `min-height: 100svh`,
  CTA 40 px, lokasi grid 2 kolom dengan item pertama span, gap 50 px, font 16 px, footer bar
  padding-top 60 px. Alasan: font/gap/border/tinggi mobile mengikuti referensi.

### `app/interactions.tsx`

- Galeri: tombol pause/play mengubah `animationPlayState` pada `.film`; tidak ada lagi
  `useScroll`/`useTransform` pada wrapper. Alasan: satu sumber gerak.
- Profil: `style={{ order: j * 4 + i }}` dan `display: contents` di mobile untuk urutan
  baris-demi-baris; transform kolom bergantian `5.8%`/`-6%`, dimatikan untuk mobile dan
  reduced motion. Alasan: urutan visual mobile dan offset kolom desktop.
- Footer: `drag={!reduce}` pada glyph dekoratif, glyph `aria-hidden`, cycling kata berhenti
  saat reduced motion. Alasan: drag pointer-only dan aksesibilitas keyboard.

### File yang tidak diubah

- `app/scene.tsx`, `app/kinetics.ts`, `app/about/page.tsx`, `README.md`, `SOURCES.txt`,
  `package.json`, `package-lock.json`, `next.config.ts`. Struktur tiga layer hero/scene dan
  rasio parallax diverifikasi, bukan diubah. Semua teks contoh, kutipan, daftar klien,
  nama/foto orang, dan klaim awards tetap.

### Tes dan alat ukur

- `tests/about.spec.ts`: 11 tes. Tambahan Task 3–9 mencakup koordinat hero README, hero
  mobile, galeri pause/play, testimoni stabil, capabilities/grid, layer scene biru,
  kolom profil + geometri kartu, footer desktop, profil/footer mobile, reduced motion.
- `tests/measure.mjs`: harness ukur 3 viewport dan 6 state scroll; output JSON + screenshot.
- `tests/probe14.mjs`, `tests/probe15.mjs`, `tests/probe16.mjs`, `tests/section-shot.mjs`,
  `tests/audit.mjs`: probe tim/footer, screenshot section, dan audit akhir.
- `tests/production.mjs`: regex `<figure>` diperbaiki menjadi `<figure[\s>]` karena Task 9
  menambahkan `style="order:..."` pada figure. Ini memperbaiki tes yang terlalu literal,
  bukan melonggarkan nilai.

## Perintah yang dijalankan dan hasil aktual

| Perintah | Hasil | Bukti |
|---|---|---|
| `npm run check` | exit 0, "Types generated successfully" | `measurements/final/check.log` |
| `npm test` | 3 tes lulus, 0 gagal, 0 skip | `measurements/final/unit.log` |
| `npm run build` | exit 0; rute `/`, `/_not-found`, `/about` statis | `measurements/final/build.log` |
| `node tests/production.mjs` | gagal dulu: `undefined !== 20`; setelah regex diperbaiki: `index OK`, `about OK` (37 aset, 20 orang, 4 baris judul, mask foreground) | `measurements/final/production.log` |
| `npm run test:ui` | 11/11 lulus (4 layout + 7 perilaku); total 14,1 m, waktu tes ±33 detik, sisanya startup/teardown webServer | `measurements/final/ui.log`, `measurements/final/last-run.json` |
| `node tests/measure.mjs --target local ... --out test-results/measure/after` | 3 viewport; `realOverflow` = lebar viewport, `errors=0` | `test-results/measure/after/run.log` + JSON/PNG |
| `node tests/audit.mjs` | overflow 0 di 360/390/1440/1521; scroll 0→1790→0 kembali tepat; fokus 3 px; reduced motion drag=false, Lenis off, film none | `measurements/audit/audit.json`, `run.log` |
| `node tests/probe15.mjs` / `probe16.mjs` | geometri profil/footer desktop/mobile | `measurements/probe15`, `measurements/probe16` |
| script out-of-scope | awards/values/careers 1521/390 | `measurements/out-of-scope/boxes.json` |

Catatan kegagalan yang jujur:

- `node tests/production.mjs` benar-benar gagal setelah Task 9 karena regex `<figure>` tidak
  cocok dengan `<figure style="order:0">`. Diperbaiki, lalu dijalankan ulang sampai OK.
- Percobaan `npx playwright test --grep "profile columns|footer uses|mobile profiles"` gagal
  karena PowerShell memecah tanda `|` (bukan kegagalan tes). Pemeriksaan dilanjutkan dengan
  `npm run test:ui` penuh, 11/11.
- `npm run test:ui` menghapus folder `test-results` milik Playwright; karena itu log akhir
  check/build/unit disimpan ulang di `measurements/final/`, dan capture ukur diulang ke
  `test-results/measure/after/` setelah tes selesai.

## Audit akhir manual

- Scroll 0→1790→0 di 1521, 1440, 390, 360: posisi tengah tepat 1790 dan kembali 0; tidak ada
  lompatan/error.
- Nav mobile 360/390: enam tautan terlihat, berada di dalam viewport, tidak overflow.
- Galeri: tombol pause/play bekerja; reduced motion `animation-name: none`.
- Testimoni: panah next/prev mengganti teks `prototype` → `catalogue` → `prototype`; tinggi
  blockquote stabil (tes `testimonial layout stays stable`).
- Footer drag: kode `drag={!reduce}`; runtime normal `drag=true`, reduced motion `drag=false`.
  Glyph `aria-hidden` dan bukan target keyboard.
- Tab: delapan kontrol pertama (brand, 6 tautan nav, tombol ekspresi) mendapat outline
  `3px solid rgb(129, 76, 229)` dan berada di viewport. Tombol galeri/testimoni juga kontrol
  nyata dan diuji lewat Enter.
- `prefers-reduced-motion`: Lenis tidak aktif, film diam, glyph tidak bisa didrag, tidak ada
  error konsol.
- Lebar 360/390/1440/1521: tidak ada overflow horizontal; screenshot ada di
  `measurements/sections`, `measurements/sections-after`, dan
  `test-results/measure/after/shot-*.png`.

Tidak ada temuan overflow/error yang mengharuskan kembali ke task sebelumnya. Sisa yang ada
adalah perbedaan ritme/teks/font yang dicatat di bawah.

## Perbedaan yang tersisa

1. **Font.** Inter menggantikan Neue Montreal. Judul lokal memakai weight 485 dan
   letter-spacing sekitar -0,062em (referensi 500, letter-spacing normal), sehingga lebar baris
   dan track otomatis capabilities berbeda. Contoh: x kolom capabilities ketiga 953,81 vs
   855,45; ujung kanan daftar tetap sama.
2. **Aset dan media.** Referensi memakai aset ImageKit/video dan mask produksi; lokal memakai
   37 aset lokal (`public/study/*.webp|png`) dengan mask siluet. Tiga slot video referensi
   direpresentasikan sebagai poster/gambar. Tidak ada bundle produksi yang disalin.
3. **Megamenu dan transisi halaman.** Nav lokal hanya tautan bagian + indikator; megamenu hover
   dan transisi antarhalaman referensi tidak dibuat (di luar cakupan).
4. **Teks contoh.** Kutipan, daftar klien, nama/orang, dan klaim awards adalah contoh. Tinggi
   statement klien/capabilities, isi lokasi (baris alamat/email), dan baris legal/sosial footer
   berbeda karena panjang teks, bukan karena layout.
5. **Motion/timing.** Durasi galeri lokal 63 detik, cycling kata footer 3 detik, dan glyph
   memakai keyframe pantulan tanpa simulasi fisika. Ballpit canvas referensi tidak direplikasi;
   reveal opacity per kartu profil referensi juga tidak direplikasi (lokal menampilkan semua
   kartu).
6. **Nilai non-hero yang dipertahankan / trade-off.**
   - Nav mobile 28 px dari bawah (referensi 30 px), sengaja demi safe-area.
   - Hero 1521: 352,08 vs referensi terukur 351,08 (1 px); README 355,55 adalah basis 1536.
   - Section kutipan 463,77 vs 539,14: toolbar in-flow, bukan di dasar blok.
   - Profil desktop 2583,16 vs 2337,20: padding 14vw/10vw vs margin 201,19 + reveal.
   - Profil mobile 9130,94 vs 8976,25: padding 50/60 vs 0 internal; gap 20 sudah sama.
     Trade-off Task 9: sebelum 9065,41 lebih dekat ke tinggi referensi, tetapi gap 15,6 px
     tidak sesuai; gap 20 px dipilih dan tinggi section naik.
   - Footer desktop 717,13 vs 770,13: CTA 2 baris/1358 px vs 3 baris/744 px; lokasi 52,28 vs
     83,83 (baris teks); footer bar 82,19 vs 91,83.
   - Footer mobile: lokasi 147,88 vs 204 dan bar 80,88 vs 136,25 karena teks contoh tidak
     memuat baris alamat/email dan dua baris legal/sosial.
   - 1440: sel klien 260,61 vs 265,61 (5 px).
   - Pill profil desktop radius 60 px vs 1521 px (secara visual sama karena tinggi 40,66 px).
7. **Keterbatasan pengukuran.** `maxRight` referensi tidak valid; `scrollWidthReal` dipakai.
   Capture footer referensi menghasilkan 720 px pada scroll 0 dan 770,13 px setelah settle;
   target memakai 770,13. CTA yang belum terlihat dapat wrap berbeda (capture scroll 0 lokal
   82 px, setelah terlihat 122 px), jadi angka CTA memakai probe setelah scroll.
8. **REA dan produksi.** Tidak ada pemanggilan REA dalam sesi ini dan tidak ada klaim REA.
   Tidak ada deploy, tracker, pengiriman formulir, atau penyalinan bundle produksi. Kontak
   memakai `example.com`; semua media disajikan lokal. Folder bukan repo git, jadi tidak ada
   commit.

## Artefak

- `test-results/measure/after/`: JSON + PNG ukur akhir 1521/1440/390.
- `measurements/reference/`: JSON + PNG referensi (capture 09:35Z).
- `measurements/probe15/`, `measurements/probe16/`: sebelum/sesudah profil & footer.
- `measurements/sections/`, `measurements/sections-after/`: screenshot section.
- `measurements/audit/`: audit scroll, fokus, overflow, reduced motion.
- `measurements/out-of-scope/boxes.json`: awards/values/careers.
- `measurements/final/`: log check, unit, build, production, UI, last-run.
- `measurements/after/`: salinan ukur akhir (cadangan).
