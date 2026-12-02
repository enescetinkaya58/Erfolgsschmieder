import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { Heading } from "@/components/Bausteine";
import { InsightListe } from "@/components/InsightKarten";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Insights",
  description: `Fachbeiträge von ${SITE.name} zu Vermögen, Leistung, Führung und Entscheidungen. Sachlich, ohne Anlageberatung.`,
  path: "/insights",
  image: "/buero/loft-seite.webp",
});

export default function Insights() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Insights" title="Gedanken zu Vermögen, Leistung und Führung" text="Sachliche Fachbeiträge für Unternehmer. Allgemeine Information, keine Finanz- oder Anlageberatung." image="/buero/loft-seite.webp" alt="Blick entlang der Galerie eines Loft-Büros mit Stahlträgern und Holzdecke" />
        <section className="py-24 lg:py-32 bg-surface">
          <div className="wrap">
            <Heading label="Beiträge" title="Aktuelle Insights" text="Jeder Beitrag trägt einen Stand-Hinweis. Beiträge zum Thema Vermögen ersetzen keine individuelle Beratung." />
            <div className="mt-16"><InsightListe /></div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
