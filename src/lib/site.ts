import type { Metadata } from "next";

export const OPEN = "[noch offen]";
/** true, solange ein Rechtsfeld noch nicht eingetragen ist. */
export const isOpen = (v: string) => v.includes(OPEN);

/*
 * EINZIGE STELLE für die Rechtsdaten des Betreibers (Impressum, Datenschutz, Footer, Kontakt, JSON-LD).
 * Alle Felder mit "[noch offen]" müssen vor dem Livegang ersetzt werden (siehe docs/OFFENE-BELEGE.md).
 * Im Produktionsbuild bricht scripts/check-legal.mjs ab, solange noch ein Platzhalter steht.
 */
export const SITE = {
  name: "360 Wealth & Performance",
  kurz: "360",
  url: "https://erfolgsschmieder.de", // Domain bleibt
  tel: "030 7095 7015", // bisherige Nummer, bleibt vorerst
  telHref: "tel:03070957015",
  email: "info@erfolgsschmieder.de", // bleibt unverändert
  firma: "360 Wealth & Performance GmbH",
  strasse: OPEN,
  plz: OPEN,
  ort: OPEN,
  vertretung: OPEN, // Vertretungsberechtigte(r) Geschäftsführer
  registergericht: OPEN,
  registernummer: OPEN,
  ustId: OPEN,
  aufsicht: OPEN, // Aufsichtsbehörde / Erlaubnisse / berufsrechtliche Angaben
  inhaltlichVerantwortlich: OPEN, // Name und Anschrift nach § 18 Abs. 2 MStV
};

/** Anschrift als Zeilen, z. B. für Footer und Kontakt. */
export const adresseZeilen = () => [SITE.firma, SITE.strasse, isOpen(SITE.plz) && isOpen(SITE.ort) ? OPEN : `${SITE.plz} ${SITE.ort}`];

export const OG_IMAGE = "/og-360.png";

export const NAV = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/vorgehen", label: "Vorgehen" },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
];

export type Leistung = {
  slug: string;
  titel: string;
  kurz: string;
  ergebnis: string;
  bild: string;
  alt: string;
  intro: string;
  fuer: string[];
  inhalte: string[];
  ablauf: string[];
};

