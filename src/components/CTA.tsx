import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { SITE } from "@/lib/site";

const benefits = [
  "Kostenlose und unverbindliche Erstanalyse",
  "Persönlicher Ansprechpartner, kein Callcenter",
  "Konkrete Handlungsempfehlungen",
  "Beratung aus Berlin, deutschlandweit",
];

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark py-20 lg:py-28">
      <Image src="/bilder/glut.webp" alt="" fill sizes="100vw" className="object-cover -z-10 opacity-70" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl lg:text-5xl font-bold text-white leading-tight">
          Bereit, Ihr Unternehmen auf das nächste Level zu bringen?
        </h2>
        <p className="mt-6 text-lg text-gray-100 max-w-2xl mx-auto">
          Lassen Sie uns in einem kostenlosen Erstgespräch herausfinden, welche Hebel Ihr Unternehmen nach vorne bringen.
        </p>
        <ul className="mt-8 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 text-gray-100">
              <span className="shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center">
                <CheckIcon />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <Link
          href="/funnel"
          className="group mt-10 inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide uppercase text-brand-dark bg-white hover:bg-accent-light rounded-full transition-all"
        >
          Kostenloses Erstgespräch sichern
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="mt-6 text-sm text-gray-200">
          Oder direkt anrufen: <a href={SITE.telHref} className="underline underline-offset-4 text-white">{SITE.tel}</a>
        </p>
      </div>
    </section>
  );
}
