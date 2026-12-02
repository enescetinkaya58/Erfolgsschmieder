import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/Bausteine";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Kontakt",
  description: "Kontakt zur CTN Schmiede Berlin: Telefon 030 1210 8372, E-Mail oder direkt das kostenlose Erstgespräch sichern.",
  path: "/kontakt",
  image: "/bilder/fenster.webp",
});

export default function Kontakt() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE.url}/kontakt`, about: { "@id": `${SITE.url}/#organisation` } }} />
      <Nav />
      <main id="inhalt">
        <PageHero label="Kontakt" title="Sprechen wir miteinander" text="Der schnellste Weg ist unser kurzer Fragebogen. Sie können uns auch direkt anrufen oder schreiben." image="/bilder/fenster.webp" alt="Blick durch ein Altbaufenster auf Berliner Dächer und den Fernsehturm" />
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-12">
            <div className="rounded-2xl bg-surface p-8">
              <h2 className="font-serif text-2xl font-bold text-brand-dark">Kostenloses Erstgespräch</h2>
              <p className="mt-3 text-gray-600">Beantworten Sie wenige Fragen, danach melden wir uns bei Ihnen. Unverbindlich und kostenlos.</p>
              <div className="mt-6"><Button dark>Zum Fragebogen</Button></div>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-dark">Direkt erreichen</h2>
              <address className="mt-4 not-italic space-y-4 text-gray-700">
                <p><span className="block text-sm text-gray-600">Telefon</span><a className="font-semibold text-brand-dark underline underline-offset-4" href={SITE.telHref}>{SITE.tel}</a></p>
                <p><span className="block text-sm text-gray-600">E-Mail</span><a className="font-semibold text-brand-dark underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                <p><span className="block text-sm text-gray-600">Anschrift</span>{SITE.firma}<br />{SITE.strasse}<br />{SITE.plz} {SITE.ort}</p>
              </address>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
