import { Heading } from "./Bausteine";

// Solar-Referenz, Wortlaut aus dem früheren Stand der Seite (Freigabe: docs/OFFENE-BELEGE.md).
const SOLAR = {
  quote: "Die Kombination aus strategischer Beratung und praktischer Umsetzung ist einzigartig. Wir hätten viel früher anfangen sollen.",
  name: "Geschäftsführer",
  company: "Solar Star GmbH",
};

export default function Referenzen() {
  return (
    <section id="solar" className="py-24 lg:py-32 bg-surface">
      <div className="wrap max-w-4xl">
        <Heading label="Solar" title="Eine Stimme aus der Solar-Welt" />
        <figure className="reveal mt-14 bg-white rounded-lg p-8 lg:p-12 border border-line">
          <blockquote className="serif text-2xl lg:text-3xl text-brand leading-snug">&ldquo;{SOLAR.quote}&rdquo;</blockquote>
          <figcaption className="mt-8 pt-5 border-t border-line">
            <p className="text-sm font-semibold text-ink">{SOLAR.name}</p>
            <p className="text-sm text-muted">{SOLAR.company}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
