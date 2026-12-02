import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/Bausteine";
import { SITE, adresseZeilen, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Kontakt",
  description: "Kontakt zu 360 Wealth & Performance, Berlin: Telefon 030 7095 7015, E-Mail oder direkt das kostenlose Erstgespräch sichern.",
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
        <section className="py-24 bg-white">
          <div className="wrap max-w-5xl grid md:grid-cols-2 gap-12">
            <div className="rounded-lg bg-surface p-8">
              <h2 className="text-3xl text-brand">Kostenloses Erstgespräch</h2>
              <p className="mt-3 text-muted">Beantworten Sie wenige Fragen, danach melden wir uns bei Ihnen. Unverbindlich und kostenlos.</p>
              <div className="mt-6"><Button dark>Zum Fragebogen</Button></div>
            </div>
            <div>
              <h2 className="text-3xl text-brand">Direkt erreichen</h2>
              <address className="mt-4 not-italic space-y-4 text-ink">
                <p><span className="block text-sm text-muted">Telefon</span><a className="font-semibold text-brand underline underline-offset-4" href={SITE.telHref}>{SITE.tel}</a></p>
                <p><span className="block text-sm text-muted">E-Mail</span><a className="font-semibold text-brand underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                <p><span className="block text-sm text-muted">Anschrift</span>{adresseZeilen().map((z, i) => (<span key={i}>{z}<br /></span>))}</p>
              </address>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
