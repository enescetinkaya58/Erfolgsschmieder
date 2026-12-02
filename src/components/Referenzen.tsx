import { Heading } from "./Bausteine";
import { StarIcon } from "./icons";

// Übernommen aus der bisherigen Seite; Belege stehen aus (docs/OFFENE-BELEGE.md).
const testimonials = [
  { quote: "In 3 Monaten mehr bewegt als unsere letzte Beratung in einem Jahr. Konkret, direkt, wirksam.", name: "Geschäftsführung", company: "Emsal Gruppe" },
  { quote: "Endlich ein Berater, der nicht nur redet, sondern Ergebnisse liefert. Unsere Prozesse laufen jetzt reibungslos.", name: "Inhaber", company: "Gastronomie Berlin" },
  { quote: "Die Kombination aus strategischer Beratung und praktischer Umsetzung ist einzigartig. Wir hätten viel früher anfangen sollen.", name: "Geschäftsführer", company: "Solar Star GmbH" },
];

const stats = [
  { value: "2017", label: "Unternehmer seit" },
  { value: "5,0", label: "Google Bewertung" },
  { value: "8+", label: "bekannte Kundenunternehmen" },
  { value: "360°", label: "Beratungsansatz" },
];

const FIVE_STARS = Array.from({ length: 5 });

export default function Referenzen() {
  return (
    <section id="ergebnisse" className="py-24 lg:py-32 bg-surface">
      <div className="wrap">
        <Heading label="Kundenstimmen" title="Was unsere Kunden sagen" text="Ergebnisse sprechen lauter als Versprechen." />

        <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 border-y border-line">
          {stats.map((s, i) => (
            <div key={s.label} className={`reveal flex flex-col py-8 px-4 text-center ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i > 0 ? "md:border-l" : ""} border-line`}>
              <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="serif text-5xl text-brand">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid md:grid-cols-3 gap-7">
          {testimonials.map((t) => (
            <figure key={t.company} className="reveal bg-white rounded-lg p-8 border border-line flex flex-col">
              <div className="flex gap-1 mb-5 text-accent" role="img" aria-label="5 von 5 Sternen">
                {FIVE_STARS.map((_, i) => (<StarIcon key={i} className="w-4 h-4" />))}
              </div>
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
