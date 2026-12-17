import Link from "next/link";
import { entities } from "./brands/data";

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <Link className="footer-cta" href="/contact">
        Mari berkenalan <span>→</span>
        <br />
        dengan kami.
      </Link>
      <div className="footer-grid">
        <div>
          <div className="footer-brand">Oemah Daun Groups</div>
          <p>
            Kelompok usaha yang tumbuh dari Banyumas, membangun pengalaman
            hospitality, kuliner, dan ritel yang dekat dengan keseharian
            masyarakat.
          </p>
        </div>
        <div>
          <h3>Entitas</h3>
          <ul>
            {entities.map((entity) => (
              <li key={entity.slug}>
                <Link href={`/brands/${entity.slug}`}>{entity.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Kontak grup</h3>
          <p>
            Purwokerto, Jawa Tengah
            <br />
            <a href="mailto:halo@oemahdaungroups.com">
              halo@oemahdaungroups.com
            </a>
          </p>
          <p style={{ marginTop: 14 }}>
            <Link href="/about">Tentang kami</Link>
            <br />
            <Link href="/brands">Lihat semua entitas</Link>
          </p>
        </div>
      </div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} Oemah Daun Groups</span>
        <span>Foto ilustrasi: Pexels</span>
        <span>Dibangun di Purwokerto</span>
        <a href="#top">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
