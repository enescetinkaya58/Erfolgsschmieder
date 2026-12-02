// Vorlage für Fallstudien nach dem Muster Ausgangslage, Aufgabe, Vorgehen, Ergebnis.
// Aktuell nicht eingebunden und ohne Beispieldaten: Die 360 Wealth & Performance GmbH i. G. hat noch keine Projekte zu zeigen. Einbinden (z. B. Seite /referenzen), sobald echte Fallstudien mit Freigabe vorliegen (docs/REFERENZEN-INTERVIEW.md).
export type FallstudieDaten = {
  titel: string;
  branche: string;
  kunde?: string; // nur mit Freigabe zur Nennung
  ausgangslage: string;
  aufgabe: string;
  vorgehen: string[];
  ergebnis: string; // nur belegte Ergebnisse
  zitat?: { text: string; person: string }; // nur mit Zitatfreigabe
};

export const FALLSTUDIEN: FallstudieDaten[] = [];

const BLOECKE = [
  ["Ausgangslage", "Wo stand das Unternehmen, und was bremste es?"],
  ["Aufgabe", "Welches Ziel wurde gemeinsam festgelegt?"],
  ["Vorgehen", "Welche Schritte wurden umgesetzt, in welcher Reihenfolge?"],
  ["Ergebnis", "Was hat sich belegbar verändert?"],
] as const;

export function FallstudieKarte({ f }: { f: FallstudieDaten }) {
  return (
    <article className="reveal rounded-lg border border-line bg-white p-8 lg:p-10">
      <p className="eyebrow">{f.branche}</p>
      <h3 className="mt-4 text-3xl text-brand">{f.titel}</h3>
      {f.kunde && <p className="mt-1 text-sm text-muted">{f.kunde}</p>}
      <dl className="mt-8 grid md:grid-cols-2 gap-x-10 gap-y-7">
        <div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Ausgangslage</dt><dd className="mt-2 text-muted">{f.ausgangslage}</dd></div>
        <div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Aufgabe</dt><dd className="mt-2 text-muted">{f.aufgabe}</dd></div>
        <div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Vorgehen</dt><dd className="mt-2"><ul className="list-disc pl-5 text-muted space-y-1">{f.vorgehen.map((v) => (<li key={v}>{v}</li>))}</ul></dd></div>
        <div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Ergebnis</dt><dd className="mt-2 text-brand font-medium">{f.ergebnis}</dd></div>
      </dl>
      {f.zitat && (
        <figure className="mt-8 pt-6 border-t border-line">
          <blockquote className="serif text-xl text-brand">&ldquo;{f.zitat.text}&rdquo;</blockquote>
          <figcaption className="mt-2 text-sm text-muted">{f.zitat.person}</figcaption>
        </figure>
      )}
    </article>
  );
}

export function Fallstudien() {
  if (FALLSTUDIEN.length > 0) {
    return <div className="grid gap-8">{FALLSTUDIEN.map((f) => (<FallstudieKarte key={f.titel} f={f} />))}</div>;
  }
  return (
    <div className="reveal rounded-lg border border-dashed border-accent bg-white p-8 lg:p-12">
      <h3 className="text-3xl text-brand">Fallstudien in Vorbereitung</h3>
      <p className="mt-3 max-w-2xl text-muted">
        Wir veröffentlichen Projekte erst, wenn die beteiligten Unternehmen zugestimmt haben und die Ergebnisse belegt sind. So sind unsere Fallstudien aufgebaut:
      </p>
      <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {BLOECKE.map(([t, d], i) => (
          <li key={t} className="rounded-md bg-surface p-5">
            <span className="serif text-3xl text-accent" aria-hidden="true">{i + 1}</span>
            <p className="mt-2 font-semibold text-brand">{t}</p>
            <p className="mt-1 text-sm text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