export const LEISTUNGEN: Leistung[] = [
  {
    slug: "strategieberatung",
    titel: "Strategische Unternehmensberatung",
    kurz: "Wir analysieren Ihr Geschäftsmodell, finden die Wachstumshebel und bauen eine Strategie, die wirklich umsetzbar ist.",
    ergebnis: "Klare Roadmap mit messbaren Meilensteinen",
    bild: "/bilder/strategie.webp",
    alt: "Schreibtisch mit Roadmap-Skizze, Kompass und grüner Lampe",
    intro:
      "Keine Theorie, sondern ein konkreter Plan, der sich in Ihren Zahlen widerspiegelt. Wir arbeiten an Ihrem Geschäftsmodell, bis klar ist, was als Nächstes passiert und warum.",
    fuer: [
      "Unternehmer, die viele Ideen, aber keinen roten Faden haben",
      "Geschäftsführer vor einer Neuausrichtung oder Expansion",
      "Inhaber, die Nachfolge oder Verkauf vorbereiten",
    ],
    inhalte: [
      "Wachstum und Expansion",
      "Unternehmensnachfolge",
      "Vorbereitung auf Verkauf oder Exit",
      "Restrukturierung und Neuausrichtung",
      "Strategische Neupositionierung",
    ],
    ablauf: [
      "Analyse von Geschäftsmodell, Zahlen und Marktposition",
      "Auswahl der Hebel mit der größten Wirkung",
      "Fahrplan mit klaren Meilensteinen und Verantwortlichkeiten",
      "Begleitung der Umsetzung mit regelmäßigen Check-ins",
    ],
  },
  {
    slug: "vertrieb-und-skalierung",
    titel: "Vertrieb & Skalierung",
    kurz: "Vertriebsstrukturen, die systematisch und planbar neue Kunden bringen, von der Lead-Generierung bis zum Abschluss.",
    ergebnis: "Planbar neue Kunden gewinnen",
    bild: "/bilder/vertrieb.webp",
    alt: "Breite Treppe in einem modernen Gebäude, am Ende warmes Licht",
    intro:
      "Wachstum soll kein Zufall sein. Wir bauen mit Ihnen einen Vertrieb, der ohne Verbiegen funktioniert und mit Ihrem Unternehmen mitwächst.",
    fuer: [
      "Unternehmen, deren Umsatz stagniert",
      "Inhaber, die den gesamten Vertrieb selbst tragen",
      "Betriebe, die bestehendes Geschäft skalieren wollen",
    ],
    inhalte: [
      "Vertrieb und Kundengewinnung",
      "Marketing und Markenaufbau",
      "Vertriebsprozess von der Anfrage bis zum Abschluss",
      "Skalierung eines bestehenden Geschäfts",
    ],
    ablauf: [
      "Ist-Aufnahme: Woher kommen Ihre Kunden heute?",
      "Aufbau eines klaren, wiederholbaren Vertriebsprozesses",
      "Einführung im Team und Anpassung an Ihren Alltag",
      "Messen, nachschärfen, skalieren",
    ],
  },
  {
    slug: "prozesse-und-digitalisierung",
    titel: "Prozesse & Digitalisierung",
    kurz: "Weniger Reibungsverluste: klare Übergaben, passende Tools und weniger manuelle Arbeit im Alltag.",
    ergebnis: "Prozesse, die ohne Sie laufen",
    bild: "/bilder/buero.webp",
    alt: "Heller Beratungsraum in einem Berliner Altbau mit Holztisch",
    intro:
      "Wenn ohne Sie nichts läuft, liegt das selten am Team, sondern an fehlender Struktur. Wir ordnen Abläufe und Zuständigkeiten, damit Ihr Unternehmen auch ohne Dauerpräsenz funktioniert.",
    fuer: [
      "Geschäftsführer, die Prozesse verbessern möchten",
      "Teams mit Doppelarbeit und unklaren Übergaben",
      "Betriebe mit veralteten oder fehlenden Tools",
    ],
    inhalte: [
      "Doppelarbeit zwischen Abteilungen abbauen",
      "Medienbrüche und manuelle Datenpflege reduzieren",
      "Tools auswählen und einführen",
      "Übergaben und Verantwortlichkeiten klären",
      "Personalmanagement und Teamaufbau",
    ],
    ablauf: [
      "Prozessaufnahme gemeinsam mit den Beteiligten",
      "Engpässe und Reibungsverluste sichtbar machen",
      "Neue Abläufe und Tools einführen",
      "Verantwortlichkeiten festlegen und dokumentieren",
    ],
  },
  {
    slug: "existenzgruendung",
    titel: "Existenzgründung",
    kurz: "Sparring und Struktur für Ihre Geschäftsidee, vom ersten Konzept bis zum Start.",
    ergebnis: "Ein Konzept, das trägt",
    bild: "/bilder/amboss.webp",
    alt: "Glühender Stahl auf einem Amboss als Sinnbild für den Aufbau",
    intro:
      "Eine Gründung braucht ein belastbares Konzept und jemanden, der kritisch nachfragt. Wir begleiten Sie in der Phase, in der aus einer Idee ein Unternehmen wird.",
    fuer: [
      "Gründer mit einer ersten, noch unkonkreten Idee",
      "Gründer mit Konzept, die Sparring suchen",
      "Gründer mit fertigem Businessplan vor dem Start",
    ],
    inhalte: [
      "Konzeptschärfung und Geschäftsmodell",
      "Businessplan",
      "Finanzierung als Teil der Beratung",
      "Steuerliche Fragen der Gründung mit unserer Steuerberaterin",
    ],
    ablauf: [
      "Standortbestimmung: Wo stehen Sie mit Ihrer Idee?",
      "Konzept und Zahlen gemeinsam schärfen",
      "Plan für Finanzierung und Start",
      "Begleitung durch die ersten Schritte",
    ],
  },
  {
    slug: "coaching-und-mentoring",
    titel: "Coaching & Mentoring",
    kurz: "Unser Business Master Coach arbeitet direkt mit Ihnen an Ihrer Führungskompetenz.",
    ergebnis: "Souveräne Führung, klare Entscheidungen",
    bild: "/bilder/coaching.webp",
    alt: "Zwei Ledersessel in einem ruhigen Raum mit hohen Fenstern",
    intro:
      "Wie ein Unternehmen läuft, hängt stark davon ab, wie es geführt wird. Im Coaching arbeiten Sie an Klarheit, Entscheidungsstärke und Selbstführung.",
    fuer: [
      "Unternehmer, die sich als Einzelkämpfer fühlen",
      "Führungskräfte, deren Team nur Dienst nach Vorschrift macht",
      "Inhaber, die klarer und schneller entscheiden wollen",
    ],
    inhalte: [
      "Klarheit über Ziele und Prioritäten",
      "Führung und Leadership",
      "Selbstführung und Entscheidungsstärke",
      "Teamdynamik",
    ],
    ablauf: [
      "Kennenlernen und gemeinsame Zielklärung",
      "Regelmäßige Einzelgespräche",
      "Konkrete Aufgaben für den Führungsalltag",
      "Rückblick und Anpassung der Ziele",
    ],
  },
  {
    slug: "solar-versicherung-immobilien",
    titel: "Solar, Versicherung & Immobilien",
    kurz: "Beratung bei Investitionsentscheidungen, die über das klassische Tagesgeschäft hinausgehen.",
    ergebnis: "Alle wichtigen Entscheidungen aus einer Hand",
    bild: "/bilder/solar.webp",
    alt: "Solarmodule auf einem Berliner Dach bei Sonnenuntergang",
    intro:
      "Unser Geschäftsführer ist Sachverständiger für Photovoltaik und Stromspeicher und erfahrener Versicherungsmakler. Davon profitieren Sie, wenn Investitionen, Absicherung und Immobilien zusammen gedacht werden sollen.",
    fuer: [
      "Unternehmer mit Investitionsentscheidungen jenseits des Tagesgeschäfts",
      "Betriebe, die ihre Versicherungsstrategie prüfen wollen",
      "Eigentümer, die Immobilien und Energie zusammen betrachten",
    ],
    inhalte: [
      "Photovoltaik und Stromspeicher",
      "Versicherungsstrategie",
      "Immobilien",
      "Finanzen und Steueroptimierung",
    ],
    ablauf: [
      "Bestandsaufnahme Ihrer Situation",
      "Einordnung der Optionen mit Vor- und Nachteilen",
      "Empfehlung und Umsetzungsplan",
    ],
  },
];

