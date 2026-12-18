"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "../page-link";
import { useRef } from "react";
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-60%", "-40%"]);
  return (
    <Link
      ref={ref}
      className={`work-card work-card--${project.shape}`}
      href={`/work/${project.slug}`}
      data-reveal="up"
      style={{ "--delay": index % 3 === 2 ? "80ms" : "0ms" } as CSSProperties}
    >
      <span className="work-card__poster">
        <motion.img
          style={{ y: reduce ? "-50%" : y }}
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
