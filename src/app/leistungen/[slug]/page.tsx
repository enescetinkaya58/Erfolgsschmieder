import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/Bausteine";
import { CheckIcon } from "@/components/icons";
import Breadcrumbs from "@/components/Breadcrumbs";
import { INSIGHTS } from "@/lib/insights";
import { LEISTUNGEN, SITE, pageMeta } from "@/lib/site";

const ZUSAMMENARBEIT = [
  ["Start", "Kostenloses Erstgespräch von rund 15 Minuten, unverbindlich und ohne Verkaufsdruck."],
  ["Projektbasiert", "Klar definierte Projekte mit Meilensteinen. Ob daraus mehr wird, entscheiden Sie."],
  ["Begleitet", "Regelmäßige Check-ins zeigen den Fortschritt, bis die Ergebnisse tragen."],
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LEISTUNGEN.map((l) => ({ slug: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const l = LEISTUNGEN.find((x) => x.slug === slug);
  if (!l) return {};
  return pageMeta({ title: l.meta.titel, description: l.meta.beschreibung, path: `/leistungen/${l.slug}`, image: l.bild });
}

export default async function LeistungSeite({ params }: Props) {
  const { slug } = await params;
  const l = LEISTUNGEN.find((x) => x.slug === slug);
  if (!l) notFound();
  const passende = INSIGHTS.filter((i) => i.leistung === l.slug);
  const andere = LEISTUNGEN.filter((x) => x.slug !== l.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: l.titel,
          description: l.kurz,
          serviceType: l.titel,
          url: `${SITE.url}/leistungen/${l.slug}`,
          provider: { "@id": `${SITE.url}/#organisation` },
          areaServed: "DE",
        }}
      />
      <Nav />
      <main id="inhalt">
        <PageHero label="Leistung" title={l.titel} text={l.intro} image={l.bild} alt={l.alt}>
          <Button dark>Kostenloses Erstgespräch sichern</Button>
        </PageHero>
        <div className="wrap py-5 border-b border-line">
          <Breadcrumbs pfad={[{ name: "Leistungen", href: "/leistungen" }, { name: l.titel, href: `/leistungen/${l.slug}` }]} />
        </div>

        <section className="py-24 bg-white">
          <div className="wrap max-w-5xl grid md:grid-cols-2 gap-14">
            <div>
              <h2 className="text-3xl lg:text-4xl text-brand">Für wen das passt</h2>
              <ul className="mt-6 space-y-4">
                {l.fuer.map((x) => (
                  <li key={x} className="flex gap-3 text-ink">
                    <span className="mt-1 shrink-0 w-5 h-5 rounded-full border border-accent text-accent-ink flex items-center justify-center"><CheckIcon className="w-3 h-3" /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl text-brand">Woran wir arbeiten</h2>
              <ul className="mt-6 space-y-4">
                {l.inhalte.map((x) => (
                  <li key={x} className="flex gap-3 text-ink">
                    <span className="mt-1 shrink-0 w-5 h-5 rounded-full border border-accent text-accent-ink flex items-center justify-center"><CheckIcon className="w-3 h-3" /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-24 bg-surface">
          <div className="wrap max-w-5xl">
            <h2 className="text-3xl lg:text-4xl text-brand">So gehen wir vor</h2>
            <ol className="mt-8 grid sm:grid-cols-2 gap-5">
              {l.ablauf.map((x, i) => (
                <li key={x} className="rounded-lg bg-white border border-line p-6 flex gap-4">
                  <span className="serif text-3xl text-accent" aria-hidden="true">{i + 1}</span>
                  <span className="text-ink">{x}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-lg font-semibold text-brand">Ergebnis: {l.ergebnis}.</p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="wrap max-w-5xl">
            <h2 className="text-3xl lg:text-4xl text-brand">So arbeiten wir zusammen</h2>
            <ul className="mt-8 grid md:grid-cols-3 gap-5">
              {ZUSAMMENARBEIT.map(([t, d]) => (
                <li key={t} className="rounded-lg border border-line p-6">
                  <p className="serif text-2xl text-brand">{t}</p>
                  <p className="mt-2 text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {passende.length > 0 && (
          <section className="py-20 bg-surface">
            <div className="wrap max-w-5xl">
              <h2 className="text-3xl text-brand">Passende Insights</h2>
              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                {passende.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/insights/${i.slug}`} className="block h-full rounded-lg border border-line bg-white p-5 hover:border-accent transition-colors">
                      <span className="eyebrow">{i.thema}</span>
                      <span className="mt-3 block serif text-2xl text-brand leading-snug">{i.titel}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="py-20 bg-white">
          <div className="wrap max-w-5xl">
            <h2 className="text-3xl text-brand">Weitere Leistungen</h2>
            <ul className="mt-6 grid sm:grid-cols-3 gap-4">
              {andere.map((a) => (
                <li key={a.slug}>
                  <Link href={`/leistungen/${a.slug}`} className="block h-full rounded-lg border border-line p-5 font-semibold text-brand hover:border-accent hover:bg-surface transition-colors">{a.titel}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
