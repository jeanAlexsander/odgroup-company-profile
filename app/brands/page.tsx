import Link from "next/link";
import { entities } from "./data";
import "./brands.css";
import "./themes.css";

export const metadata = { title: "Entitas" };

export default function Brands() {
  return (
    <main className="brands-page">
      <section className="brands-hero" aria-labelledby="brands-title">
        <span className="eyebrow">Oemah Daun Groups</span>
        <h1 id="brands-title">
          Lima entitas, <span>berbagai cerita.</span>
        </h1>
        <p>
          Setiap entitas punya karakter dan pengunjung sendiri. Pilih salah
          satu untuk mengenalnya lebih dekat.
        </p>
      </section>

      <section className="brands-list" aria-label="Daftar entitas">
        {entities.map((entity, index) => (
          <Link
            className="brand-row"
            key={entity.slug}
            href={`/brands/${entity.slug}`}
            data-theme={entity.theme}
            style={{ ["--entity-accent" as string]: entity.accent }}
          >
            <span className="brand-row-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <img src={entity.heroImage} alt="" width={1200} height={800} loading="lazy" />
            <div className="brand-row-copy">
              <span className="entity-sector">{entity.sector}</span>
              <h2>{entity.name}</h2>
              <p>{entity.tagline}</p>
            </div>
            <span className="brand-row-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
