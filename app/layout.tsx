import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./styles.css";
import "./motion.css";
import "./footer.css";
import { RouteMotion } from "./route-motion";
import { SiteNavigation } from "./site-navigation";

export const metadata = {
  title: {
    default: "Home — Humaan • Local motion study",
    template: "%s — Humaan • Local motion study",
  },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="intro-curtain" aria-hidden="true">
          <div className="intro-mark">
            <span className="intro-leaf">✳</span>
            <span>Oemah Daun Groups</span>
          </div>
        </div>
        <SiteNavigation />
        <RouteMotion>{children}</RouteMotion>
      </body>
    </html>
  );
}
