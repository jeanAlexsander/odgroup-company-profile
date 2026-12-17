"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { Effects } from "./about/scene";
import { finishPageTurn } from "./page-link";

export function RouteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = content.current!;
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const snapshot = finishPageTurn(pathname);
    const entrance = changed && !snapshot && !preference.matches && !location.hash
      ? root.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 300, easing: "ease-out",
        })
      : null;

    const show: IntersectionObserverCallback = (entries, observer) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (isIntersecting && intersectionRatio >= observer.thresholds[0]) {
          target.setAttribute("data-shown", "");
          observer.unobserve(target);
        }
      }
    };
    const observer = new IntersectionObserver(show, { rootMargin: "0px 0px -5%" });
    const headline = new IntersectionObserver(show, { threshold: .9 });

    const sync = () => {
      if (preference.matches) entrance?.cancel();
      root.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => {
        if (preference.matches) el.setAttribute("data-shown", "");
        else if (el.matches(".hero .line")) headline.observe(el);
        else observer.observe(el);
      });
    };
    sync();
    root.dataset.enhanced = "";
    preference.addEventListener("change", sync);
    return () => {
      delete root.dataset.enhanced;
      observer.disconnect();
      headline.disconnect();
      entrance?.cancel();
      preference.removeEventListener("change", sync);
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Effects key={pathname} />
      <div ref={content} className="route-content">{children}</div>
    </MotionConfig>
  );
}
