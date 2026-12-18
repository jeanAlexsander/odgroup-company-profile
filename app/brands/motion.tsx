"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type ImageEffect = "clip" | "tilt" | "blur" | "scan" | "burn" | "none";

export function ParallaxImage({
  src,
  alt,
  className,
  strength = 38,
  effect = "none",
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
  effect?: ImageEffect;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const tilt = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <div ref={ref} data-reveal="fade" data-image-effect={effect} className={`parallax-frame ${className ?? ""}`}>
      <motion.img
        className="parallax-image"
        src={src}
        alt={alt}
        width={1200}
        height={800}
        fetchPriority="high"
        initial={false}
        animate={!reduce && effect === "burn" ? { scale: [1, 1.14] } : undefined}
        transition={{ duration: 9, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
        style={
          reduce
            ? undefined
            : effect === "tilt"
              ? { y, rotate: tilt }
              : effect === "burn"
                ? { y }
                : { y, scale }
        }
      />
    </div>
  );
}

export function Ticker({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const duration = useTransform(velocity, (value) => {
    const speed = Math.min(Math.abs(value) / 90, 18);
    return `${Math.max(7, 26 - speed)}s`;
  });
  const line = `${items.join(" · ")} · `;
  return (
    <div className={`ticker ${className ?? ""}`} aria-hidden="true">
      <motion.div
        className="ticker-track"
        style={{ animationDuration: reduce ? "0s" : duration }}
        animate={{ opacity: 1 }}
      >
        <span>{line}</span>
        <span>{line}</span>
      </motion.div>
    </div>
  );
}

export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const text = useTransform(count, (v) =>
    String(Math.round(v)).padStart(2, "0"),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.4, ease });
    return () => controls.stop();
  }, [inView, reduce, value, count]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

export function HeroStage({
  theme,
  children,
}: {
  theme: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={`hero-stage stage-${theme}`}>
      {theme === "western" && (
        <motion.div
          className="stage-rule"
          aria-hidden
          initial={reduce ? false : { scaleX: 0 }}
          animate={reduce ? undefined : { scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        />
      )}
      {theme === "asian" && (
        <motion.div
          className="stage-splash"
          aria-hidden
          initial={reduce ? false : { scale: 0, rotate: -40, opacity: 0.9 }}
          animate={reduce ? undefined : { scale: 1, rotate: 0, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.1, ease }}
        />
      )}
      {theme === "rempah" && !reduce && (
        <div className="stage-leaves" aria-hidden>
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              style={{ ["--i" as string]: index }}
            />
          ))}
        </div>
      )}
      {theme === "hospitality" && (
        <motion.div
          className="stage-sweep"
          aria-hidden
          initial={reduce ? false : { x: "-120%" }}
          animate={reduce ? undefined : { x: "120%" }}
          transition={{ duration: 2.4, delay: 0.3, ease: "linear" }}
        />
      )}
      {theme === "retail" && <div className="stage-scan" aria-hidden />}
      {children}
    </div>
  );
}
