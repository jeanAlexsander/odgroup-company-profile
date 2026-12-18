"use client";

import { inView, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "./work/use-reduced-motion";
import { Brief } from "./brief";
import { Playground } from "./playground";

const words = ["epic", "innovative", "delightful", "robust", "extraordinary", "original",
  "intelligent", "engaging", "beautiful", "secure", "world-class"];

export function Locations({ brief = false }: { brief?: boolean }) {
  return (
    <div className="locations">
      <div><h3>◎　We work globally</h3>
        {brief && <Brief className="brief-link">Submit a brief →</Brief>}
        <a href="mailto:studio@example.com">studio@example.com</a>
      </div>
      <div><h3>USA</h3><span>Los Angeles, CA</span><a href="mailto:la@example.com">la@example.com</a></div>
      <div><h3>Australia</h3><span>Perth, WA</span><a href="mailto:perth@example.com">perth@example.com</a></div>
    </div>
  );
}

export function FootBar() {
  return (
    <div className="footBar">
      <a className="brand" href="#top">humaan</a>
      <span>Local motion study · Unofficial</span>
      <a href="#top">Back to top ↑</a>
    </div>
  );
}

export function Footer() {
  const [index, set] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-250, 0]);
  const scale = useTransform(scrollYProgress, [0, .55], [1, .95]);

  useEffect(() => {
    if (typeof IntersectionObserver !== "function" || !ref.current) return;
    return inView(ref.current, () => {
      setVisible(true);
      return () => setVisible(false);
    });
  }, []);

  useLayoutEffect(() => {
    const main = ref.current?.previousElementSibling;
    if (reduce || !(main instanceof HTMLElement)) return;
    const setScale = (value: number) => {
      if (value < 1) main.style.setProperty("--page-scale", String(value));
      else main.style.removeProperty("--page-scale");
    };
    setScale(scale.get());
    const stop = scale.on("change", setScale);
    return () => {
      stop();
      main.style.removeProperty("--page-scale");
    };
  }, [scale, reduce]);

  useEffect(() => {
    if (reduce || !visible) return;
    const timer = setInterval(() => set(i => (i + 1) % words.length), 1800);
    return () => clearInterval(timer);
  }, [reduce, visible]);

  return (
    <footer className="site-footer" id="contact" ref={ref} data-cycling={visible && !reduce}>
      <motion.div className="footer-inner" style={{ y: reduce ? 0 : y }}>
        <Brief className="cta">
          Let's make <span aria-hidden>→</span><br/>something{" "}
          <strong key={index}>{words[index]}</strong>
        </Brief>
        <Locations brief />
        <Playground active={visible && !reduce} />
        <FootBar />
      </motion.div>
    </footer>
  );
}
