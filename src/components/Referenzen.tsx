import { Heading } from "./Bausteine";

// Aus main übernommen, aber ohne Firmennamen und ohne Sterne, bis Zitatfreigaben vorliegen (docs/OFFENE-BELEGE.md).
const testimonials = [
  { quote: "In 3 Monaten mehr bewegt als unsere letzte Beratung in einem Jahr. Konkret, direkt, wirksam.", name: "Geschäftsführung", company: "Gastronomie-Gruppe" },
  { quote: "Endlich ein Berater, der nicht nur redet, sondern Ergebnisse liefert. Unsere Prozesse laufen jetzt reibungslos.", name: "Inhaber", company: "Gastronomie, Berlin" },
  { quote: "Die Kombination aus strategischer Beratung und praktischer Umsetzung ist einzigartig. Wir hätten viel früher anfangen sollen.", name: "Geschäftsführer", company: "Energiebranche" },
];

const facts = [
  { value: "2017", label: "unternehmerisch aktiv in Berlin" },
  { value: "360°", label: "Beratungsansatz aus einer Hand" },
  { value: "15 Min.", label: "kostenloses Erstgespräch" },
];

export default function Referenzen() {
  return (
    <section id="stimmen" className="py-24 lg:py-32 bg-surface">
      <div className="wrap">
        <Heading label="Stimmen" title="Was Kunden über die Zusammenarbeit sagen" text="Aussagen aus Gesprächen mit Unternehmern, mit denen wir bisher gearbeitet haben." />

        <dl className="mt-16 grid sm:grid-cols-3 border-y border-line">
          {facts.map((s, i) => (
            <div key={s.label} className={`reveal flex flex-col py-8 px-4 text-center border-line ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""}`}>
              <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="serif text-5xl text-brand">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid md:grid-cols-3 gap-7">
          {testimonials.map((t) => (
            <figure key={t.quote} className="reveal bg-white rounded-lg p-8 border border-line flex flex-col">
              <blockquote className="serif text-xl text-brand leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 pt-4 border-t border-line">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
