import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Problem from "@/components/Problem";
import Orbit from "@/components/Orbit";
import Referenzen from "@/components/Referenzen";
import { InsightListe } from "@/components/InsightKarten";
import { Button, FaqListe, Heading, LeistungenGrid, Logos, Schritte } from "@/components/Bausteine";
import { PERSONEN, PRINZIPIEN, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: `${SITE.name} | Beratung & Coaching Berlin`,
  absolute: true,
  description:
    "Unternehmensberatung und Coaching in Berlin für den Mittelstand: Strategie, Vertrieb, Prozesse und Führung. Jetzt kostenloses Erstgespräch sichern.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <section className="on-dark relative isolate overflow-hidden bg-brand-dark pt-[4.5rem]">
          <Image src="/buero/loft-halle.webp" alt="Weite Büro-Halle mit Stahlträgern, Holzdecke, Galerie und ovalem Besprechungstisch" fill preload fetchPriority="high" sizes="100vw" className="object-cover -z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-brand-dark/25" />
          <Orbit className="absolute -right-48 -top-32 -z-10 w-[48rem] hidden lg:block" />
          <div className="wrap py-28 lg:py-44">
            <p className="eyebrow rise">Unternehmensberatung und Coaching in Berlin</p>
            <h1 className="rise rise-2 mt-6 text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] max-w-3xl">
              Ihr Unternehmen wächst nicht mehr?
            </h1>
            <p className="rise rise-3 mt-8 text-lg lg:text-xl text-soft max-w-xl leading-relaxed">
              In einem kostenlosen Erstgespräch zeigen wir Ihnen, welche <strong className="text-white font-semibold">3 Hebel</strong> Ihr Unternehmen nach vorne bringen. Ohne mehr zu arbeiten, sondern smarter.
            </p>
            <div className="rise rise-4 mt-11 flex flex-col sm:flex-row gap-5 sm:items-center">
              <Button dark>Kostenloses Erstgespräch sichern</Button>
              <Link href="/leistungen" className="text-white font-semibold underline underline-offset-4 decoration-accent-light px-2 py-2">Leistungen ansehen</Link>
            </div>
            <p className="rise rise-4 mt-6 text-sm text-soft">Unverbindlich · Kostenlos · Dauert nur 15 Minuten</p>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-line" aria-label="Kunden">
          <div className="wrap">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-9">Vertrauen von Hasir, Emsal und mehr</p>
            <Logos />
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-white">
          <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="reveal lg:col-span-5">
              <p className="eyebrow">Haltung</p>
              <h2 className="mt-4 text-4xl lg:text-5xl text-brand leading-[1.1]">Beratung, die in Ihren Zahlen ankommt</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="reveal serif text-2xl lg:text-3xl text-ink leading-snug">Unternehmer brauchen keine Berichte, die in der Schublade verschwinden, sondern jemanden, der mit anpackt und Ergebnisse liefert.</p>
              <dl className="mt-10 grid sm:grid-cols-3 gap-8">
                {PRINZIPIEN.map(([t, d]) => (
                  <div key={t} className="reveal border-t border-accent pt-4">
                    <dt className="serif text-2xl text-brand">{t}</dt>
                    <dd className="mt-2 text-[0.95rem] text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Problem />

        <section className="py-24 lg:py-32 bg-surface">
          <div className="wrap">
            <Heading label="Leistungen" title="Wo wir Ihr Unternehmen voranbringen" text="Sechs Felder, ein Ansprechpartner. Alles ausgerichtet auf messbare Ergebnisse." />
            <div className="mt-16"><LeistungenGrid /></div>
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-white">
          <div className="wrap">
            <Heading label="Vorgehen" title="In 3 Schritten zum Erfolg" text="Kein komplizierter Prozess. Kein Papierkram. Einfach anfangen." />
            <div className="mt-16"><Schritte /></div>
            <div className="mt-14 text-center"><Button>Jetzt Schritt 1 machen</Button></div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden on-dark" aria-label="Unsere Räume">
          <Image src="/buero/loft-sofa.webp" alt="Sitzbereich und Galerie in einem Loft-Büro mit Stahlträgern und Holzdecke" width={1440} height={810} sizes="100vw" className="w-full h-[26rem] lg:h-[34rem] object-cover -z-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 wrap pb-10 lg:pb-14">
            <p className="reveal serif text-3xl lg:text-4xl text-white max-w-2xl leading-tight">Beratung in Berlin-Reinickendorf. Termine nach Vereinbarung.</p>
          </div>
        </section>

        <Referenzen />

        <section className="py-24 lg:py-32 bg-white">
          <div className="wrap">
            <Heading label="Team" title="Zwei Partner, die Verantwortung tragen" />
            <ul className="mt-16 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {PERSONEN.map((p) => (
                <li key={p.name} className="reveal rounded-lg overflow-hidden border border-line bg-white">
                  <div className="relative aspect-[4/3]"><Image src={p.bild} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" /></div>
                  <div className="p-7">
                    <h3 className="text-2xl text-brand">{p.name}</h3>
                    <p className="text-sm font-medium text-accent-ink mt-1">{p.rolle}</p>
                    <p className="mt-3 text-[0.95rem] text-muted">{p.kurz}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center"><Link href="/ueber-uns" className="font-semibold text-brand underline underline-offset-4 decoration-accent">Das Team kennenlernen</Link></p>
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-surface">
          <div className="wrap">
            <Heading label="Insights" title="Gedanken zu Vermögen, Leistung und Führung" text="Sachliche Fachbeiträge, keine Anlageberatung." />
            <div className="mt-14"><InsightListe limit={3} /></div>
            <p className="mt-10 text-center"><Link href="/insights" className="font-semibold text-brand underline underline-offset-4 decoration-accent">Alle Insights</Link></p>
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-white">
          <div className="wrap">
            <Heading label="Häufige Fragen" title="Noch unsicher? Das ist normal." />
            <div className="mt-14"><FaqListe limit={4} /></div>
            <p className="mt-10 text-center"><Link href="/faq" className="font-semibold text-brand underline underline-offset-4 decoration-accent">Alle Fragen ansehen</Link></p>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
