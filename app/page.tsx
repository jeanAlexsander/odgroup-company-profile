import Link from "./page-link";
import { Footer } from "./footer";
import { Letters } from "./letters";
import { WorkCard } from "./work/card";
import { projects } from "./work/data";
import { Feed, Reel, Stat } from "./home-motion";
import { stories } from "./thinking/stories";
import { Cover } from "./thinking/cover";
import "./work/work.css";
import "./home.css";

const featured = ["trails-wa-mobile-app", "loam", "peoplekind", "exposing-surveillance"];

export default function Home() {
  return (
    <>
      <main className="home">
        <section className="home-hero">
          <h1 data-reveal="words">
            <Letters text="Extraordinary" /><br />
            <Letters text="Digital Experiences" start={13} />
          </h1>
        </section>
        <Reel />
        <section className="showcase">
          <h2 data-reveal="words">
            <Letters text="We design, build and ship world-class digital products for forward-thinking brands." />
          </h2>
          <div className="client-strip" data-reveal="up">
            {["TechCrunch", "SUSSEX", "Trails WA", "Curtin University", "Payto"].map(name => <span key={name}>{name}</span>)}
          </div>
          <div className="work-grid">
            {featured.map((slug, i) => (
              <WorkCard key={slug} project={projects.find(project => project.slug === slug)!} index={i} />
            ))}
          </div>
          <Link href="/work" className="action">View all work <span aria-hidden>→</span></Link>
        </section>
        <section className="home-studio">
          <h2 data-reveal="words"><Letters text="Great work for great people." /></h2>
          <div className="studio-grid">
            <div data-reveal="up">
              <p>We bring strategists, designers and developers together to make the things people use every day feel easier.</p>
              <p>From sketches on a whiteboard to the first week after launch, the same team works with you all the way through.</p>
              <Link className="action" href="/about">About us <span aria-hidden>→</span></Link>
            </div>
            <img src="/study/team.webp" alt="Our studio team" loading="lazy" data-reveal="up" />
          </div>
          <div className="studio-stats">
            <div data-reveal="left"><Stat value={100} suffix="%"/>Independent studio</div>
            <div data-reveal="left"><Stat value={16}/>Years making digital products</div>
            <div data-reveal="left"><Stat value={20}/>People in the studio</div>
          </div>
        </section>
        <section className="news">
          <h2 data-reveal="up">What's New</h2>
          <Feed>
            {stories.map(story => (
              <Link href={"/thinking#" + story.slug} key={story.slug} data-reveal="left">
                <Cover story={story} />
                <small>{story.topic}　·　{story.date}</small>
                <h3>{story.title}</h3>
                <span>Read Article　→</span>
              </Link>
            ))}
          </Feed>
        </section>
      </main>
      <Footer />
    </>
  );
}
