import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { Heading, Schritte } from "@/components/Bausteine";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Vorgehen",
  description: "So arbeiten wir: kostenloses Erstgespräch, individuelle Strategie, gemeinsame Umsetzung mit regelmäßigen Check-ins.",
  path: "/vorgehen",
  image: "/bilder/haende.webp",
});

const prinzipien = [
  ["Mit anpacken", "Wir übergeben keinen Bericht und verschwinden. Wir setzen gemeinsam mit Ihnen um."],
  ["Messbar", "Jedes Projekt hat klare Meilensteine, an denen Sie Fortschritt ablesen können."],
  ["Ohne Zwang", "Wir arbeiten projektbasiert. Ob daraus mehr wird, entscheiden Sie."],
];

export default function Vorgehen() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Vorgehen" title="Vom Gespräch zum Ergebnis" text="Drei klare Schritte, ohne Papierkram und ohne Verkaufsdruck." image="/bilder/haende.webp" alt="Hände eines Handwerkers schmieden glühenden Stahl auf dem Amboss" />
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Ablauf" title="In 3 Schritten zum Erfolg" />
            <div className="mt-14"><Schritte /></div>
          </div>
        </section>
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <Heading label="Haltung" title="Wie wir arbeiten" />
            <dl className="mt-12 grid md:grid-cols-3 gap-8">
              {prinzipien.map(([t, d]) => (
                <div key={t}>
                  <dt className="font-serif text-xl font-bold text-brand-dark">{t}</dt>
                  <dd className="mt-2 text-gray-600 leading-relaxed">{d}</dd>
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
