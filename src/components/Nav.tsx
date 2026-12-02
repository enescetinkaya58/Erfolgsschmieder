"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { NAV, SITE } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:rounded"
      >
        Zum Inhalt springen
      </a>
      <nav aria-label="Hauptnavigation" className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" aria-label="CTN Schmiede Startseite" onClick={close}>
            <BrandLogo variant="dark" height={48} />
          </Link>

          <ul className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm font-medium text-gray-700 hover:text-brand transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-5">
            <a href={SITE.telHref} className="text-sm font-medium text-gray-700 hover:text-brand">
              {SITE.tel}
            </a>
            <Link
              href="/funnel"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-full transition-all shadow-md shadow-accent/20"
            >
              Kostenloses Erstgespräch
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 -mr-2 text-brand-dark"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobilmenue"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobilmenue" className="lg:hidden bg-white border-t border-gray-100 px-6 pb-6 pt-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close} className="block py-3.5 text-lg font-medium text-brand-dark border-b border-gray-100">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={SITE.telHref} className="block py-3.5 text-gray-700">{SITE.tel}</a>
          <Link
            href="/funnel"
            onClick={close}
            className="mt-2 block text-center px-6 py-3.5 text-sm font-semibold text-white bg-accent rounded-full"
          >
            Kostenloses Erstgespräch
          </Link>
        </div>
      )}
    </header>
  );
}
