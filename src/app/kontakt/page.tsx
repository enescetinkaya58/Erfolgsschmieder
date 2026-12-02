import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/Bausteine";
import { SITE, adresseZeilen, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Kontakt und Anfahrt",
  description: `Kontakt zu ${SITE.name}, ${SITE.strasse}, ${SITE.plz} ${SITE.ort}: Telefon ${SITE.tel}, E-Mail oder direkt das kostenlose Erstgespräch sichern.`,
  path: "/kontakt",
  image: "/buero/loft-seite.webp",
});

const karte = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${SITE.strasse}, ${SITE.plz} ${SITE.ort}`)}`;

export default function Kontakt() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE.url}/kontakt`, about: { "@id": `${SITE.url}/#organisation` } }} />
      <Nav />
      <main id="inhalt">
        <PageHero label="Kontakt" title="Sprechen wir miteinander" text="Der schnellste Weg ist unser kurzer Fragebogen. Sie können uns auch direkt anrufen oder schreiben." image="/buero/loft-seite.webp" alt="Blick entlang der Galerie eines Loft-Büros mit Stahlträgern und Holzdecke" />
        <section className="py-24 bg-white">
          <div className="wrap max-w-5xl grid md:grid-cols-2 gap-12">
            <div className="reveal rounded-lg bg-surface border border-line p-8 lg:p-10">
              <h2 className="text-3xl text-brand">Kostenloses Erstgespräch</h2>
              <p className="mt-3 text-muted">Beantworten Sie wenige Fragen, danach melden wir uns bei Ihnen. Unverbindlich und kostenlos.</p>
              <div className="mt-6"><Button>Zum Fragebogen</Button></div>
            </div>
            <div className="reveal">
              <h2 className="text-3xl text-brand">Direkt erreichen</h2>
              <address className="mt-5 not-italic space-y-4 text-ink">
                <p><span className="block text-sm text-muted">Telefon</span><a className="font-semibold text-brand underline underline-offset-4" href={SITE.telHref}>{SITE.tel}</a></p>
                <p><span className="block text-sm text-muted">E-Mail</span><a className="font-semibold text-brand underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                <p><span className="block text-sm text-muted">Anschrift</span>{adresseZeilen().map((z, i) => (<span key={i}>{z}<br /></span>))}</p>
              </address>
            </div>
          </div>
        </section>

        <section className="py-24 bg-surface" aria-labelledby="anfahrt">
          <div className="wrap max-w-5xl grid md:grid-cols-2 gap-12 items-center">
            <div className="reveal relative aspect-[3/2] rounded-lg overflow-hidden">
              <Image src="/buero/backsteinbau.webp" alt="Rote Backsteinfassade mit hohem Nadelbaum auf einem Gewerbehof" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="reveal">
              <p className="eyebrow">Anfahrt</p>
              <h2 id="anfahrt" className="mt-4 text-3xl lg:text-4xl text-brand">Beratung in Berlin-Reinickendorf</h2>
              <p className="mt-5 text-muted">
                {SITE.strasse}, {SITE.plz} {SITE.ort}. Termine nach Vereinbarung: Die genaue Wegbeschreibung erhalten Sie mit der Terminbestätigung.
              </p>
              <a href={karte} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-semibold text-brand underline underline-offset-4 decoration-accent">
                Adresse auf der Karte öffnen (OpenStreetMap)
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
