"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

export function RouteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || window.location.hash) return;

    const animation = content.current?.animate?.(
      [
        { opacity: 0.65, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    const onPreferenceChange = () => {
      if (preference.matches) animation?.cancel();
    };

    preference.addEventListener("change", onPreferenceChange);
    return () => {
      animation?.cancel();
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, [pathname]);

  return <div ref={content} className="route-content">{children}</div>;
}
