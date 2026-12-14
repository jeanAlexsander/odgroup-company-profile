"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function SiteNavigation() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [smiling, setSmiling] = useState(false);
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isWork = pathname === "/work" || pathname.startsWith("/work/");
  const active = isHome ? "Home" : isAbout ? "About" : isWork ? "Work" : null;
  const hasLocalContact = isHome || isAbout || pathname === "/work";
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Work", "/work"],
    ["Expertise", isAbout ? "#expertise" : "/about#expertise"],
    ["Thinking", isAbout ? "#values" : "/about#values"],
    ["Contact", hasLocalContact ? "#contact" : "/work#contact"],
  ];

  return (
    <header id="top" className="site-header">
      <Link className="brand" href="/" aria-label="Humaan home">
        humaan
      </Link>
      <nav className="site-navigation" aria-label="Main navigation">
        {links.map(([name, href]) => {
          const NavLink = href.startsWith("#") ? "a" : Link;
          return (
            <NavLink
              key={name}
              href={href}
              aria-current={name === active ? "page" : undefined}
            >
              {name === active && (
                <motion.i
                  aria-hidden="true"
                  layoutId="navIndicator"
                  initial={false}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 490, damping: 38 }
                  }
                />
              )}
              <span>{name}</span>
            </NavLink>
          );
        })}
      </nav>
      <button
        type="button"
        className="face"
        onClick={() => setSmiling((current) => !current)}
        aria-label="Change expression"
        aria-pressed={smiling}
      >
        <motion.svg
          aria-hidden="true"
          animate={{ rotate: smiling && !reduceMotion ? 360 : 0 }}
          viewBox="0 0 44 42"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
        >
          <path d="M22 2v20h-9" />
          <circle cx="7" cy="11" r="3" />
          <circle cx="37" cy="11" r="3" />
          <path d={smiling ? "M6 24Q22 49 38 24" : "M5 21Q5 37 21 37"} />
        </motion.svg>
      </button>
    </header>
  );
}
