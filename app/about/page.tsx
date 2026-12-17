import Link from "next/link";
import { entities } from "../brands/data";
import "./about.css";

export const metadata = { title: "Tentang Kami" };

const values = [
  {
    title: "Dekat dengan orang",
    description:
      "Kami membangun usaha yang melayani kebutuhan sehari-hari, bukan sekadar konsep di atas kertas.",
  },
  {
    title: "Konsisten dalam kualitas",
    description:
      "Rasa, pelayanan, dan pengalaman yang sama baiknya setiap kali orang datang kembali.",
  },
  {
    title: "Tumbuh bersama daerah",
    description:
      "Berakar di Banyumas dan mengajak orang sekitar ikut tumbuh lewat lapangan kerja dan kemitraan.",
  },
  {
    title: "Terus belajar",
    description:
      "Mendengar masukan pelanggan dan memperbaiki detail kecil yang membuat perbedaan besar.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div>
          <span className="eyebrow">Tentang Oemah Daun Groups</span>
          <h1 id="about-title">
            Satu grup, <span>lima cerita yang saling menguatkan.</span>
          </h1>
          <p>
            Kami adalah kelompok usaha yang berangkat dari Purwokerto.
            Berbagai bidang yang kami jalani berbeda, tetapi tujuannya sama:
            menghadirkan pengalaman yang hangat dan bisa dirasakan langsung.
          </p>
        </div>
        <div className="about-hero-images" aria-hidden="true">
          <img src="/brands/oemah-daun-cafe-resto/hero.jpg" alt="" width={1200} height={800} />
          <img src="/brands/table-nine/hero.jpg" alt="" width={1200} height={800} />
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-story-title">
        <div className="about-section-head">
          <span className="eyebrow">Cerita kami</span>
          <h2 id="about-story-title">Berawal dari keinginan sederhana.</h2>
        </div>
        <div className="about-story-body">
          <p className="lead">
            Membuat tempat yang nyaman untuk orang berkumpul, makan, beristirahat,
            dan menjalani hari dengan lebih tenang.
          </p>
          <p>
            Oemah Daun Groups tumbuh dari usaha kecil yang dibangun dengan
            cara sederhana: memperhatikan kebutuhan orang di sekitar, lalu
            menjawabnya dengan pelayanan yang jujur. Dapur yang menghasilkan
            makanan wangi, meja yang dipakai keluarga berkumpul, kamar yang
            menyambut tamu setelah perjalanan panjang — semuanya berangkat dari
            perhatian pada hal-hal sederhana itu.
          </p>
          <p>
            Kini kami merangkum lima entitas dengan karakter berbeda: Nava
            Hotel, Ayam Goreng Oemah Wangi, Oemah Daun Cafe &amp; Resto, Table
            Nine Resto, dan Multy Celuler. Masing-masing berjalan dengan
            identitasnya sendiri, tetapi berbagi semangat yang sama dalam
            merawat kepercayaan pelanggan.
          </p>
          <p className="about-note">
            Kronologi berdirinya grup dan tahun masing-masing entitas masih
            perlu dilengkapi dengan data resmi.
          </p>
        </div>
      </section>

      <section className="about-section tinted" aria-labelledby="about-direction-title">
        <div className="about-section-head">
          <span className="eyebrow">Arah kami</span>
          <h2 id="about-direction-title">Visi &amp; misi</h2>
        </div>
        <div className="direction-grid">
          <article>
            <h3>Visi</h3>
            <p>
              Menjadi kelompok usaha lokal yang dikenal karena pengalaman hangat,
              kualitas yang konsisten, dan kehadiran yang bermanfaat bagi
              masyarakat sekitar.
            </p>
          </article>
          <article>
            <h3>Misi</h3>
            <ul>
              <li>Menghadirkan produk dan layanan yang relevan dengan kebutuhan sehari-hari.</li>
              <li>Merawat kualitas setiap entitas agar pelanggan ingin kembali.</li>
              <li>Membuka peluang kerja dan kemitraan di lingkungan sekitar.</li>
              <li>Belajar terus dari pelanggan dan memperbaiki detail layanan.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-values-title">
        <div className="about-section-head">
          <span className="eyebrow">Nilai kami</span>
          <h2 id="about-values-title">Hal yang kami jaga.</h2>
        </div>
        <div className="values-grid">
          {values.map((value, index) => (
            <article key={value.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section tinted" aria-labelledby="about-entities-title">
        <div className="about-section-head">
          <span className="eyebrow">Portofolio grup</span>
          <h2 id="about-entities-title">Lima entitas yang kami naungi.</h2>
        </div>
        <div className="about-entity-list">
          {entities.map((entity) => (
            <Link key={entity.slug} href={`/brands/${entity.slug}`}>
              <span>{entity.sector}</span>
              <strong>{entity.name}</strong>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <Link className="button" href="/brands">
          Jelajahi entitas <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
