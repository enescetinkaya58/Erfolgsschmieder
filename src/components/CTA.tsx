import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";
import Orbit from "./Orbit";
import { SITE } from "@/lib/site";

const benefits = [
  "Kostenlose und unverbindliche Erstanalyse",
  "Persönlicher Ansprechpartner, kein Callcenter",
  "Konkrete Handlungsempfehlungen",
  "Beratung aus Berlin, deutschlandweit",
];

export default function CTA() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-brand-dark py-24 lg:py-32">
      <Orbit className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[56rem] max-w-none" />
      <div className="wrap max-w-4xl text-center reveal">
        <h2 className="text-4xl lg:text-5xl text-white leading-tight">
          Bereit für den nächsten Schritt Ihres Unternehmens?
        </h2>
        <p className="mt-6 text-lg text-soft max-w-2xl mx-auto">
          Lassen Sie uns in einem kostenlosen Erstgespräch herausfinden, welche Hebel Ihr Unternehmen nach vorne bringen.
        </p>
        <ul className="mt-9 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 text-soft">
              <span className="shrink-0 w-6 h-6 rounded-full border border-accent-light text-accent-light flex items-center justify-center">
                <CheckIcon />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <Link
          href="/funnel"
          className="group mt-11 inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide text-brand-dark bg-accent-light hover:bg-white rounded-md transition-colors"
        >
          Kostenloses Erstgespräch sichern
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="mt-6 text-sm text-soft">
          Oder direkt anrufen: <a href={SITE.telHref} className="underline underline-offset-4 text-white">{SITE.tel}</a>
        </p>
      </div>
    </section>
  );
}
