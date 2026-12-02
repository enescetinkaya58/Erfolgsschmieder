import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { LEISTUNGEN, NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo variant="light" height={48} />
            <p className="mt-5 text-sm leading-relaxed text-gray-300 max-w-xs">
              360°-Unternehmensberatung für den deutschen Mittelstand, aus Berlin.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">Leistungen</h2>
            <ul className="space-y-2.5 text-sm">
              {LEISTUNGEN.map((l) => (
                <li key={l.slug}>
                  <Link href={`/leistungen/${l.slug}`} className="hover:text-white underline-offset-4 hover:underline">{l.titel}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">Seiten</h2>
            <ul className="space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-white underline-offset-4 hover:underline">{n.label}</Link></li>
              ))}
              <li><Link href="/funnel" className="hover:text-white underline-offset-4 hover:underline">Erstgespräch sichern</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">Kontakt</h2>
            <address className="not-italic text-sm space-y-2.5">
              <p>{SITE.firma}<br />{SITE.strasse}<br />{SITE.plz} {SITE.ort}</p>
              <p><a href={SITE.telHref} className="hover:text-white">Tel: {SITE.tel}</a></p>
              <p><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></p>
            </address>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-gray-300">
          <p>© {new Date().getFullYear()} CTN Schmiede Berlin. Alle Rechte vorbehalten.</p>
          <p>Die Bilder auf dieser Seite sind KI-generierte Illustrationen.</p>
          <p className="flex gap-5">
            <Link href="/impressum" className="hover:text-white">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-white">Datenschutz</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
