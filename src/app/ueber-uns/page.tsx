import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import TeamFounder from "@/components/TeamFounder";
import JsonLd from "@/components/JsonLd";
import { FOTOS_FREIGEGEBEN, PERSONEN, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Team",
  description: `Die Partner hinter ${SITE.name}: E. Cetinkaya und Jerome Deres, Partner, Founder und CEO. Persönliche Beratung und Coaching aus Berlin.`,
  path: "/ueber-uns",
  image: "/buero/loft-sofa.webp",
});

export default function UeberUns() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE.url}/ueber-uns`,
          mainEntity: PERSONEN.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.rolle, ...(FOTOS_FREIGEGEBEN ? { image: `${SITE.url}${p.bild}` } : {}), description: p.kurz, worksFor: { "@id": `${SITE.url}/#organisation` } })),
        }}
      />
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
