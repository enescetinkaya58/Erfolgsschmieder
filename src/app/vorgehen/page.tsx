import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { Heading, Schritte } from "@/components/Bausteine";
import { PRINZIPIEN, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Vorgehen",
  description: "So arbeiten wir: kostenloses Erstgespräch, individuelle Strategie und gemeinsame Umsetzung mit klaren Meilensteinen und regelmäßigen Check-ins.",
  path: "/vorgehen",
  image: "/bilder/vertrieb.webp",
});


export default function Vorgehen() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Vorgehen" title="Vom Gespräch zum Ergebnis" text="Drei klare Schritte, ohne Papierkram und ohne Verkaufsdruck." image="/bilder/vertrieb.webp" alt="Breite Treppe in einem modernen Gebäude, am Ende warmes Licht" />
        <section className="py-24 lg:py-32 bg-surface">
          <div className="wrap">
            <Heading label="Ablauf" title="In 3 Schritten zum Erfolg" />
            <div className="mt-14"><Schritte /></div>
          </div>
        </section>
        <section className="py-24 bg-white">
          <div className="wrap max-w-5xl">
            <Heading label="Haltung" title="Wie wir arbeiten" />
            <dl className="mt-12 grid md:grid-cols-3 gap-8">
              {PRINZIPIEN.map(([t, d]) => (
                <div key={t}>
                  <dt className="text-2xl text-brand">{t}</dt>
                  <dd className="mt-2 text-muted leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
