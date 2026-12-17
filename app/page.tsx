import Link from "next/link";
import { entities } from "./brands/data";
import { CountUp } from "./brands/motion";
import "./home.css";
import "./brands/themes.css";

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <span className="eyebrow">Oemah Daun Groups · Purwokerto</span>
          <h1 id="home-title">
            Lima usaha, <span>satu semangat.</span>
          </h1>
          <p>
            Dari kamar hotel, meja makan, sampai etalase handphone — kami
            membangun usaha yang dekat dengan keseharian orang.
          </p>
          <div className="home-actions">
            <Link className="button" href="/brands">
              Jelajahi entitas <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/about">
              Tentang grup <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="home-mosaic" aria-hidden="true">
          {entities.map((entity) => (
            <img
              key={entity.slug}
              src={entity.heroImage}
              alt=""
              width={1200}
              height={800}
              loading="lazy"
            />
          ))}
        </div>
      </section>

      <section className="home-entities" id="entitas" aria-labelledby="entities-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Portofolio kami</span>
            <h2 id="entities-title">Lima entitas, satu grup.</h2>
          </div>
          <Link className="text-link" href="/brands">
            Lihat semua <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="entity-grid">
          {entities.map((entity, index) => (
            <Link
              className="entity-card"
              key={entity.slug}
              href={`/brands/${entity.slug}`}
              data-theme={entity.theme}
              style={{ ["--entity-accent" as string]: entity.accent }}
            >
              <div className="entity-card-image">
                <img
                  src={entity.heroImage}
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                />
                <span className="entity-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="entity-card-body">
                <span className="entity-sector">{entity.sector}</span>
                <h3>{entity.name}</h3>
                <p>{entity.tagline}</p>
                <span className="entity-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-about" aria-labelledby="home-about-title">
        <div>
          <span className="eyebrow">Tentang grup</span>
          <h2 id="home-about-title">
            Tumbuh dari kebutuhan sederhana: membuat tempat yang nyaman untuk
            orang.
          </h2>
        </div>
        <div className="home-about-side">
          <p>
            Oemah Daun Groups merangkum usaha yang berbeda-beda dalam satu
            semangat yang sama: menghadirkan pengalaman yang hangat, jujur, dan
            bisa dirasakan langsung oleh orang yang kita layani.
          </p>
          <Link className="button" href="/about">
            Kenali kami <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-stats">
          <div>
            <strong>
              <CountUp value={5} />
            </strong>
            <span>Entitas usaha</span>
          </div>
          <div>
            <strong>
              <CountUp value={4} />
            </strong>
            <span>Sektor usaha</span>
          </div>
          <div>
            <strong>
              <CountUp value={1} />
            </strong>
            <span>Kampung halaman: Purwokerto</span>
          </div>
        </div>
      </section>
    </main>
  );
}
