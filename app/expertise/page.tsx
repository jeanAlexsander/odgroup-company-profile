import Link from "../page-link";
import { Footer } from "../footer";
import { Letters } from "../letters";
import { services } from "./services";
import "./expertise.css";

export const metadata = { title:"Expertise" };

export default function Expertise() {
  return (
    <>
      <main className="expertise">
        <header className="expertise-hero">
          <h1 data-reveal="up">Expertise</h1>
          <h2 data-reveal="words"><Letters text="World-class digital products for forward-thinking brands" /></h2>
          <div className="expertise-art" aria-hidden data-reveal="up">
            <span>✳</span><span>◒</span><span>✦</span>
          </div>
        </header>
        <div className="expertise-groups">
          {services.map(({ title, items }, index) => (
            <section key={title}>
              <div className="group-intro">
                <h2 data-reveal="words"><Letters text={title} /></h2>
                <div className="service-art" aria-hidden data-reveal="up">
                  <span>{["✺", "◡", "✳", "◎"][index]}</span>
                </div>
              </div>
              <div className="service-list">
                {items.map(([id, name, description]) => (
                  <article id={id} key={id} data-reveal="left" tabIndex={-1}>
                    <h3><a href={"#" + id}>{name}</a></h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
          <div className="expertise-contact">
            <Link className="action" href="/contact">Get in touch <span aria-hidden>→</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
