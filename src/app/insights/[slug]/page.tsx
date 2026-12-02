import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { InsightListe } from "@/components/InsightKarten";
import { INSIGHTS, lesezeitMin } from "@/lib/insights";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEISTUNGEN, SITE, pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const i = INSIGHTS.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: i.seoTitel, description: i.teaser, path: `/insights/${i.slug}` });
}

export default async function InsightSeite({ params }: Props) {
  const { slug } = await params;
  const i = INSIGHTS.find((x) => x.slug === slug);
  if (!i) notFound();
  const leistung = LEISTUNGEN.find((l) => l.slug === i.leistung);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: i.titel,
          description: i.teaser,
          datePublished: i.datum,
          dateModified: i.datum,
          inLanguage: "de-DE",
          mainEntityOfPage: `${SITE.url}/insights/${i.slug}`,
          author: { "@id": `${SITE.url}/#organisation` },
          publisher: { "@id": `${SITE.url}/#organisation` },
        }}
      />
      <Nav />
      <main id="inhalt">
        <article className="pt-36 pb-24 bg-white">
          <div className="wrap max-w-3xl">
            <Breadcrumbs pfad={[{ name: "Insights", href: "/insights" }, { name: i.seoTitel, href: `/insights/${i.slug}` }]} />
            <p className="eyebrow mt-8">{i.thema}</p>
            <h1 className="mt-4 text-4xl sm:text-5xl text-brand leading-[1.1]">{i.titel}</h1>
            <p className="mt-6 text-xl text-muted">{i.teaser}</p>
            <p className="mt-6 pb-8 border-b border-line text-sm text-muted">{SITE.name} · {lesezeitMin(i)} Min. Lesezeit · Stand {i.stand}</p>

            <div className="mt-10 space-y-10">
              {i.abschnitte.map((a) => (
                <section key={a.h}>
                  <h2 className="text-3xl text-brand">{a.h}</h2>
                  <div className="mt-4 space-y-4 text-lg text-ink leading-relaxed">
                    {a.p.map((t) => (<p key={t}>{t}</p>))}
                  </div>
                </section>
              ))}
            </div>

            {leistung && (
              <p className="mt-12 text-lg">
                Mehr dazu in unserer Leistung{" "}
                <Link href={`/leistungen/${leistung.slug}`} className="font-semibold text-brand underline underline-offset-4 decoration-accent">{leistung.titel}</Link>
                {" "}oder direkt im{" "}
                <Link href="/funnel" className="font-semibold text-brand underline underline-offset-4 decoration-accent">kostenlosen Erstgespräch</Link>.
              </p>
            )}

            <aside className="mt-8 rounded-lg bg-surface border border-line p-6 text-sm text-muted">
              <p><strong className="text-ink">Hinweis:</strong> Dieser Beitrag dient der allgemeinen Information, gibt den Stand {i.stand} wieder und ersetzt keine individuelle Beratung.{i.keineAnlageberatung && " Er stellt keine Finanz-, Anlage-, Steuer- oder Rechtsberatung dar und enthält keine Empfehlung für bestimmte Produkte oder Renditeaussagen. Wertentwicklungen sind nicht vorhersehbar, Kapital kann verloren gehen."}</p>
            </aside>
          </div>
        </article>

        <section className="py-20 bg-surface">
          <div className="wrap">
            <h2 className="text-3xl text-brand mb-10">Weitere Insights</h2>
            <InsightListe limit={3} ohne={i.slug} />
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
