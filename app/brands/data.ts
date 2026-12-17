export type Highlight = {
  title: string;
  description: string;
};

export type GalleryImage = {
  src: string;
  caption: string;
};

export type Entity = {
  slug: string;
  name: string;
  sector: string;
  tagline: string;
  description: string;
  story: string[];
  founded: string;
  address: string;
  city: string;
  phone: string;
  phoneHref: string;
  whatsapp?: string;
  whatsappHref?: string;
  email: string;
  instagram: string;
  hours: string;
  catalogLabel: string;
  catalog: string[];
  heroImage: string;
  gallery: GalleryImage[];
  highlights: Highlight[];
  accent: string;
  theme: "hospitality" | "asian" | "rempah" | "western" | "retail";
  keywords?: string[];
  dataNote: string;
};

// Satu sumber data untuk kartu beranda, daftar entitas, halaman detail, dan footer.
// Data kontak berasal dari akun Instagram resmi, Google Maps, dan situs publik
// lainnya. Field yang masih "TODO" benar-benar belum tersedia di sumber publik.
// Foto adalah ilustrasi berlisensi Pexels, bukan foto outlet yang sebenarnya.
export const entities: Entity[] = [
  {
    slug: "nava-hotel",
    name: "Nava Hotel",
    sector: "Hospitality",
    tagline: "Menginap nyaman di tengah kota Purwokerto.",
    description:
      "Nava Hotel Purwokerto menyajikan pengalaman menginap yang bersih dan tenang di pusat kota. Kamar Deluxe seluas 30 m², resepsionis 24 jam, dan akses mudah ke berbagai kebutuhan sehari-hari.",
    story: [
      "Nava Hotel Purwokerto berdiri sebagai bagian dari Oemah Daun Groups di bidang hospitality. Hotel ini menempati bangunan di Jalan Kyai H. Wahid Hasim No.77, Windusara, dan memiliki 19 kamar.",
      "Tamu dapat memesan kamar melalui telepon maupun WhatsApp. Lokasinya berada di Purwokerto Selatan, dekat dengan pusat aktivitas kota.",
    ],
    founded: "2026",
    address:
      "Jl. Kyai H. Wahid Hasim No.77, Windusara, Karangklesem, Purwokerto Selatan, Kabupaten Banyumas, Jawa Tengah 53144",
    city: "Purwokerto Selatan, Banyumas",
    phone: "0821-1003-008",
    phoneHref: "tel:+628211003008",
    whatsapp: "0823-7496-9482",
    whatsappHref: "tel:+6282374969482",
    email: "navahotelpwt@gmail.com",
    instagram: "TODO",
    hours: "Resepsionis 24 jam",
    catalogLabel: "Fasilitas & layanan",
    catalog: [
      "Kamar Deluxe (30 m²)",
      "Kamar twin dengan pemandangan",
      "Resepsionis 24 jam",
      "Layanan reservasi via telepon & WhatsApp",
      "Area parkir",
    ],
    heroImage: "/brands/nava-hotel/hero.jpg",
    gallery: [
      { src: "/brands/nava-hotel/gallery-1.jpg", caption: "Foto ilustrasi kamar tamu" },
      { src: "/brands/nava-hotel/gallery-2.jpg", caption: "Foto ilustrasi fasilitas kamar" },
      { src: "/brands/nava-hotel/hero.jpg", caption: "Foto ilustrasi area menginap" },
    ],
    highlights: [
      {
        title: "Kamar Deluxe 30 m²",
        description:
          "Kamar yang rapi dan nyaman untuk perjalanan bisnis maupun liburan keluarga.",
      },
      {
        title: "Lokasi pusat kota",
        description:
          "Berada di Jalan Kyai H. Wahid Hasim, Purwokerto Selatan, dengan akses mudah ke kebutuhan sehari-hari.",
      },
      {
        title: "Reservasi mudah",
        description:
          "Pemesanan kamar dan bantuan dapat dihubungi lewat telepon atau WhatsApp.",
      },
    ],
    accent: "#6f8f6a",
    theme: "hospitality",
    dataNote:
      "Alamat, kontak, dan jumlah kamar berasal dari situs hotel serta listing publik. Tahun berdiri perlu dikonfirmasi.",
  },
  {
    slug: "ayam-goreng-oemah-wangi",
    name: "Ayam Goreng Oemah Wangi",
    sector: "Food & Beverage",
    tagline: "Rasané oemah — gurih, wangi, dan bikin nagih.",
    description:
      "Ayam Goreng Oemah Wangi menyajikan ayam dan bebek gephok dengan bumbu yang meresap, renyah di luar, dan tetap juicy di dalam.",
    story: [
      "Berawal dari dapur keluarga di Karang Klesem, Ayam Goreng Oemah Wangi tumbuh menjadi pilihan makan yang dekat dengan keseharian masyarakat Purwokerto.",
      "Selain outlet di Karang Klesem, tersedia pula outlet di Jalan DI Panjaitan, Kongsen, Purwokerto Kulon. Keduanya melayani pesanan harian dengan menu khas berupa ayam dan bebek gephok.",
    ],
    founded: "TODO",
    address:
      "Karang Klesem, Purwokerto Selatan, Kabupaten Banyumas, Jawa Tengah (outlet kedua: Jl. DI Panjaitan, Kongsen, Purwokerto Kulon)",
    city: "Purwokerto, Banyumas",
    phone: "0823-3696-6666",
    phoneHref: "tel:+6282336966666",
    email: "TODO",
    instagram: "https://www.instagram.com/ayamgoreng_oemahwangi/",
    hours: "Outlet Karang Klesem: 11.00–21.00 · Outlet Kongsen: 17.30–23.00",
    catalogLabel: "Daftar menu",
    catalog: [
      "Ayam goreng gephok",
      "Bebek gephok",
      "Ayam goreng manis",
      "Sambal terasi",
      "Sambal bawang",
      "Sop Oemah Wangi",
      "Sayur asem",
      "Tumis kangkung",
    ],
    heroImage: "/brands/ayam-goreng-oemah-wangi/hero.jpg",
    gallery: [
      { src: "/brands/ayam-goreng-oemah-wangi/gallery-1.jpg", caption: "Foto ilustrasi proses memasak" },
      { src: "/brands/ayam-goreng-oemah-wangi/gallery-2.jpg", caption: "Foto ilustrasi menu" },
      { src: "/brands/ayam-goreng-oemah-wangi/gallery-3.jpg", caption: "Foto ilustrasi hidangan goreng" },
      { src: "/brands/ayam-goreng-oemah-wangi/hero.jpg", caption: "Foto ilustrasi masakan Asia" },
    ],
    highlights: [
      {
        title: "Ayam & bebek gephok",
        description:
          "Menu andalan dengan bumbu meresap dan tekstur gephok yang khas.",
      },
      {
        title: "Sambal pilihan",
        description: "Tersedia sambal terasi dan sambal bawang untuk menemani makan.",
      },
      {
        title: "Dua outlet",
        description:
          "Karang Klesem (11.00–21.00) dan Kongsen, Purwokerto Kulon (17.30–23.00).",
      },
    ],
    accent: "#b97743",
    theme: "asian",
    keywords: ["Gephok", "Wangi", "Gurih", "Sambal", "Rumahan"],
    dataNote:
      "Menu, jam buka, dan nomor reservasi berasal dari akun Instagram resmi. Alamat detail dan tahun berdiri perlu dikonfirmasi.",
  },
  {
    slug: "oemah-daun-cafe-resto",
    name: "Oemah Daun Cafe & Resto",
    sector: "Food & Beverage",
    tagline: "Makan dan ngobrol di bawah rindangnya daun.",
    description:
      "Oemah Daun Cafe & Resto adalah tempat makan luas dengan banyak pepohonan, menyajikan aneka masakan tradisional dan western dalam suasana yang tenang.",
    story: [
      "Sebagai entitas yang menginspirasi nama grup, Oemah Daun Cafe & Resto berangkat dari keinginan sederhana: membuat tempat makan yang terasa seperti rumah.",
      "Lokasinya di Jalan KH. Wahid Hasyim No.101–103, Karangklesem, dengan area yang luas dan teduh. Tempat ini juga menyediakan ruang meeting private untuk pertemuan keluarga maupun rombongan.",
    ],
    founded: "TODO",
    address:
      "Jl. KH. Wahid Hasyim No.101–103, Windusara, Karangklesem, Purwokerto Selatan, Kabupaten Banyumas, Jawa Tengah 53144",
    city: "Purwokerto Selatan, Banyumas",
    phone: "0812-2940-4658",
    phoneHref: "tel:+6281229404658",
    email: "TODO",
    instagram: "https://www.instagram.com/oemahdaungroup/",
    hours: "Setiap hari, 10.00–21.00",
    catalogLabel: "Daftar menu",
    catalog: [
      "Masakan tradisional Indonesia",
      "Menu western",
      "Olahan udang dan cumi",
      "Aneka lauk bumbu rempah",
      "Kopi dan minuman",
      "Paket makan keluarga",
    ],
    heroImage: "/brands/oemah-daun-cafe-resto/hero.jpg",
    gallery: [
      { src: "/brands/oemah-daun-cafe-resto/gallery-1.jpg", caption: "Foto ilustrasi area makan" },
      { src: "/brands/oemah-daun-cafe-resto/gallery-2.jpg", caption: "Foto ilustrasi suasana cafe" },
      { src: "/brands/oemah-daun-cafe-resto/gallery-3.jpg", caption: "Foto ilustrasi menu minuman" },
      { src: "/brands/oemah-daun-cafe-resto/hero.jpg", caption: "Foto ilustrasi rempah" },
    ],
    highlights: [
      {
        title: "Area luas dan teduh",
        description:
          "Ruang makan dengan banyak pepohonan, nyaman untuk keluarga dan rombongan.",
      },
      {
        title: "Ruang meeting private",
        description: "Tersedia ruang terpisah untuk pertemuan dan acara kecil.",
      },
      {
        title: "100% halal",
        description: "Menu disiapkan dengan bahan halal dan pilihan bumbu rempah.",
      },
    ],
    accent: "#4f7a55",
    theme: "rempah",
    keywords: ["Rempah", "Daun", "Hangat", "Kayu", "Rumah"],
    dataNote:
      "Alamat, kontak, jam buka, dan kategori menu berasal dari akun Instagram resmi dan situs pemerintah daerah. Detail menu perlu dikonfirmasi.",
  },
  {
    slug: "table-nine",
    name: "Table Nine Resto",
    sector: "Food & Beverage · Event",
    tagline: "Makan bersama, dalam skala besar.",
    description:
      "Table Nine Kitchen Resto adalah restoran luas di Purwokerto yang menyajikan masakan Asian, Chinese, Jawa, dan Indonesia kontemporer, sekaligus menjadi tempat pilihan untuk acara besar.",
    story: [
      "Berlokasi di Jalan Profesor DR. HR Bunyamin, Purwokerto Utara, Table Nine dikenal dengan ruang makan yang lapang, area terbuka, dan pemandangan sawah.",
      "Dengan kapasitas hingga sekitar 600 tamu, restoran ini sering dipakai untuk pernikahan, reuni keluarga, dan pertemuan korporat. Fasilitasnya mencakup ruang meeting ber-AC, sound system, WiFi, musala, dan parkir luas.",
    ],
    founded: "TODO",
    address:
      "Jl. Profesor DR. HR Bunyamin, Pabuwaran, Pabuaran, Banyumas, Kabupaten Banyumas, Jawa Tengah 53124",
    city: "Purwokerto Utara, Banyumas",
    phone: "0281-627799",
    phoneHref: "tel:+62281627799",
    whatsapp: "0882-1561-1162",
    whatsappHref: "tel:+6288215611162",
    email: "TODO",
    instagram: "https://www.instagram.com/tableninekitchen_resto/",
    hours: "Setiap hari, 10.00–21.00",
    catalogLabel: "Daftar menu",
    catalog: [
      "Masakan Barat",
      "Chinese food",
      "Masakan Jawa",
      "Indonesia kontemporer",
      "Set menu dan paket keluarga",
      "Menu vegetarian",
    ],
    heroImage: "/brands/table-nine/hero.jpg",
    gallery: [
      { src: "/brands/table-nine/gallery-1.jpg", caption: "Foto ilustrasi ruang acara" },
      { src: "/brands/table-nine/gallery-2.jpg", caption: "Foto ilustrasi area makan" },
      { src: "/brands/table-nine/gallery-3.jpg", caption: "Foto ilustrasi aula perjamuan" },
      { src: "/brands/table-nine/hero.jpg", caption: "Foto ilustrasi hidangan western" },
    ],
    highlights: [
      {
        title: "Kapasitas hingga 600 tamu",
        description:
          "Ruang lapang dengan berbagai pilihan tempat duduk, termasuk area outdoor dan pemandangan sawah.",
      },
      {
        title: "Menu untuk semua selera",
        description:
          "Masakan Barat, Chinese, Jawa, dan Indonesia kontemporer dengan porsi besar.",
      },
      {
        title: "Wedding & meeting",
        description:
          "Ruang meeting ber-AC, sound system, WiFi, musala, dan area parkir luas.",
      },
    ],
    accent: "#8a6f4e",
    theme: "western",
    dataNote:
      "Kontak dan jam buka mengikuti akun Instagram resmi. Beberapa sumber mencantumkan jam 09.00–22.00, mohon dikonfirmasi.",
  },
  {
    slug: "multy-celuler",
    name: "Multy Celuler",
    sector: "Ritel & Telekomunikasi",
    tagline: "HP original, harga bersahabat, bergaransi resmi.",
    description:
      "Multy Celuler adalah toko handphone di Purwokerto yang menjual perangkat original, aksesoris, layanan jual-beli, kredit HP, dan top up dana.",
    story: [
      "Multy Celuler melayani pelanggan yang mencari handphone dengan produk original, harga terjangkau, dan garansi resmi.",
      "Toko berlokasi di Jalan DI Panjaitan No.217, Komplek RM. Pringgading. Selain penjualan perangkat baru dan second, tersedia aksesoris, kredit melalui Akulaku dan Shopee, serta layanan top up dana.",
    ],
    founded: "TODO",
    address:
      "Jl. DI Panjaitan No.217 (Komplek RM. Pringgading), Karangreja, Purwokerto Kulon, Purwokerto Selatan, Kabupaten Banyumas, Jawa Tengah 53141",
    city: "Purwokerto Kulon, Banyumas",
    phone: "0281-624000",
    phoneHref: "tel:+62281624000",
    email: "TODO",
    instagram: "https://www.instagram.com/multycellpwt/",
    hours: "Setiap hari, 09.30–20.00",
    catalogLabel: "Katalog & layanan",
    catalog: [
      "Handphone baru original",
      "Handphone second",
      "Aksesoris handphone",
      "Kredit HP (Akulaku & Shopee)",
      "Top up dana",
      "Garansi resmi",
    ],
    heroImage: "/brands/multy-celuler/hero.jpg",
    gallery: [
      { src: "/brands/multy-celuler/gallery-1.jpg", caption: "Foto ilustrasi aksesoris" },
      { src: "/brands/multy-celuler/gallery-2.jpg", caption: "Foto ilustrasi etalase toko" },
      { src: "/brands/multy-celuler/hero.jpg", caption: "Foto ilustrasi perangkat" },
    ],
    highlights: [
      {
        title: "HP baru & second",
        description:
          "Perangkat original dengan garansi resmi dan pilihan harga untuk berbagai kebutuhan.",
      },
      {
        title: "Aksesoris lengkap",
        description: "Casing, pelindung layar, charger, dan kebutuhan pendamping perangkat.",
      },
      {
        title: "Kredit & top up",
        description:
          "Kredit HP melalui Akulaku dan Shopee, plus layanan top up dana setiap hari.",
      },
    ],
    accent: "#567a91",
    theme: "retail",
    dataNote:
      "Alamat, telepon, jam buka, dan layanan berasal dari akun Instagram resmi dan direktori publik. Ejaan 'Celuler' mengikuti brand yang diberikan.",
  },
];

export function getEntity(slug: string) {
  return entities.find((entity) => entity.slug === slug);
}
