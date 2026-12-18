"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { Effects } from "./about/scene";
import { finishPageTurn } from "./page-link";
import { watchReveals } from "./reveal";

export function RouteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => watchReveals(content.current!), []);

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

    if (!entrance) return;
    const sync = () => { if (preference.matches) entrance.cancel(); };
    preference.addEventListener("change", sync);
    return () => {
      entrance.cancel();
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
