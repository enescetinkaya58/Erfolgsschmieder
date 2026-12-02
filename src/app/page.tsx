import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Problem from "@/components/Problem";
import Orbit from "@/components/Orbit";
import { Button, FaqListe, Heading, LeistungenGrid, Logos, Schritte } from "@/components/Bausteine";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: `${SITE.name} – Beratung für Unternehmer und Mittelstand`,
  description:
    "Ihr Unternehmen wächst nicht mehr? Strategie, Vertrieb, Prozesse und Coaching aus Berlin. Jetzt kostenloses Erstgespräch sichern.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <section className="on-dark relative isolate overflow-hidden bg-brand-dark pt-[4.5rem]">
          <Image src="/bilder/hero.webp" alt="Berliner Skyline mit Fernsehturm im Abendlicht" fill priority sizes="100vw" className="object-cover -z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/20" />
          <Orbit className="absolute -right-48 -top-32 -z-10 w-[48rem] hidden lg:block" />
          <div className="wrap py-28 lg:py-44">
            <p className="eyebrow rise">{SITE.name}</p>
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

        <section className="py-24 lg:py-32 bg-surface">
          <div className="wrap grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image src="/bilder/gruender.webp" alt={`Enes Cetinkaya, Gründer und Geschäftsführer von ${SITE.name}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
            </div>
            <div className="reveal">
              <p className="eyebrow">Über uns</p>
              <h2 className="mt-4 text-4xl lg:text-5xl text-brand leading-tight">Berater, die mit anpacken</h2>
              <p className="mt-6 text-muted leading-relaxed">
                Seit 2017 ist Enes Cetinkaya als Unternehmer in Berlin aktiv. Er kennt die Hürden aus eigener Erfahrung und begleitet Unternehmer gemeinsam mit einem Team aus Strategieberatern, Coach und Steuerberaterin.
              </p>
              <p className="mt-4 text-muted leading-relaxed">Persönlich, direkt und auf Augenhöhe: nicht Berichte, sondern Ergebnisse.</p>
              <Link href="/ueber-uns" className="mt-8 inline-block font-semibold text-brand underline underline-offset-4 decoration-accent">Das Team kennenlernen</Link>
            </div>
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
