import Link from "next/link";
import { entities } from "../brands/data";
import "./contact.css";

export const metadata = { title: "Kontak" };

export default function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <span className="eyebrow">Kontak</span>
        <h1 id="contact-title">
          Mari saling <span>kenalan.</span>
        </h1>
        <p>
          Ada pertanyaan seputar grup atau ingin menghubungi salah satu entitas
          kami? Pilih kanal di bawah ini.
        </p>
      </section>

      <section className="contact-main" aria-label="Informasi kontak grup">
        <div className="contact-card">
          <span className="eyebrow">Kantor grup</span>
          <h2>Oemah Daun Groups</h2>
          <p>Purwokerto, Jawa Tengah, Indonesia</p>
          <a className="text-link" href="mailto:halo@oemahdaungroups.com">
            halo@oemahdaungroups.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-card">
          <span className="eyebrow">Untuk kerja sama</span>
          <h2>Kemitraan &amp; Pertanyaan</h2>
          <p>
            Sampaikan maksud Anda lewat email. Kami akan meneruskan ke entitas
            yang relevan.
          </p>
          <a className="button" href="mailto:halo@oemahdaungroups.com">
            Kirim email <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="contact-entities" aria-labelledby="contact-entities-title">
        <span className="eyebrow">Hubungi entitas</span>
        <h2 id="contact-entities-title">Langsung ke tiap usaha</h2>
        <div className="contact-entity-grid">
          {entities.map((entity) => (
            <article key={entity.slug}>
              <span className="entity-sector">{entity.sector}</span>
              <h3>{entity.name}</h3>
              <p>{entity.city}</p>
              <p>{entity.hours}</p>
              {entity.phone === "TODO" ? (
                <span>{entity.phone}</span>
              ) : (
                <a className="text-link" href={entity.phoneHref}>
                  {entity.phone}
                </a>
              )}
              <Link className="text-link" href={`/brands/${entity.slug}`}>
                Lihat profil <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
