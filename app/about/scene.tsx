"use client";
import { Children, isValidElement, useEffect, useState, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Word, Letters } from "../letters";
import Lenis from "lenis";
import { hero, foreground, group, back, front } from "./media";
import { motionSettings as m, parallax } from "./kinetics";

export function useCompact() {
  const [small, set] = useState(false);
  useEffect(() => {
    const media = matchMedia("(max-width: 760px)");
    const sync = () => set(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return small;
}
export function Effects() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      anchors: true,
      lerp: m.lenisLerp,
    });
    return () => lenis.destroy();
  }, [reduce]);
  return null;
}
function TitleLine({ word, index }: { word: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Match word boxes measured in the reference even when the local typeface differs.
  const ratio = [612.85, 934.91, 697.54, 1269.04][index] / 223.493;
  useEffect(() => {
    const el = ref.current!;
    const fit = () => {
      if (el.offsetWidth)
        el.style.transform =
          "scaleX(" +
          (ratio * parseFloat(getComputedStyle(el).fontSize)) / el.offsetWidth +
          ")";
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    fit();
    return () => observer.disconnect();
  }, [ratio]);
  return (
    <span className="line" data-reveal="words">
      <span ref={ref}><Word text={word} start={[0,7,16,21][index]} /></span>
    </span>
  );
}
export function Hero() {
  const reduced = useReducedMotion(),
    compact = useCompact();
  const { scrollY } = useScroll();
  const py = useTransform(scrollY, (v) => parallax(v, m.photo));
  const ty = useTransform(scrollY, (v) => parallax(v, m.headline));
  const iy = useTransform(scrollY, (v) => parallax(v, m.introduction));
  const still = compact || reduced;
  return (
    <>
      <section className="hero" id="about">
        <motion.div className="plate" style={{ y: still ? 0 : py }}>
          <img
            src={hero}
            fetchPriority="high"
            alt="The Humaan team in a summer studio scene"
          />
        </motion.div>
        <motion.h1
          aria-label="Digital Products. Human Experiences."
          style={{ y: still ? 0 : ty }}
        >
          {["Digital", "Products.", "Human", "Experiences."].map((w, i) => (
            <TitleLine key={w} word={w} index={i} />
          ))}
        </motion.h1>
        <motion.div
          className="plate cut"
          aria-hidden
          style={{ y: still ? 0 : py, maskImage: "url(" + foreground + ")" }}
        >
          <img alt="" src={hero} />
        </motion.div>
      </section>
      <div className="intro">
        <motion.div style={{ y: still ? 0 : iy }}>
          <Reveal>
            <em>Human experiences</em> shape everything we make. From our first
            conversation to the moment a product lands in someone’s hands, we
            bring designers, strategists and developers together to make the
            details feel right.
          </Reveal>
        </motion.div>
      </div>
    </>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  let offset = 0;
  return (
    <h2 className="statement" data-reveal="words">
      {Children.map(children, node => {
        const highlight = isValidElement<{ children: string }>(node) && node.type === "em";
        const text = highlight ? node.props.children : node;
        if (typeof text !== "string") return node;
        const run = <Letters text={text} start={offset} />;
        offset += text.replaceAll(" ", "").length;
        return highlight ? <em>{run}</em> : run;
      })}
    </h2>
  );
}
export function TeamScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(p, [0, 1], ["-48%", "63%"]);
  const reduced = useReducedMotion();
  return (
    <div className="blueScene" ref={ref}>
      <img src={group} loading="lazy" alt="Team portrait in blue" />
      <motion.h2 style={{ y: reduced ? 0 : y }}>We're only</motion.h2>
      <img
        src={group}
        alt=""
        loading="lazy"
        style={{ maskImage: "url(" + back + ")" }}
      />
      <motion.h2 style={{ y: reduced ? 0 : y }}>Humaan</motion.h2>
      <img
        src={group}
        alt=""
        loading="lazy"
        style={{ maskImage: "url(" + front + ")" }}
      />
    </div>
  );
}
