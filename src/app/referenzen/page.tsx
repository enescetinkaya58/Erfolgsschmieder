import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Referenzen from "@/components/Referenzen";
import { Heading, Logos } from "@/components/Bausteine";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Referenzen",
  description: `Referenzen von ${SITE.name}: ausgewählte Kundenlogos und eine Kundenstimme aus dem Solar-Bereich.`,
  path: "/referenzen",
  image: "/buero/loft-halle.webp",
});

export default function ReferenzenSeite() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Referenzen" title="Ergebnisse statt Versprechen" text="Ausgewählte Kunden und eine Stimme aus dem Solar-Bereich." image="/buero/loft-halle.webp" alt="Weite Büro-Halle mit Stahlträgern, Holzdecke, Galerie und ovalem Besprechungstisch" />
        <section className="py-24 bg-white">
          <div className="wrap">
            <Heading label="Kunden" title="Ausgewählte Kunden" />
            <div className="mt-12"><Logos /></div>
          </div>
        </section>
        <Referenzen />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
