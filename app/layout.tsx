import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./styles.css";
import { CursorEffects } from "./cursor";
import { Effects } from "./effects";
import { RouteMotion } from "./route-motion";
import { ScrollProgress } from "./scroll-progress";
import { SiteFooter } from "./site-footer";
import { SiteNavigation } from "./site-navigation";

export const metadata = {
  title: {
    default: "Oemah Daun Groups — Company Profile",
    template: "%s — Oemah Daun Groups",
  },
  description:
    "Company profile Oemah Daun Groups: Nava Hotel, Ayam Goreng Oemah Wangi, Oemah Daun Cafe & Resto, Table Nine Resto, dan Multy Celuler.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Effects />
        <CursorEffects />
        <ScrollProgress />
        <SiteNavigation />
        <RouteMotion>{children}</RouteMotion>
        <SiteFooter />
      </body>
    </html>
  );
}
