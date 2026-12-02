import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { BRANCHEN_KUNDEN, FAQS, LEISTUNGEN, SCHRITTE } from "@/lib/site";

export function Heading({
  label,
  title,
  text,
  center = true,
  light = false,
}: {
  label: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`reveal max-w-3xl ${center ? "mx-auto text-center" : ""} ${light ? "on-dark" : ""}`}>
      <p className="eyebrow">{label}</p>
      <h2 className={`mt-4 text-4xl lg:text-5xl leading-[1.1] ${light ? "text-white" : "text-brand"}`}>{title}</h2>
      {text && <p className={`mt-5 text-lg ${light ? "text-soft" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

export function LeistungenGrid({ limit }: { limit?: number }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {LEISTUNGEN.slice(0, limit).map((l) => (
        <li key={l.slug} className="reveal">
          <Link
            href={`/leistungen/${l.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-lg bg-white border border-line hover:border-accent transition-colors"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={l.bild}
                alt={l.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="text-2xl text-brand leading-snug">{l.titel}</h3>
              <p className="mt-3 text-muted text-[0.95rem] leading-relaxed flex-1">{l.kurz}</p>
              <p className="mt-5 pt-4 border-t border-line text-sm font-semibold text-accent-ink">{l.ergebnis}</p>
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
    <ol className="grid md:grid-cols-3 gap-7">
      {SCHRITTE.map((s) => (
        <li key={s.nr} className="reveal relative rounded-lg bg-white border border-line p-8 lg:p-9">
          <span className="serif text-6xl text-accent leading-none" aria-hidden="true">{s.nr}</span>
          <h3 className="mt-5 text-2xl text-brand">{s.titel}</h3>
          <p className="mt-3 text-muted leading-relaxed">{s.text}</p>
          <p className="mt-6 pt-4 border-t border-line text-sm font-semibold text-accent-ink">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqListe({ limit }: { limit?: number }) {
  return (
    <div className="max-w-3xl mx-auto divide-y divide-line border-y border-line">
      {FAQS.slice(0, limit).map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 serif text-xl lg:text-2xl text-brand [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg className="w-5 h-5 shrink-0 text-accent-ink transition-transform group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <p className="mt-4 text-muted leading-relaxed">{f.a}</p>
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
          <Image src={p.logo} alt={p.name} width={160} height={70} className="object-contain h-12 w-auto" />
        </li>
      ))}
    </ul>
  );
}

export function Button({ href = "/funnel", children, dark = false }: { href?: string; children: React.ReactNode; dark?: boolean }) {
  // dark = Button auf dunklem Grund (helle Fläche), sonst grüne Fläche auf hellem Grund
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide rounded-md transition-colors ${
        dark ? "text-brand-dark bg-accent-light hover:bg-white" : "text-white bg-brand hover:bg-brand-light"
      }`}
    >
      {children}
      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
