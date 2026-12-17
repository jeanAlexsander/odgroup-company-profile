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

export function HeroTitle({ id, text }: { id: string; text: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <motion.h1
      id={id}
      initial={reduce ? false : "hidden"}
      animate={reduce ? undefined : "show"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          className="hero-word"
          key={`${word}-${index}`}
          variants={{
            hidden: { opacity: 0, y: "0.8em", rotate: 4 },
            show: {
              opacity: 1,
              y: 0,
              rotate: 0,
              transition: { duration: 0.72, ease },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  blur = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? false
          : { opacity: 0, y: 38, filter: blur ? "blur(10px)" : "blur(0px)" }
      }
      whileInView={
        reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.78, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07 } },
      }}
    >
      {children}
    </motion.div>
  );
}

type ItemTag = "div" | "li" | "article" | "figure";

const tags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  figure: motion.figure,
};

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: ItemTag;
}) {
  const reduce = useReducedMotion();
  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      variants={
        reduce
          ? undefined
          : {
              hidden: { opacity: 0, y: 26, scale: 0.985 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.55, ease },
              },
            }
      }
    >
      {children}
    </Tag>
  );
}

type ImageEffect = "clip" | "tilt" | "blur" | "scan" | "burn" | "none";

const imageEffects: Record<
  ImageEffect,
  { initial: Record<string, string | number>; animate: Record<string, string | number> }
> = {
  clip: {
    initial: { clipPath: "inset(48% 0% 48% 0%)" },
    animate: { clipPath: "inset(0% 0% 0% 0%)" },
  },
  tilt: {
    initial: { opacity: 0, scale: 1.12, rotate: -5 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
  },
  blur: {
    initial: { opacity: 0.3, filter: "blur(16px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
  },
  scan: {
    initial: { clipPath: "inset(0% 100% 0% 0%)" },
    animate: { clipPath: "inset(0% 0% 0% 0%)" },
  },
  burn: {
    initial: { scale: 1 },
    animate: { scale: 1.14 },
  },
  none: { initial: {}, animate: {} },
};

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
  const preset = imageEffects[effect];

  return (
    <div ref={ref} className={`parallax-frame ${className ?? ""}`}>
      <motion.img
        className="parallax-image"
        src={src}
        alt={alt}
        width={1200}
        height={800}
        fetchPriority="high"
        initial={reduce ? false : preset.initial}
        animate={reduce ? undefined : preset.animate}
        transition={
          effect === "burn"
            ? { duration: 9, repeat: Infinity, repeatType: "mirror", ease: "linear" }
            : { duration: 1.15, ease }
        }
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
    <motion.div
      className={`hero-stage stage-${theme}`}
      initial={reduce ? false : { opacity: 0 }}
      animate={reduce ? undefined : { opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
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
    </motion.div>
  );
}
