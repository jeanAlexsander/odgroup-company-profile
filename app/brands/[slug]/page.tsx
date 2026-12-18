import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Letters } from "../../letters";
import Link from "next/link";
import { notFound } from "next/navigation";
import { entities, getEntity } from "../data";
import { LightboxGallery } from "../lightbox";
import {
  HeroStage,
  ParallaxImage,
  Ticker,
} from "../motion";
import "../brands.css";
import "../themes.css";

function Reveal({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={className} data-reveal="up" style={{ "--delay": delay + "s" } as CSSProperties}>
      {children}
    </div>
  );
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return entities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entity = getEntity(slug);
  if (!entity) return { title: "Entitas tidak ditemukan" };
  return { title: entity.name, description: entity.description };
}

export default async function EntityPage({ params }: Props) {
  const { slug } = await params;
  const entity = getEntity(slug);
  if (!entity) notFound();
  const others = entities.filter((item) => item.slug !== slug);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(entity.address)}`;
  const isKnown = (value: string) => value !== "TODO";
  const isLink = (value: string) => value.startsWith("http");
  const heroEffect = {
    western: "clip",
    asian: "tilt",
    rempah: "blur",
    hospitality: "burn",
    retail: "scan",
  } as const;

  return (
    <main
      className="entity-page"
      data-theme={entity.theme}
      style={{ ["--entity-accent" as string]: entity.accent }}
    >
      <HeroStage theme={entity.theme}>
        <section className="entity-hero" aria-labelledby="entity-title">
        <div className="entity-hero-copy">
          <span className="eyebrow">{entity.sector}</span>
          <h1 id="entity-title" data-reveal="words"><Letters text={entity.name} /></h1>
          <Reveal delay={0.2}>
            <p>{entity.tagline}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="entity-hero-actions">
              <a className="button" href="#lokasi">
                Lokasi & kontak <span aria-hidden="true">↓</span>
              </a>
              <Link className="text-link" href="/brands">
                Semua entitas <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
          <ParallaxImage
            className="entity-hero-image"
            src={entity.heroImage}
            alt={`Ilustrasi ${entity.name}`}
            strength={entity.theme === "western" ? 64 : 38}
            effect={heroEffect[entity.theme]}
          />
        </section>

        {entity.keywords && (
          <Ticker items={entity.keywords} className={`ticker-${entity.theme}`} />
        )}
      </HeroStage>

      <p className="data-note">Catatan data: {entity.dataNote}</p>

      <section
        className="entity-section"
        id="profil"
        data-nav-section="Profil"
        aria-labelledby="entity-about-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Profil</span>
          <h2 id="entity-about-title">Tentang {entity.name}</h2>
        </Reveal>
        <Reveal className="entity-section-body" delay={0.08}>
          <p className="lead">{entity.description}</p>
          {entity.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className="entity-facts">
            <div>
              <dt>Sektor</dt>
              <dd>{entity.sector}</dd>
            </div>
            <div>
              <dt>Lokasi</dt>
              <dd>{entity.city}</dd>
            </div>
            <div>
              <dt>Didirikan</dt>
              <dd>{entity.founded}</dd>
            </div>
            <div>
              <dt>Jam operasional</dt>
              <dd>{entity.hours}</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      <section
        className="entity-section tinted"
        id="penawaran"
        data-nav-section="Penawaran"
        aria-labelledby="entity-offer-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Penawaran</span>
          <h2 id="entity-offer-title">Yang kami tawarkan</h2>
        </Reveal>
        <div className="highlight-grid">
          {entity.highlights.map((highlight, index) => (
            <article data-reveal="up" className="highlight-card" key={highlight.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="entity-section"
        id="katalog"
        data-nav-section="Katalog"
        aria-labelledby="entity-catalog-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Katalog</span>
          <h2 id="entity-catalog-title">{entity.catalogLabel}</h2>
        </Reveal>
        <ul className="catalog-list">
          {entity.catalog.map((item, index) => (
            <li data-reveal="up" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section
        className="entity-section tinted"
        id="galeri"
        data-nav-section="Galeri"
        aria-labelledby="entity-gallery-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Galeri</span>
          <h2 id="entity-gallery-title">Sekilas tentang kami</h2>
        </Reveal>
        <LightboxGallery images={entity.gallery} name={entity.name} />
      </section>

      <section
        className="entity-section"
        id="lokasi"
        data-nav-section="Kontak"
        aria-labelledby="entity-location-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Kontak</span>
          <h2 id="entity-location-title">Lokasi & cara menghubungi kami</h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <h3>Alamat</h3>
            <p>{entity.address}</p>
            <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">
              Buka di peta <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <h3>Telepon</h3>
            {isKnown(entity.phone) ? (
              <a className="text-link" href={entity.phoneHref}>
                {entity.phone}
              </a>
            ) : (
              <p>{entity.phone}</p>
            )}
            {entity.whatsapp && (
              <p style={{ marginTop: 8 }}>
                WhatsApp:{" "}
                <a className="text-link" href={entity.whatsappHref}>
                  {entity.whatsapp}
                </a>
              </p>
            )}
          </Reveal>
          <Reveal delay={0.16}>
            <h3>Email</h3>
            {isKnown(entity.email) ? (
              <a className="text-link" href={`mailto:${entity.email}`}>
                {entity.email}
              </a>
            ) : (
              <p>{entity.email}</p>
            )}
          </Reveal>
          <Reveal delay={0.24}>
            <h3>Media sosial</h3>
            {isLink(entity.instagram) ? (
              <a
                className="text-link"
                href={entity.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p>{entity.instagram}</p>
            )}
          </Reveal>
        </div>
      </section>

      <section
        className="entity-section tinted entity-others"
        aria-labelledby="entity-others-title"
      >
        <Reveal className="entity-section-head">
          <span className="eyebrow">Jelajahi lagi</span>
          <h2 id="entity-others-title">Entitas lain dalam grup</h2>
        </Reveal>
        <div className="others-grid">
          {others.map((item) => (
            <div data-reveal="up" key={item.slug}>
              <Link href={`/brands/${item.slug}`}>
                <span>{item.sector}</span>
                <strong>{item.name}</strong>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <Link className="button" href="/brands">
            Lihat semua entitas <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
