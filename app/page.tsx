import Link from "next/link";
import { Footer } from "./about/interactions";
import { Effects } from "./about/scene";
import { projects } from "./work/data";
import "./home.css";

const featuredSlugs = ["trails-wa-mobile-app", "loam", "peoplekind"];
const featured = projects.filter(({ slug }) => featuredSlugs.includes(slug));

export default function Home() {
  return (
    <>
      <Effects />
      <main className="home">
        <section className="home-hero" aria-labelledby="home-title">
          <h1 id="home-title">
            Digital experiences <span>built with care</span>
          </h1>
          <img
            className="home-showcase"
            src="/home/showcase.webp"
            alt="A tablet and phone displaying an illustrated terrain map"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
        </section>

        <section className="home-projects" aria-labelledby="home-projects-title">
          <div className="home-section-heading">
            <h2 id="home-projects-title">Selected work</h2>
            <Link className="home-action" href="/work">
              View all work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-project-grid">
            {featured.map(({ slug, title, shape }) => (
              <Link className="home-project" key={slug} href={`/work/${slug}`}>
                <img
                  src={`/work/${slug}.webp`}
                  alt=""
                  width={shape === "landscape" ? 1452 : 932}
                  height={shape === "landscape" ? 890 : 1402}
                  loading="lazy"
                />
                <h3>{title}</h3>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-studio" aria-labelledby="home-studio-title">
          <h2 id="home-studio-title">Meet the studio</h2>
          <div>
            <p>
              We bring strategy, design and development together to create
              websites and products that are easier to use.
            </p>
            <Link className="home-action" href="/about">
              About us <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
