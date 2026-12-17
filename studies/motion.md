# Catatan motion Humaan

17 Desember 2026 · [humaan.com](https://www.humaan.com/) · Chrome headless, tanpa reduced motion. Referensi desktop 1280 × 720 dan 1440 × 900, ponsel 390 × 844.

## Bukti REA

ID ini menandai hasil observasi pada sesi pengerjaan. Tangkapan sesaat menunjukkan posisi dan gaya saat itu. Durasi dan kurva tidak dapat ditentukan dari satu tangkapan. Tidak ada salinan bundle produksi di proyek.

| Bagian | Observasi langsung dengan keyakinan tinggi | ID Evidence |
| --- | --- | --- |
| [Home](https://www.humaan.com/) | Kata memiliki transformasi vertikal, huruf memakai opacity. Kartu masuk dari 50 px di bawah dan item feed dari 50 px di kiri. Footer mulai pada −250 px. Expertise berupa tombol dengan empat kelompok berisi 20 tautan. | ev_45ebb0be669c6a3e83cff5c5168b486f6faef86894416f3fc26714b9b929a617 |
| [About](https://www.humaan.com/about) | Kata pada judul berada di 80% dan 0%. Kolom masuk dari kiri. Foto dan potongan latar depan menutupi teks pada bidang berbeda. | ev_8a867cab3120c7d2492155c3690a28f8cb2e9115346c21294267de4726d78c0f · ev_d537e34c10945f1ae4d034682d22ae3ccf0ea5092916b8d2f262ef414866f1cd |
| [Work](https://www.humaan.com/work) | Filter dan kartu memakai gerak vertikal. Posisi awal thumbnail −60%. | ev_0cc0ed5f66b6ad3b704f6b59b14a1867da736620bce265748a6eaab18858e3f7 |
| [Expertise](https://www.humaan.com/expertise/websites) | Sampel halaman Websites memakai label, judul, gambar yang masuk dari bawah, kartu dari kiri dan blok berselang-seling. | ev_83c03e016165793e57e6a67ab75e3dfaf55a19d5acb3f4634ed4f4945d48d9e4 · ev_6b594c0ec7541d90ea8eacc2c85fd6ee71a1b21ae687bc5ebadabfab365fe5b3 |
| [Thinking](https://www.humaan.com/thinking) | Perspektif 1500 px, translateZ 50 px, skala 0,966667, origin Z −50 px, gambar 480∶615. Judul desktop terpotong di atas. | ev_7cdc798394a40a78c24677689594f06a413d51629d17f1eb0d65990f31640146 · ev_4ad63e168608ef27e4e9d010377f4324ed6c0eb5fe0932229ad89233c3176246 |
| [Contact](https://www.humaan.com/contact) | Judul putih, tombol brief, ilustrasi di kanan dan footer kontak dengan perubahan opacity. | ev_e06e52473e5c76dcc6bb946e0b79b9a5528256bfc5a7af947ad3f623e987139f · ev_a8e029bd45c0db70449b4f5518ee70b3e6c401a3baca937257c91f952a828c8b |

## Pengukuran browser pelengkap

Setelah koneksi MCP terputus, pengamatan REA dilanjutkan lewat CLI. Pengukuran berikut memakai Playwright terpisah dan tidak memiliki ID REA.

- Animasi judul saat berpindah ke Work berlangsung 600 ms, jeda per huruf 5 ms. Nilai awal kurva linear bertahap sesuai ease-out circular. Implementasi memakai pendekatan kurva dengan beberapa titik sampel.
- Menu terbuka melalui klik. Ukuran akhir 798 × 410 px pada desktop dan sekitar 357 × 671 px di ponsel. Transisi dimensi 400 ms dengan cubic-bezier(.86,0,.07,1). Konten memakai opacity 200 ms.
- Showreel desktop pada 1280 × 720 berawal di y 661 px dan memenuhi layar selama satu tinggi viewport. Ponsel memakai kotak 350 × 350 px.
- Gambar Work bergerak hingga −40% saat bagian bawah kartu melewati layar. Saat 25% footer muncul, skala halaman menjadi 0,97727 dan translasi footer −187,5 px. Skala berhenti pada 0,95. Interpolasi antarsampel diturunkan dari posisi ini.
- Thumbnail Thinking pada 1280 × 720 mulai di x 195, y 283 px. Pada lebar 390 px mulai di x 20, y 275 px. Sudut kartu berubah mengikuti kursor.

## Batas implementasi

Keenam bagian memiliki implementasi lokal. Kesamaan gerak setiap frame belum terkonfirmasi. Inter menggantikan jenis huruf referensi. Timing ticker, pantulan objek, gerak ilustrasi, pembukaan brief, pergantian rute, dan tampilan artikel merupakan pendekatan lokal. Media baru memakai grafis sementara atau gambar proyek yang sudah ada. Artikel memakai teks contoh, dan brief menyiapkan draf dengan alamat example.com. Ringkasan Expertise menyatukan layanan di satu rute sesuai pilihan pemilik proyek.