export const SCHRITTE = [
  {
    nr: "01",
    titel: "Kostenloses Erstgespräch",
    text: "Sie füllen unseren kurzen Fragebogen aus. Wir melden uns und lernen Ihre Situation kennen. Kein Verkaufsdruck, nur ehrliche Analyse.",
    detail: "Rund 15 Minuten",
  },
  {
    nr: "02",
    titel: "Individuelle Strategie",
    text: "Auf Basis Ihrer Situation entwickeln wir einen konkreten Fahrplan mit klaren Meilensteinen. Sie wissen, was wann passiert und welche Ergebnisse Sie erwarten können.",
    detail: "Ihr persönlicher Wachstumsplan",
  },
  {
    nr: "03",
    titel: "Umsetzung & Ergebnisse",
    text: "Wir setzen gemeinsam um, Seite an Seite. Kein Bericht, der in der Schublade verschwindet. Regelmäßige Check-ins zeigen messbare Fortschritte.",
    detail: "Ergebnisse statt Präsentationsfriedhöfe",
  },
];

export const FAQS = [
  {
    q: "Was kostet das Erstgespräch?",
    a: "Nichts. Das Erstgespräch ist kostenlos und unverbindlich. Wir möchten Sie und Ihre Situation kennenlernen, bevor wir über eine Zusammenarbeit sprechen.",
  },
  {
    q: "Ich hatte schon einen Berater. Was ist bei Ihnen anders?",
    a: "Wir liefern keine Berichte, die in der Schublade verschwinden. Wir packen mit an, setzen gemeinsam um und messen die Ergebnisse.",
  },
  {
    q: "Für wen ist 360 Wealth & Performance geeignet?",
    a: "Für mittelständische Unternehmer und Geschäftsführer, die wachsen wollen, aber das Gefühl haben, auf der Stelle zu treten. Erfahrung haben wir unter anderem in Gastronomie, Dienstleistung und Energiebranche.",
  },
  {
    q: "Wie schnell sehe ich Ergebnisse?",
    a: "Das hängt von Ausgangslage und Thema ab. Unser Ziel ist, früh sichtbare Quick Wins zu erreichen und gleichzeitig langfristige Strukturen aufzubauen. Im Erstgespräch geben wir Ihnen dazu eine ehrliche Einschätzung.",
  },
  {
    q: "Was genau passiert im Erstgespräch?",
    a: "Sie füllen zunächst unseren kurzen Fragebogen aus, damit wir uns vorbereiten können. Im Gespräch (rund 15 Minuten) analysieren wir Ihre Situation, benennen die größten Hebel und sagen Ihnen ehrlich, ob und wie wir helfen können.",
  },
  {
    q: "Muss ich mich langfristig binden?",
    a: "Nein. Wir arbeiten auf Basis klar definierter Projekte mit Meilensteinen. Ob daraus eine längere Zusammenarbeit wird, entscheiden Sie.",
  },
  {
    q: "Sie bieten auch Versicherung und Solar an. Ist das seriös?",
    a: "Unser Geschäftsführer Enes Cetinkaya ist Sachverständiger für Photovoltaik und Stromspeicher und erfahrener Versicherungsmakler. Die 360°-Beratung bedeutet, dass wir Unternehmer ganzheitlich unterstützen, auch bei Investitionsentscheidungen jenseits des Tagesgeschäfts.",
  },
  {
    q: "Was passiert mit meinen Angaben im Fragebogen?",
    a: "Ihre Angaben verwenden wir ausschließlich, um uns auf das Erstgespräch vorzubereiten und Sie zu kontaktieren. Details stehen in unserer Datenschutzerklärung.",
  },
];

export const BRANCHEN_KUNDEN = [
  { name: "Emsal Gastro", logo: "/images/Emsalgastro Logo.png" },
  { name: "Hasir Nollendorfplatz", logo: "/images/Hasir nollendorfplatz logo.png" },
  { name: "Beef & Grill Club by Hasir", logo: "/images/Beef and grill club by hasir logo.jpg" },
  { name: "Pascarella", logo: "/images/Pascarella Schlüter str logo.jpg" },
  { name: "Solar Star GmbH", logo: "/images/cropped-Solar_Star_GmbH-logo.webp" },
  { name: "Fitomat", logo: "/images/fitomat logo.png" },
  { name: "Star Tours", logo: "/images/star-tours-logo.png" },
  { name: "Cizgi Rent a Car", logo: "/images/cizgi-logo.webp" },
];

export function pageMeta(o: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const image = o.image ?? OG_IMAGE;
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title: o.title,
      description: o.description,
      url: o.path,
      siteName: SITE.name,
      locale: "de_DE",
      type: "website",
      images: [{ url: image, ...(image === OG_IMAGE ? { width: 1200, height: 630 } : { width: 1344, height: 752 }), alt: o.title }],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image] },
  };
}
