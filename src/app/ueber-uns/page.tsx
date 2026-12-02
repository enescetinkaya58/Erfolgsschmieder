import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import AboutEmre from "@/components/AboutEmre";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Über uns",
  description: "Die Menschen hinter 360 Wealth & Performance: Gründer Enes Cetinkaya, Business Master Coach Jerome Deres und Steuerberaterin Jeannette Klüsener.",
  path: "/ueber-uns",
  image: "/bilder/buero.webp",
});

export default function UeberUns() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Über uns" title="Die Menschen hinter 360 Wealth & Performance" text="Erfahrene Unternehmer, Coach und Experten, vereint durch eine Mission: Ihren Erfolg." image="/bilder/buero.webp" alt="Heller Beratungsraum in einem Berliner Altbau mit Holztisch und grünen Stühlen" />
        <AboutEmre />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
