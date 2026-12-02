import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { LEISTUNGEN, NAV, SITE, adresseZeilen } from "@/lib/site";

const h = "font-sans text-xs font-semibold uppercase tracking-[0.16em] text-accent-light mb-5";
const lk = "hover:text-white underline-offset-4 hover:underline";

export default function Footer() {
  return (
    <footer className="on-dark bg-brand-dark text-soft border-t border-white/10">
      <div className="wrap py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo variant="light" height={44} />
            <p className="mt-6 text-[0.95rem] leading-relaxed max-w-xs">
              360°-Beratung für den deutschen Mittelstand, aus Berlin.
            </p>
          </div>
          <div>
            <h2 className={h}>Leistungen</h2>
            <ul className="space-y-2.5 text-[0.95rem]">
              {LEISTUNGEN.map((l) => (
                <li key={l.slug}><Link href={`/leistungen/${l.slug}`} className={lk}>{l.titel}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h}>Seiten</h2>
            <ul className="space-y-2.5 text-[0.95rem]">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className={lk}>{n.label}</Link></li>
              ))}
              <li><Link href="/faq" className={lk}>FAQ</Link></li>
              <li><Link href="/funnel" className={lk}>Erstgespräch sichern</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={h}>Kontakt</h2>
            <address className="not-italic text-[0.95rem] space-y-3">
              <p>{adresseZeilen().map((z, i) => (<span key={i}>{z}<br /></span>))}</p>
              <p><a href={SITE.telHref} className="hover:text-white">Tel: {SITE.tel}</a></p>
              <p><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></p>
            </address>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-white/15 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs">
          <p>© {new Date().getFullYear()} {SITE.firma} (bisher: {SITE.bisher}). Alle Rechte vorbehalten.</p>
          <p>Stadt- und Leistungsbilder sind KI-generierte Illustrationen. Fotos der Büroräume sind eigene Aufnahmen.</p>
          <p className="flex gap-5">
            <Link href="/impressum" className="hover:text-white">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-white">Datenschutz</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
