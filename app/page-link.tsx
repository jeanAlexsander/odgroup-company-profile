"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate" | "replace"> & {
  href: string;
};

// The root layout survives navigation. Release the old snapshot when the new
// React tree commits, with a short deadline for uncached routes.
let pending: { path: string; finish: () => void } | undefined;

export function finishPageTurn(path: string) {
  if (pending?.path !== path) return false;
  pending.finish();
  return true;
}

export default function PageLink({ href, ...props }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <Link {...props} href={href} onNavigate={event => {
      if (!document.startViewTransition || href.includes("#") ||
          href.split("?")[0] === pathname || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      pending?.finish();
      const turn = { path:href, finish:() => {} };
      pending = turn;
      document.startViewTransition(() => {
        if (pending !== turn) return;
        return new Promise<void>(resolve => {
          const timeout = window.setTimeout(() => turn.finish(), 700);
          turn.finish = () => {
            clearTimeout(timeout);
            if (pending === turn) pending = undefined;
            resolve();
          };
          router.push(href, { scroll:props.scroll });
        });
      });
    }} />
  );
}
