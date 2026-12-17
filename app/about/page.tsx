import { Hero, Reveal, TeamScene } from "./scene";
import { Gallery, Quotes, Profiles } from "./interactions";

import { Footer } from "../footer";

export const metadata = { title: "About" };
const clients = [
  "▟ TechCrunch",
  "◩ SATTERLEY",
  "Payto",
  "▰ Trails WA",
  "✿ Cancer Council",
  "SUSSEX",
  "Hospital Research",
  "◉ AgriFutures",
  "ARGYLE PINK",
  "▧ Curtin University",
  "Seven West",
  "SpaceDraft",
  "Wesley College",
  "CHΛLEIT",
  "Fair Go",
];
const disciplines = [
  [
    "Strategy & UX",
    "Research",
    "User journeys",
    "Digital strategy",
    "Information architecture",
    "Product roadmaps",
  ],
  [
    "Design",
    "Interaction design",
    "User interfaces",
    "Prototyping",
    "Design systems",
    "Visual identity",
  ],
  [
    "Development",
    "Websites",
    "Commerce",
    "Web applications",
    "Mobile products",
    "Data visualisation",
  ],
  [
    "Technology",
    "React & Vue",
    "Headless CMS",
    "Laravel",
    "API integrations",
    "Automation",
  ],
  [
    "Optimisation",
    "Product reviews",
    "Performance",
    "Conversion",
    "A/B testing",
    "Continuous improvement",
  ],
  [
    "Support",
    "Delivery management",
    "Hosting",
    "Maintenance",
    "Monitoring",
    "Integrations",
  ],
];
const values = [
  [
    "What we do",
    "Sketch together",
    "Ask better questions",
    "Celebrate releases",
    "Test the details",
    "Share lunch on Fridays",
    "Make time for research",
    "Work in the open",
    "Leave room for play",
  ],
  [
    "What we don’t",
    "Skip the prototype",
    "Forget the reader",
    "Design in a vacuum",
    "Settle for default",
    "Ignore accessibility",
    "Build without context",
    "Overpromise",
    "Stop learning",
  ],
];
const lists = (data: string[][]) => (
  <div className={"lists " + (data.length === 2 ? "values" : "")}>
    {data.map(([title, ...items]) => (
      <section key={title} data-reveal="left">
        <h3>{title}</h3>
        <ul>
          {items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);
export default function About() {
  return (
    <>
      <main className="about-page">
        <Hero />
        <Gallery />
        <section className="block" id="clients">
          <Reveal>
            Since 2010, we’ve partnered with <em>clients</em> across industries
            to make digital experiences that matter to the people who use them.
          </Reveal>
          <div className="logos">
            {clients.map((c) => (
              <div key={c} data-reveal="up">{c}</div>
            ))}
          </div>
        </section>
        <section className="block capabilities" id="expertise">
          <Reveal>
            Our <em>capabilities</em> bring strategy, design and engineering to
            the same table. We work together from the first sketch through
            launch, and stay involved as products grow.
          </Reveal>
          {lists(disciplines)}
        </section>
        <div className="blue">
          <Quotes />
          <TeamScene />
          <Reveal>
            We’re a team of makers, thinkers and explorers. Some of us sing in
            the theatre. All of us bring curiosity to the studio, finding new
            ways to make digital products that connect with people.
          </Reveal>
        </div>
        <Profiles />
        <div className="careers">
          <a href="mailto:studio@example.com?subject=Careers">
            Interested in joining the team? <b>Careers ↗</b>
          </a>
        </div>
        <section className="block awards">
          <Reveal>
            What matters most is how well our work serves our clients. Along the
            way, we’ve also received <em>recognition</em> from the design
            community.
          </Reveal>
          <div className="logos">
            {["AWA", "Good Design", "Webby", "Awwwards", "FWA"].map((t) => (
              <div key={t} data-reveal="up">{t}</div>
            ))}
          </div>
        </section>
        <section className="block" id="values">
          <Reveal>
            Above all, we believe in <em>relationships.</em> The way we work
            together shapes what we make together.
          </Reveal>
          {lists(values)}
        </section>
      </main>
      <Footer />
    </>
  );
}
