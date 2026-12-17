"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Lenis from "lenis";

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
      lerp: 0.104,
    });
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 15);
      y.set(event.clientY - 15);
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
