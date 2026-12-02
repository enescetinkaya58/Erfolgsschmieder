import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { FaqListe } from "@/components/Bausteine";
import { FAQS, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Häufige Fragen",
  description: "Antworten auf die häufigsten Fragen zum kostenlosen Erstgespräch, zum Vorgehen und zur Zusammenarbeit mit 360 Wealth & Performance.",
  path: "/faq",
  image: "/bilder/fenster.webp",
});

export default function Faq() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <Nav />
      <main id="inhalt">
        <PageHero label="FAQ" title="Noch unsicher? Das ist normal." text="Hier finden Sie Antworten auf die häufigsten Fragen." image="/bilder/fenster.webp" alt="Blick durch ein Altbaufenster auf Berliner Dächer und den Fernsehturm" />
        <section className="py-24 lg:py-32 bg-white"><div className="px-6"><FaqListe /></div></section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
