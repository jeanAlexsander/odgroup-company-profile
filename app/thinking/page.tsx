import { Footer } from "../footer";
import { Letters } from "../letters";
import { Article } from "./article";
import { stories } from "./stories";
import "./thinking.css";

export const metadata = { title: "Thinking" };

export default function Thinking() {
  return (
    <>
      <main className="thinking">
        <div className="thinking-header">
          <h1 data-reveal="words"><Letters text="Thinking" /></h1>
          <p data-reveal="up">Musings on design, experience and technology.</p>
        </div>
        <section aria-label="Articles">
          {stories.map(story => <Article key={story.slug} story={story} />)}
        </section>
      </main>
      <Footer />
    </>
  );
}
