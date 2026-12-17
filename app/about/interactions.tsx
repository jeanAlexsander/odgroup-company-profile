"use client";
import { useRef, useState } from "react";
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
  const reduce = useReducedMotion();
  const go = (n: number) => set((i) => wrap(i + n, slides.length));
  return (
    <section
      className="quotes"
      aria-label="Illustrative testimonials"
      aria-roledescription="carousel"
    >
      <div aria-live="polite" data-reveal="up">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: reduce ? 0 : 0.32 }}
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
            <figure data-reveal="fade"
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
