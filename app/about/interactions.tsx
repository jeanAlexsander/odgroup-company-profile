"use client";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useCompact } from "./scene";
import { people, strip } from "./media";
import { wrap, motionSettings } from "./kinetics";

export function Gallery() {
  const [pause, set] = useState(false);
  return (
    <div className="gallery">
      <button
        type="button"
        aria-label={pause ? "Play gallery" : "Pause gallery"}
        onClick={() => set(!pause)}
      >
        <span
          className="film"
          style={{
            animationDuration: motionSettings.gallerySeconds + "s",
            animationPlayState: pause ? "paused" : "running",
          }}
        >
          {[0, 1].map((n) => (
            <span className="frames" key={n} aria-hidden={n === 1}>
              {strip.map((src, i) => (
                <img
                  key={src}
                  loading="lazy"
                  alt=""
                  src={src}
                  style={{
                    aspectRatio: String(
                      [
                        1121 / 694,
                        1,
                        1041 / 694,
                        958 / 990,
                        2,
                        1,
                        1251 / 694,
                        742 / 990,
                        16 / 9,
                        1,
                        1.5,
                        1,
                      ][i],
                    ),
                  }}
                />
              ))}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
const slides = [
  [
    "An early prototype gave our team something real to try. By the next meeting we could see exactly where our customers needed a clearer path.",
    "Prototyping",
    "01",
  ],
  [
    "We started with a complicated catalogue. Now someone can find the right product and compare their options in a few simple steps.",
    "Commerce",
    "02",
  ],
  [
    "Our editors used to wait for a developer to make every change. Now they publish new stories themselves, the same day.",
    "Publishing",
    "03",
  ],
];
export function Quotes() {
  const [index, set] = useState(0);
  const go = (n: number) => set((i) => wrap(i + n, slides.length));
  return (
    <section
      className="quotes"
      aria-label="Illustrative testimonials"
      aria-roledescription="carousel"
    >
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32 }}
          >
            “{slides[index][0]}”
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="quoteTools">
        <span>
          {slides[index][2]} / 03　{slides[index][1]}
        </span>
        <button onClick={() => go(-1)} aria-label="Previous testimonial">
          ←
        </button>
        <button onClick={() => go(1)} aria-label="Next testimonial">
          →
        </button>
      </div>
    </section>
  );
}
export function Profiles() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const a = useTransform(p, [0, 1], ["5.8%", "-6%"]);
  const b = useTransform(p, [0, 1], ["-6%", "5.8%"]);
  const small = useCompact(),
    reduce = useReducedMotion();
  return (
    <div ref={ref} className="profiles" id="people">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          className="col"
          key={i}
          style={{ y: reduce || small ? 0 : i % 2 ? b : a }}
        >
          {people.slice(i * 5, i * 5 + 5).map((person, j) => (
            <figure
              key={person.name}
              style={{ order: j * 4 + i }}
            >
              <img
                src={person.src}
                alt=""
                loading="lazy"
                width="456"
                height="560"
              />
              <figcaption>
                <b>{person.name}</b>
                {person.role}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
const words = [
  "epic",
  "innovative",
  "delightful",
  "robust",
  "original",
  "intelligent",
  "beautiful",
];
export function Footer() {
  const [index, set] = useState(0);
  const area = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(
      () => set((i) => wrap(i + 1, words.length)),
      1000 * motionSettings.cyclingSeconds,
    );
    return () => clearInterval(timer);
  }, [reduce]);
  return (
    <footer id="contact">
      <a
        href="mailto:studio@example.com"
        className="cta"
        aria-label="Email studio"
      >
        Let's make <span>→</span>
        <br />
        something{" "}
        <AnimatePresence mode="wait" initial={false}>
          <motion.strong
            key={index}
            initial={{ opacity: 0, y: "40%" }}
            exit={{ opacity: 0, y: "-40%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {words[index]}
          </motion.strong>
        </AnimatePresence>
      </a>
      <div className="floor" ref={area} aria-hidden>
        {["◡", "✳", "×", "◉", "∪", "∿"].map((glyph, i) => (
          <motion.div
            drag={!reduce}
            dragConstraints={area}
            dragElastic={0.14}
            key={glyph}
            initial={false}
            whileInView={
              reduce
                ? {}
                : {
                    y: [-140, 0, -38, 0, -9, 0],
                    rotate: [-42, i % 2 ? 14 : -8, 0],
                  }
            }
            viewport={{ once: true }}
            transition={{ duration: 1.25, delay: i * 0.09 }}
          >
            {glyph}
          </motion.div>
        ))}
      </div>
      <div className="locations">
        <div>
          ◎　We work globally
          <br />
          <a href="mailto:studio@example.com">Submit a brief →</a>
        </div>
        <div>
          USA
          <br />
          <span>Los Angeles, CA</span>
        </div>
        <div>
          Australia
          <br />
          <span>Perth, WA</span>
        </div>
      </div>
      <div className="footBar">
        <a className="brand" href="#top">
          humaan
        </a>
        <span>Local motion study · Unofficial</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
