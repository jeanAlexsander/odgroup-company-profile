"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "./page-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "./expertise/services";

const pages = ["Home", "About", "Work", "Expertise", "Thinking", "Contact"];

export function SiteNavigation() {
  const path = usePathname();
  const current = path.split("/")[1] || "home";
  const reduce = useReducedMotion();
  const [smiling, setSmiling] = useState(false);
  const [hover, setHover] = useState("");
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = open ? "expertise" : current;

  useEffect(() => {
    setOpen(false);
    setHover("");
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header id="top" className="site-header" data-page={current}>
      <Link className="brand" href="/" aria-label="Humaan home">humaan</Link>
      <nav
        ref={nav}
        className="site-navigation"
        aria-label="Main navigation"
        data-open={open}
        onPointerLeave={() => setHover("")}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        {pages.map((name) => {
          const slug = name.toLowerCase();
          const selected = (hover || active) === slug;
          const label = (
            <>
              {selected && (
                <motion.i
                  aria-hidden="true" layoutId="navIndicator" initial={false}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 490, damping: 38 }}
                />
              )}
              <span>{name}</span>
            </>
          );
          const props = {
            className: "nav-link",
            "aria-current": current === slug ? "page" as const : undefined,
            "data-lit": selected,
            onPointerEnter: (event: React.PointerEvent) => {
              if (event.pointerType === "mouse") setHover(slug);
            },
          };
          return slug === "expertise" ? (
            <button {...props} key={name} ref={toggle} aria-controls="services-menu"
              aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
          ) : (
            <Link {...props} key={name} href={slug === "home" ? "/" : "/" + slug}
              onClick={() => setOpen(false)}>{label}</Link>
          );
        })}
        <div className="services-menu" id="services-menu" inert={!open}
          onPointerEnter={() => setHover("")} data-lenis-prevent>
          <div className="services-inner">
            <Link className="services-all" href="/expertise" onClick={() => setOpen(false)}>
              Explore our expertise <span aria-hidden>↗</span>
            </Link>
            {services.map(({ title, items }) => (
              <div key={title}>
                <h2>{title}</h2>
                {items.map(([id, name]) => (
                  <Link key={id} href={"/expertise#" + id} onClick={() => setOpen(false)}>{name}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </nav>
      <button type="button" className="face" onClick={() => setSmiling(!smiling)}
        aria-label="Change expression" aria-pressed={smiling}>
        <motion.svg aria-hidden="true" initial={false}
          animate={{ rotate: smiling && !reduce ? 360 : 0 }}
          viewBox="0 0 44 44" stroke="currentColor" strokeWidth="4" fill="none">
          {smiling ? (
            <path d="M3 13Q9 2 15 13M29 13Q35 2 41 13M4 22Q22 56 40 22"/>
          ) : current === "contact" ? (
            <path d="M2 13a6 6 0 0 1 12 0v9q6 8 12 0M26 10a6 6 0 0 1 12 0M24 40q16 0 16-16"/>
          ) : current === "about" ? (
            <><path d="M2 14a6 6 0 0 1 12 0M22 3v20H12m10 0h10M2 22q0 17 18 17"/><circle cx="37" cy="12" r="4"/></>
          ) : current === "work" ? (
            <path d="M2 14a6 6 0 0 1 12 0M22 3h18M26 11l10 10m0-10L26 21M3 22q0 16 17 17M14 23q5 10 12 2"/>
          ) : current === "expertise" ? (
            <><circle cx="10" cy="12" r="2"/><circle cx="34" cy="10" r="6"/><path d="M4 22a18 18 0 0 0 36 0"/></>
          ) : (
            <><path d="M8 4h13v19h13M10 36q12 10 24 0" />
            <circle cx="5" cy="21" r="2" /><circle cx="38" cy="6" r="2" /></>
          )}
        </motion.svg>
      </button>
    </header>
  );
}
