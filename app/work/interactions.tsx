"use client";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { Word } from "../letters";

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
          <Word text={text} start={words.slice(0,index).reduce((total, w) => total + w.text.length, 0)} />
        </span>
      </span>
    </span>
  );
}

export function HeroTitle() {
  return (
    <h1 data-reveal="words">
      <span className="sr-only">
        World-class digital products, idea to execution.
      </span>
      {words.map((word, index) => (
        <FitWord key={word.text} {...word} index={index} />
      ))}
    </h1>
  );
}

