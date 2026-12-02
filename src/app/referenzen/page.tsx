import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Referenzen from "@/components/Referenzen";
import { Fallstudien } from "@/components/Fallstudie";
import { Heading, Logos } from "@/components/Bausteine";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Referenzen und Ergebnisse",
  description: `Unternehmen, mit denen wir zusammenarbeiten, Stimmen aus der Zusammenarbeit und Fallstudien von ${SITE.name}.`,
  path: "/referenzen",
  image: "/buero/loft-halle.webp",
});

export default function ReferenzenSeite() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Referenzen und Ergebnisse" title="Ergebnisse statt Versprechen" text="Einige der Unternehmen, mit denen wir arbeiten, und wie wir Projekte dokumentieren." image="/buero/loft-halle.webp" alt="Weite Büro-Halle mit Stahlträgern, Holzdecke, Galerie und ovalem Besprechungstisch" />
        <section className="py-24 bg-white">
          <div className="wrap">
            <Heading label="Kunden" title="Unternehmen, mit denen wir arbeiten" />
            <div className="mt-12"><Logos /></div>
          </div>
        </section>
        <Referenzen />
        <section className="py-24 lg:py-32 bg-white">
          <div className="wrap">
            <Heading label="Fallstudien" title="Vom Ausgangspunkt zum Ergebnis" text="Jede Fallstudie folgt demselben Aufbau, damit Sie Vorgehen und Wirkung nachvollziehen können." />
            <div className="mt-14"><Fallstudien /></div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
