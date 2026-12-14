"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";
import type { CSSProperties } from "react";
import type { Project } from "./data";

export function WorkCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (reduce) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10%", threshold: 0 },
    );
    observer.observe(el);
    // Deep links can land below a card that never produced an entry.
    const settle = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) setRevealed(true);
    }, 350);
    return () => {
      observer.disconnect();
      clearTimeout(settle);
    };
  }, [reduce]);
  return (
    <Link
      ref={ref}
      className={`work-card work-card--${project.shape}`}
      href={`/work/${project.slug}`}
      data-revealed={revealed ? "true" : "false"}
      style={{ "--row-delay": Math.min(index, 5) * 40 } as CSSProperties}
    >
      <span className="work-card__poster">
        <img
          src={`/work/${project.slug}.webp`}
          alt=""
          width={project.shape === "landscape" ? 1452 : 932}
          height={project.shape === "landscape" ? 890 : 1402}
        />
      </span>
      <div
        className={`work-card__content${
          project.dark ? " work-card__content--dark" : ""
        }`}
      >
        <h3 className="work-card__title">{project.title}</h3>
      </div>
    </Link>
  );
}
