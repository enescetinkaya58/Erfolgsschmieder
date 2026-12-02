import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Referenzen from "@/components/Referenzen";
import { Heading, Logos } from "@/components/Bausteine";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Referenzen",
  description: "Unternehmen, mit denen wir zusammenarbeiten, und was sie über die Zusammenarbeit mit der CTN Schmiede sagen.",
  path: "/referenzen",
  image: "/bilder/barren.webp",
});

export default function ReferenzenSeite() {
  return (
    <>
      <Nav />
      <main id="inhalt">
        <PageHero label="Referenzen" title="Ergebnisse statt Versprechen" text="Einige der Unternehmen, mit denen wir arbeiten." image="/bilder/barren.webp" alt="Gestapelte Kupferbarren auf grünem Untergrund als Sinnbild für solide Ergebnisse" />
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Heading label="Kunden" title="Unternehmen, die uns vertrauen" />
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
