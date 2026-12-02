import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import TeamFounder from "@/components/TeamFounder";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Team",
  description: `Die Partner hinter ${SITE.name}: E. Cetinkaya und Jerome Deres, Partner, Founder und CEO.`,
  path: "/ueber-uns",
  image: "/buero/loft-sofa.webp",
});

export default function UeberUns() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Team" title={`Die Menschen hinter ${SITE.name}`} text="Zwei Partner, eine Haltung: Ergebnisse statt Berichte." image="/buero/loft-sofa.webp" alt="Sitzbereich und Galerie in einem Loft-Büro mit Stahlträgern und Holzdecke" />
        <TeamFounder />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
