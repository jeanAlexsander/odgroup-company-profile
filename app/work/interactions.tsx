"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { motionSettings, wrap } from "./kinetics";
import { useReducedMotion } from "./use-reduced-motion";

// Width of each word per 1em of type, measured on the reference at 100.595px.
// The fixed word boxes keep wrapping identical while the inner span is scaled
// horizontally to compensate for Inter versus the reference's Neue Montreal.
const words = [
  { text: "World-class", width: 5.18753 },
  { text: "digital", width: 2.61524 },
  { text: "products,", width: 4.13559 },
  { text: "idea", width: 1.8492 },
  { text: "to", width: 0.88025 },
  { text: "execution.", width: 4.52259 },
];

function FitWord({
  text,
  width,
  index,
}: {
  text: string;
  width: number;
  index: number;
}) {
  const fitRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = fitRef.current;
    const word = el?.parentElement?.parentElement;
    if (!el || !word) return;
    const fit = () => {
      const target = word.getBoundingClientRect().width;
      const natural = el.offsetWidth;
      if (natural && target) el.style.transform = `scaleX(${target / natural})`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    observer.observe(word);
    fit();
    document.fonts.ready.then(fit).catch(() => {});
    return () => observer.disconnect();
  }, []);
  return (
    <span
      className="word"
      aria-hidden="true"
      style={{ "--w": width, "--i": index } as CSSProperties}
    >
      <span className="word-inner">
        <span className="word-fit" ref={fitRef}>
          {text}
        </span>
      </span>
    </span>
  );
}

export function HeroTitle() {
  return (
    <h1>
      <span className="sr-only">
        World-class digital products, idea to execution.
      </span>
      {words.map((word, index) => (
        <FitWord key={word.text} {...word} index={index} />
      ))}
    </h1>
  );
}

const ticker = [
  "epic",
  "innovative",
  "delightful",
  "robust",
  "extraordinary",
  "original",
  "intelligent",
  "engaging",
  "beautiful",
  "secure",
  "world-class",
];

export function Footer() {
  const [index, set] = useState(0);
  const area = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(
      () => set((i) => wrap(i + 1, ticker.length)),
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
            {ticker[index]}
          </motion.strong>
        </AnimatePresence>
      </a>
      <div className="floor" ref={area} aria-hidden>
        {["✳", "◆", "◒", "✺", "▲", "◉"].map((glyph, i) => (
          <motion.div
            drag={!reduce}
            dragConstraints={area}
            dragElastic={0.14}
            data-drag={String(!reduce)}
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
          ✳ We work globally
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

