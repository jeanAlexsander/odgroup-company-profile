"use client";
import { useEffect, useState } from "react";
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
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      anchors: true,
      lerp: motionSettings.lenisLerp,
    });
    return () => lenis.destroy();
  }, [reduce]);
  return null;
}
