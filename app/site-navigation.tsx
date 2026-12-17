"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Beranda", "/"],
  ["Tentang", "/about"],
  ["Entitas", "/brands"],
  ["Kontak", "/contact"],
] as const;

export function SiteNavigation() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const current =
    pathname === "/"
      ? "/"
      : pathname.startsWith("/brands")
        ? "/brands"
        : pathname.startsWith("/about")
          ? "/about"
          : pathname.startsWith("/contact")
            ? "/contact"
            : null;

  return (
    <header id="top" className="site-header">
      <Link className="brand" href="/" aria-label="Oemah Daun Groups — Beranda">
        <span className="brand-mark" aria-hidden>
          ✳
        </span>
        <span>Oemah Daun Groups</span>
      </Link>
      <nav className="site-navigation" aria-label="Navigasi utama">
        {links.map(([name, href]) => (
          <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>
            {current === href && (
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
          </Link>
        ))}
      </nav>
    </header>
  );
}
