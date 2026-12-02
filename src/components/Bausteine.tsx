import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { BRANCHEN_KUNDEN, FAQS, LEISTUNGEN, SCHRITTE } from "@/lib/site";

export function Heading({
  label,
  title,
  text,
  center = true,
}: {
  label: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-brand font-semibold tracking-widest uppercase text-sm mb-3">{label}</p>
      <h2 className="font-serif text-3xl lg:text-5xl font-bold tracking-tight text-brand-dark">{title}</h2>
      {text && <p className="mt-4 text-lg text-gray-600">{text}</p>}
    </div>
  );
}

export function LeistungenGrid({ limit }: { limit?: number }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {LEISTUNGEN.slice(0, limit).map((l) => (
        <li key={l.slug}>
          <Link
            href={`/leistungen/${l.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-shadow"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={l.bild}
                alt={l.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-xl font-bold text-brand-dark">{l.titel}</h3>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">{l.kurz}</p>
              <p className="mt-4 text-sm font-semibold text-brand-dark">{l.ergebnis}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand group-hover:gap-3 transition-all">
                Mehr erfahren <ArrowRightIcon />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Schritte() {
  return (
    <ol className="grid md:grid-cols-3 gap-8">
      {SCHRITTE.map((s) => (
        <li key={s.nr} className="relative rounded-2xl bg-white border border-gray-100 p-8 shadow-sm">
          <span className="font-serif text-6xl font-bold text-accent-light" aria-hidden="true">{s.nr}</span>
          <h3 className="mt-2 text-xl font-bold text-brand-dark">{s.titel}</h3>
          <p className="mt-3 text-gray-600 leading-relaxed">{s.text}</p>
          <p className="mt-5 text-sm font-semibold text-brand">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqListe({ limit }: { limit?: number }) {
  return (
    <div className="max-w-3xl mx-auto divide-y divide-gray-200 border-y border-gray-200">
      {FAQS.slice(0, limit).map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-brand-dark [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Logos() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      {BRANCHEN_KUNDEN.map((p) => (
        <li key={p.name}>
          <Image src={p.logo} alt={p.name} width={160} height={70} className="object-contain h-14 w-auto" />
        </li>
      ))}
    </ul>
  );
}

export function Button({ href = "/funnel", children, dark = false }: { href?: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide uppercase rounded-full transition-all ${
        dark ? "text-white bg-accent hover:bg-accent-dark shadow-lg shadow-accent/25" : "text-brand-dark bg-white hover:bg-accent-light"
      }`}
    >
      {children}
      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
