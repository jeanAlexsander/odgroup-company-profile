"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Lenis from "lenis";
import { motionSettings } from "./kinetics";
import { useReducedMotion } from "./use-reduced-motion";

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
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const sx = useSpring(x, { stiffness: 620, damping: 38 });
  const sy = useSpring(y, { stiffness: 620, damping: 38 });
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      anchors: true,
      lerp: motionSettings.lenisLerp,
    });
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 15);
      y.set(e.clientY - 15);
    };
    const hide = () => {
      x.set(-80);
      y.set(-80);
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      lenis.destroy();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [reduce, x, y]);
  return <motion.div aria-hidden className="glow" style={{ x: sx, y: sy }} />;
}
