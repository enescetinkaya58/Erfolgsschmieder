import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { Heading, LeistungenGrid } from "@/components/Bausteine";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Leistungen",
  description: "Strategieberatung, Vertrieb, Prozesse, Existenzgründung, Coaching sowie Solar, Versicherung und Immobilien: die Leistungen der CTN Schmiede Berlin.",
  path: "/leistungen",
  image: "/bilder/strategie.webp",
});

export default function Leistungen() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Leistungen" title="Beratung aus einer Hand" text="Von der Strategie bis zur Umsetzung. Wählen Sie das Feld, das Sie gerade am meisten bremst." image="/bilder/strategie.webp" alt="Schreibtisch mit Roadmap-Skizze, Kompass und grüner Lampe" />
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Sechs Felder" title="Was wir für Sie tun" text="Nicht sicher, was zu Ihnen passt? Das klären wir im kostenlosen Erstgespräch." />
            <div className="mt-14"><LeistungenGrid /></div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
