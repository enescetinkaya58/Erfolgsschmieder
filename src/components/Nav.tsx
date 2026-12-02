"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { NAV, SITE } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-line">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:rounded"
      >
        Zum Inhalt springen
      </a>
      <nav aria-label="Hauptnavigation" className="wrap">
        <div className="flex items-center justify-between h-[4.5rem]">
          <Link href="/" aria-label={`${SITE.name} Startseite`} onClick={close}>
            <BrandLogo variant="dark" height={44} priority />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[0.95rem] font-medium text-ink hover:text-accent-ink transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-6">
            <a href={SITE.telHref} className="hidden xl:block text-[0.95rem] font-medium text-muted hover:text-ink">
              {SITE.tel}
            </a>
            <Link
              href="/funnel"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-light rounded-md transition-colors"
            >
              Erstgespräch
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 -mr-2 text-brand"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobilmenue"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobilmenue" className="lg:hidden bg-white border-t border-line px-6 pb-6 pt-2 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close} className="block py-3.5 serif text-2xl text-brand border-b border-line">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={SITE.telHref} className="block py-3.5 text-muted">{SITE.tel}</a>
          <Link
            href="/funnel"
            onClick={close}
            className="mt-2 block text-center px-6 py-3.5 text-sm font-semibold text-white bg-brand rounded-md"
          >
            Kostenloses Erstgespräch
          </Link>
        </div>
      )}
    </header>
  );
}
