"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function ScrollProgress() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
  });
  const [items, setItems] = useState<{ id: string; label: string }[]>([]);
  const [active, setActive] = useState(0);
  const isEntity = pathname.startsWith("/brands/");

  useEffect(() => {
    if (!isEntity) return;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-section]"),
    );
    setItems(
      elements.map((el) => ({ id: el.id, label: el.dataset.navSection ?? "" })),
    );
    const sync = () => {
      const threshold = window.scrollY + 220;
      let index = 0;
      elements.forEach((el, i) => {
        if (el.offsetTop <= threshold) index = i;
      });
      setActive(index);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [isEntity, pathname]);

  if (!isEntity) return null;
  return (
    <>
      <motion.div className="scroll-progress" aria-hidden style={{ scaleX }} />
      {!reduce && (
        <nav className="section-dots" aria-label="Navigasi bagian halaman">
          {items.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={index === active ? "step" : undefined}
              className={index === active ? "active" : ""}
            >
              <span>{item.label}</span>
              <i aria-hidden="true" />
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
