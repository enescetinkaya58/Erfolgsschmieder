import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Problem from "@/components/Problem";
import { Button, FaqListe, Heading, LeistungenGrid, Logos, Schritte } from "@/components/Bausteine";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "CTN Schmiede Berlin – Unternehmensberatung für den Mittelstand",
  description:
    "Ihr Unternehmen wächst nicht mehr? Strategie, Vertrieb, Prozesse und Coaching aus Berlin. Jetzt kostenloses Erstgespräch sichern.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <section className="relative isolate overflow-hidden bg-brand-dark pt-20">
          <Image src="/bilder/hero.webp" alt="Berliner Skyline mit Fernsehturm im Abendlicht, am Horizont ein Glühen wie in einer Schmiede" fill priority sizes="100vw" className="object-cover -z-10" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-brand-dark/10" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-40">
            <p className="text-accent-light font-semibold tracking-widest uppercase text-sm mb-5">CTN Schmiede Berlin</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight max-w-3xl">
              Ihr Unternehmen wächst nicht mehr?
            </h1>
            <p className="mt-7 text-lg lg:text-xl text-gray-100 max-w-xl leading-relaxed">
              In einem kostenlosen Erstgespräch zeigen wir Ihnen, welche <strong className="text-white">3 Hebel</strong> Ihr Unternehmen nach vorne bringen. Ohne mehr zu arbeiten, sondern smarter.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
              <Button dark>Kostenloses Erstgespräch sichern</Button>
              <Link href="/leistungen" className="text-white font-semibold underline underline-offset-4 px-2 py-2">Leistungen ansehen</Link>
            </div>
            <p className="mt-5 text-sm text-gray-200">Unverbindlich · Kostenlos · Dauert nur 15 Minuten</p>
          </div>
        </section>

        <section className="py-14 bg-white" aria-label="Kunden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="text-center text-sm uppercase tracking-widest text-gray-600 mb-8">Vertrauen von Hasir, Emsal und mehr</p>
            <Logos />
          </div>
        </section>

        <Problem />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Leistungen" title="Wo wir Ihr Unternehmen voranbringen" text="Sechs Felder, ein Ansprechpartner. Alles ausgerichtet auf messbare Ergebnisse." />
            <div className="mt-14"><LeistungenGrid /></div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Vorgehen" title="In 3 Schritten zum Erfolg" text="Kein komplizierter Prozess. Kein Papierkram. Einfach anfangen." />
            <div className="mt-14"><Schritte /></div>
            <div className="mt-12 text-center"><Button dark>Jetzt Schritt 1 machen</Button></div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/bilder/gruender.webp" alt="Enes Cetinkaya, Gründer und Geschäftsführer der CTN Schmiede" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <p className="text-brand font-semibold tracking-widest uppercase text-sm mb-3">Über uns</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-brand-dark">Berater, die mit anpacken</h2>
              <p className="mt-5 text-gray-600 leading-relaxed">
                Seit 2017 ist Enes Cetinkaya als Unternehmer in Berlin aktiv. Er kennt die Hürden aus eigener Erfahrung und begleitet Unternehmer gemeinsam mit einem Team aus Strategieberatern, Coach und Steuerberaterin.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">Persönlich, direkt und auf Augenhöhe: nicht Berichte, sondern Ergebnisse.</p>
              <Link href="/ueber-uns" className="mt-7 inline-block font-semibold text-brand underline underline-offset-4">Das Team kennenlernen</Link>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Häufige Fragen" title="Noch unsicher? Das ist normal." />
            <div className="mt-12"><FaqListe limit={4} /></div>
            <p className="mt-8 text-center"><Link href="/faq" className="font-semibold text-brand underline underline-offset-4">Alle Fragen ansehen</Link></p>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
