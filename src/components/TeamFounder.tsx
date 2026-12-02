import Image from "next/image";
import { CheckIcon } from "./icons";
import { Heading } from "./Bausteine";
import { PERSONEN, SITE } from "@/lib/site";

export default function TeamFounder() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-surface">
      <div className="wrap">
        <Heading
          label="Partner und Founder"
          title={`Die Menschen hinter ${SITE.name}`}
          text="Zwei Partner, die gemeinsam Verantwortung tragen: persönlich erreichbar, direkt und auf Augenhöhe."
        />

        <div className="mt-20 space-y-24">
          {PERSONEN.map((p, i) => (
            <article key={p.name} className="reveal grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className={`relative aspect-[4/5] rounded-lg overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={p.bild} alt={p.alt} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div>
                <p className="eyebrow">{p.rolle}</p>
                <h2 className="mt-4 text-4xl lg:text-5xl text-brand leading-tight">{p.name}</h2>
                <p className="mt-3 text-accent-ink font-medium">{SITE.name}</p>
                <div className="mt-7 space-y-4 text-muted leading-relaxed">
                  {p.text.map((t) => (<p key={t}>{t}</p>))}
                </div>
                <ul className="mt-8 space-y-3">
                  {p.felder.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full border border-accent text-accent-ink flex items-center justify-center shrink-0 mt-0.5"><CheckIcon className="w-3 h-3" /></span>
                      <span className="text-[0.95rem] text-ink">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
