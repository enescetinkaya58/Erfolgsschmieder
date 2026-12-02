export type Insight = {
  slug: string;
  titel: string;
  /** Kurztitel für Suchergebnisse (ohne Markenzusatz) */
  seoTitel: string;
  /** Slug der passenden Leistungsseite für interne Verlinkung */
  leistung: string;
  thema: "Vermögen" | "Leistung" | "Führung" | "Entscheidungen";
  teaser: string;
  /** Stand-Hinweis, bei Änderungen am Text aktualisieren */
  stand: string;
  datum: string; // ISO, für Strukturdaten
  keineAnlageberatung?: boolean;
  abschnitte: { h: string; p: string[] }[];
};

// Allgemeine Fachartikel ohne Zahlen, Renditeversprechen oder Produktempfehlungen.
export const INSIGHTS: Insight[] = [
  {
    slug: "vermoegen-aufbauen-mit-ueberblick",
    seoTitel: "Vermögen aufbauen: erst der Überblick",
    leistung: "solar-versicherung-immobilien",
    titel: "Vermögen aufbauen beginnt mit einem Überblick",
    thema: "Vermögen",
    teaser: "Bevor es um Anlageformen geht, lohnt sich eine nüchterne Bestandsaufnahme: Was ist da, was geht monatlich raus, was soll das Geld leisten?",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    keineAnlageberatung: true,
    abschnitte: [
      {
        h: "Erst die Ausgangslage, dann die Maßnahmen",
        p: [
          "Viele Gespräche über Vermögen starten bei der Frage nach dem richtigen Produkt. Sinnvoller ist die umgekehrte Reihenfolge: Zuerst wird sichtbar, wie die finanzielle Situation tatsächlich aussieht. Dazu gehören regelmäßige Einnahmen und Ausgaben, vorhandene Rücklagen, laufende Verpflichtungen und die private und betriebliche Absicherung.",
          "Bei Unternehmern kommt hinzu, dass private und geschäftliche Finanzen oft eng verflochten sind. Eine saubere Trennung der beiden Ebenen macht Entscheidungen leichter und verhindert, dass ein Engpass im Betrieb unbemerkt das private Vermögen belastet.",
        ],
      },
      {
        h: "Ziele konkret machen",
        p: [
          "„Mehr Vermögen“ ist kein Ziel, sondern eine Richtung. Hilfreich sind Ziele mit Zweck und Zeitraum: eine Rücklage für Unvorhergesehenes, Eigenkapital für eine Investition, die Absicherung der Familie, die Vorsorge für den Ruhestand oder die Vorbereitung einer Nachfolge. Jedes dieser Ziele hat einen anderen Horizont und verträgt ein anderes Maß an Schwankung.",
        ],
      },
      {
        h: "Liquidität und Risiko zuerst",
        p: [
          "Ein Puffer, der mehrere Monate laufender Kosten abdeckt, schafft Handlungsspielraum und verhindert, dass langfristige Anlagen im ungünstigen Moment aufgelöst werden müssen. Ebenso gehört die Frage dazu, welche Risiken existenziell wären und wie sie abgesichert sind, bevor Mittel für den Vermögensaufbau gebunden werden.",
        ],
      },
      {
        h: "Kosten, Steuern und Streuung im Blick behalten",
        p: [
          "Über lange Zeiträume wirken Kosten und Steuern stark. Wer die laufenden Kosten einer Lösung kennt und versteht, wie Erträge besteuert werden, vergleicht Möglichkeiten auf einer ehrlichen Grundlage. Gleichzeitig gilt: Wer sein Vermögen auf mehrere Bereiche verteilt, macht sich weniger abhängig von einer einzelnen Entwicklung. Eine Garantie für einen bestimmten Verlauf gibt es nicht.",
        ],
      },
      {
        h: "Was Sie mitnehmen können",
        p: [
          "Schreiben Sie einmal auf, was Sie besitzen, was monatlich fließt und was das Vermögen in den nächsten Jahren leisten soll. Schon diese Seite Papier verändert meist die Fragen, die Sie einem Berater stellen, und die Antworten, die Sie akzeptieren.",
        ],
      },
    ],
  },
  {
    slug: "leistung-nachhaltig-entwickeln",
    seoTitel: "Leistung nachhaltig entwickeln",
    leistung: "coaching-und-mentoring",
    titel: "Leistung nachhaltig entwickeln: Rhythmus statt Dauerhochdruck",
    thema: "Leistung",
    teaser: "Dauerhafte Spitzenleistung entsteht selten durch noch mehr Einsatz, sondern durch klare Prioritäten, Erholung und regelmäßige Rückmeldung.",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    abschnitte: [
      {
        h: "Mehr Einsatz ist keine Strategie",
        p: [
          "Wer lange Arbeitstage mit Leistung verwechselt, merkt oft erst spät, dass die Ergebnisse nicht im selben Maß wachsen. Aufmerksamkeit, Urteilsvermögen und Geduld sind begrenzte Ressourcen. Wer sie täglich bis zum Rand beansprucht, trifft schlechtere Entscheidungen und hat weniger Reserve für die Situationen, auf die es ankommt.",
        ],
      },
      {
        h: "Drei Hebel für einen tragfähigen Rhythmus",
        p: [
          "Erstens: Prioritäten. Eine kurze Liste der wenigen Dinge, die in dieser Woche den größten Unterschied machen, schützt vor dem Sog des Dringenden. Alles andere wird bewusst verschoben, delegiert oder gestrichen.",
          "Zweitens: Erholung als Teil der Planung. Pausen, freie Abende und Urlaub sind keine Belohnung nach getaner Arbeit, sondern Voraussetzung dafür, dass die Arbeit gut gelingt. Wer sie fest einplant, verteidigt sie leichter.",
          "Drittens: Rückmeldung. Ohne regelmäßiges Feedback, von Kunden, Team oder einem Sparringspartner, lernt man langsamer und verfestigt blinde Flecken. Ein fester wöchentlicher Rückblick von zehn Minuten genügt oft als Anfang.",
        ],
      },
      {
        h: "Leistung ist auch eine Frage der Umgebung",
        p: [
          "Einzelne Gewohnheiten helfen wenig, wenn Strukturen dagegen arbeiten: unklare Zuständigkeiten, ständige Unterbrechungen oder Erwartungen, immer erreichbar zu sein. Nachhaltige Leistung braucht deshalb beides: persönliche Routinen und Rahmenbedingungen, die sie unterstützen.",
        ],
      },
      {
        h: "Ein Experiment für die nächsten zwei Wochen",
        p: [
          "Legen Sie jeden Montag drei Prioritäten fest, blockieren Sie dafür feste Zeiten im Kalender und blicken Sie freitags kurz zurück: Was hat funktioniert, was nicht, was ändern Sie? Zwei Wochen reichen, um zu erkennen, ob der Rhythmus zu Ihrem Alltag passt.",
        ],
      },
    ],
  },
  {
    slug: "fuehrung-im-mittelstand-delegieren",
    seoTitel: "Delegieren als Führungskraft",
    leistung: "coaching-und-mentoring",
    titel: "Führung im Mittelstand: Delegieren, ohne die Kontrolle zu verlieren",
    thema: "Führung",
    teaser: "Wenn ohne die Inhaberin oder den Inhaber nichts läuft, fehlt selten Motivation im Team, sondern Klarheit über Verantwortung und Entscheidungsspielraum.",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    abschnitte: [
      {
        h: "Warum Delegation oft scheitert",
        p: [
          "Aufgaben werden abgegeben, aber nicht die Verantwortung: Das Ergebnis landet nach kurzer Zeit wieder auf dem Schreibtisch der Führungskraft. Häufige Gründe sind unklare Erwartungen, fehlende Entscheidungsbefugnis und die Sorge, dass Fehler teuer werden.",
        ],
      },
      {
        h: "Klar beschreiben, was „fertig“ heißt",
        p: [
          "Gute Delegation beginnt mit einer präzisen Beschreibung des gewünschten Ergebnisses, der Rahmenbedingungen und der Frist. Ebenso wichtig ist, was nicht zur Aufgabe gehört und wann Rücksprache erwartet wird. Je klarer das Zielbild, desto weniger Kontrolle ist später nötig.",
        ],
      },
      {
        h: "Entscheidungsspielraum in Stufen vergeben",
        p: [
          "Ein hilfreiches Modell ist eine Abstufung: Das Team entscheidet und informiert danach; das Team schlägt vor und die Führung entscheidet; die Führung entscheidet allein. Wer für typische Situationen festlegt, welche Stufe gilt, spart viele Abstimmungen und macht Verantwortung sichtbar.",
        ],
      },
      {
        h: "Kontrolle ersetzen durch Rhythmus",
        p: [
          "Statt einzelne Schritte zu überwachen, genügen feste Termine, an denen Zwischenstände gezeigt werden. Diese Check-ins geben Sicherheit auf beiden Seiten und lassen Raum, früh nachzusteuern, ohne dass die Führungskraft ständig im Detail steckt.",
        ],
      },
      {
        h: "Fehler einplanen",
        p: [
          "Wer Verantwortung abgibt, muss damit rechnen, dass Dinge anders laufen als erwartet. Entscheidend ist, wie die Organisation damit umgeht: Wird aus Fehlern gelernt oder wird die Aufgabe wieder zurückgezogen? Im ersten Fall wächst Selbstständigkeit, im zweiten bleibt alles beim Alten.",
        ],
      },
    ],
  },
  {
    slug: "bessere-entscheidungen-unter-unsicherheit",
    seoTitel: "Entscheidungen unter Unsicherheit",
    leistung: "strategieberatung",
    titel: "Bessere Entscheidungen unter Unsicherheit: ein einfaches Raster",
    thema: "Entscheidungen",
    teaser: "Nicht jede Entscheidung braucht mehr Daten. Oft hilft es mehr, Annahmen offenzulegen und zu klären, wie umkehrbar der Schritt ist.",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    abschnitte: [
      {
        h: "Gute Entscheidung heißt nicht gutes Ergebnis",
        p: [
          "Ob eine Entscheidung gut war, lässt sich nur eingeschränkt am Ausgang messen, denn auch eine sorgfältig getroffene Entscheidung kann an unvorhersehbaren Umständen scheitern. Beurteilen lässt sich vor allem die Qualität des Vorgehens: Waren die Optionen klar, die Annahmen benannt und die Risiken abgewogen?",
        ],
      },
      {
        h: "Vier Fragen vor jeder größeren Entscheidung",
        p: [
          "Was ist die eigentliche Entscheidung, und welche Alternativen gibt es außer „ja“ oder „nein“? Welche Annahmen müssen stimmen, damit sich der Schritt lohnt, und woran würden wir erkennen, dass sie falsch sind? Wie umkehrbar ist die Entscheidung, und was kostet es, sie zurückzunehmen? Wer muss einbezogen werden, und wer trägt die Verantwortung?",
        ],
      },
      {
        h: "Umkehrbares schnell, Unumkehrbares gründlich",
        p: [
          "Eine Entscheidung, die sich ohne großen Schaden korrigieren lässt, darf mit überschaubarem Aufwand getroffen werden. Bei Schritten, die sich kaum zurücknehmen lassen, etwa langfristige Bindungen, große Investitionen oder Personalentscheidungen, lohnt sich mehr Sorgfalt und der Blick von außen.",
        ],
      },
      {
        h: "Vorab scheitern lassen",
        p: [
          "Eine bewährte Übung ist die Vorab-Analyse: Stellen Sie sich vor, die Entscheidung ist in einem Jahr gescheitert, und sammeln Sie die plausibelsten Gründe. So werden Risiken sichtbar, die im Optimismus der Planung leicht untergehen.",
        ],
      },
      {
        h: "Entscheidungen festhalten",
        p: [
          "Ein kurzes Protokoll mit Datum, Optionen, Annahmen und erwarteter Wirkung hilft später beim Lernen. Wer nach einigen Monaten nachliest, erkennt, welche Annahmen sich bestätigt haben und wo das eigene Urteil systematisch zu optimistisch oder zu vorsichtig war.",
        ],
      },
    ],
  },
  {
    slug: "prozesse-digitalisieren-im-mittelstand",
    seoTitel: "Prozesse digitalisieren im Mittelstand",
    leistung: "prozesse-und-digitalisierung",
    titel: "Prozesse digitalisieren im Mittelstand: erst ordnen, dann Tools wählen",
    thema: "Führung",
    teaser: "Digitalisierung scheitert selten an der Technik, häufiger an unklaren Abläufen. Wer zuerst Prozesse klärt, wählt Werkzeuge gezielter.",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    abschnitte: [
      {
        h: "Ein Werkzeug löst keinen unklaren Ablauf",
        p: [
          "Wenn Übergaben unklar sind und Zuständigkeiten wechseln, überträgt eine neue Software das Durcheinander nur in ein anderes System. Deshalb lohnt es sich, vor der Auswahl von Werkzeugen zu beschreiben, wie Arbeit heute tatsächlich fließt.",
        ],
      },
      {
        h: "Den Ist-Zustand gemeinsam aufnehmen",
        p: [
          "Am besten gelingt das mit den Beteiligten selbst: Wer macht was, womit, wann und für wen? Schon eine einfache Skizze mit den wichtigsten Schritten zeigt, wo Informationen doppelt erfasst werden, wo Medienbrüche entstehen und wo Arbeit liegen bleibt.",
        ],
      },
      {
        h: "Engpässe vor Komfort",
        p: [
          "Nicht jeder Ablauf muss digitalisiert werden. Sinnvoll ist, mit den Stellen zu beginnen, an denen heute am meisten Zeit verloren geht oder am häufigsten Fehler entstehen. Kleine, sichtbare Verbesserungen schaffen Vertrauen im Team und Erfahrung für größere Schritte.",
        ],
      },
      {
        h: "Anforderungen formulieren, dann Werkzeuge vergleichen",
        p: [
          "Erst wenn klar ist, was ein Werkzeug leisten muss, lassen sich Angebote sinnvoll vergleichen: Welche Daten müssen fließen, wer arbeitet damit, wie fügt es sich in vorhandene Systeme ein, und was passiert mit den Daten, wenn man den Anbieter wechselt?",
        ],
      },
      {
        h: "Einführung ist Teamarbeit",
        p: [
          "Neue Abläufe setzen sich durch, wenn die Menschen, die damit arbeiten, früh einbezogen werden, eine klare Ansprechperson haben und Verantwortlichkeiten dokumentiert sind. Planen Sie Zeit für Einarbeitung und eine Überprüfung nach den ersten Wochen ein.",
        ],
      },
    ],
  },
  {
    slug: "unternehmensnachfolge-frueh-planen",
    seoTitel: "Unternehmensnachfolge früh planen",
    leistung: "strategieberatung",
    titel: "Unternehmensnachfolge früh planen: ein Fahrplan in fünf Schritten",
    thema: "Entscheidungen",
    teaser: "Eine Nachfolge braucht Zeit. Wer früh klärt, was übergeben werden soll und an wen, behält Handlungsspielraum.",
    stand: "Dezember 2026",
    datum: "2026-12-02",
    abschnitte: [
      {
        h: "Warum früh beginnen",
        p: [
          "Eine Übergabe betrifft Eigentum, Führung, Kundenbeziehungen und oft auch die private Vorsorge. Diese Themen lassen sich nicht kurzfristig ordnen. Wer rechtzeitig anfängt, kann Alternativen prüfen, statt unter Zeitdruck zu entscheiden.",
        ],
      },
      {
        h: "Schritt 1: Ziele klären",
        p: [
          "Soll das Unternehmen in der Familie bleiben, an Mitarbeitende, an einen externen Käufer oder in eine andere Struktur übergehen? Ebenso gehört dazu, welche Rolle die bisherige Führung künftig noch spielen möchte und wie die eigene Absicherung aussehen soll.",
        ],
      },
      {
        h: "Schritt 2: Das Unternehmen übergabefähig machen",
        p: [
          "Ein Betrieb, der ohne die Inhaberin oder den Inhaber läuft, ist leichter zu übergeben. Dafür helfen klare Zuständigkeiten, dokumentierte Abläufe und eine zweite Führungsebene. Auch saubere Zahlen und Verträge gehören zur Vorbereitung.",
        ],
      },
      {
        h: "Schritt 3: Nachfolgerin oder Nachfolger finden und einarbeiten",
        p: [
          "Fachliche Eignung ist nur ein Teil der Antwort. Entscheidend sind auch Motivation, Passung zur Unternehmenskultur und die Bereitschaft, Verantwortung zu übernehmen. Eine Einarbeitungsphase mit klar verteilten Rollen reduziert Risiken auf beiden Seiten.",
        ],
      },
      {
        h: "Schritt 4 und 5: Rechtliches und Finanzielles abstimmen, Übergabe gestalten",
        p: [
          "Gesellschaftsrechtliche, steuerliche und finanzielle Fragen gehören in die Hände von Fachleuten, etwa Steuerberatung und Rechtsberatung. Eine gute Beratung hilft dabei, die Fragen in eine sinnvolle Reihenfolge zu bringen und die Übergabe so zu planen, dass Kunden, Team und Geschäftspartner informiert und mitgenommen werden.",
        ],
      },
    ],
  },
];

export const wortAnzahl = (i: Insight) => i.abschnitte.flatMap((a) => [a.h, ...a.p]).join(" ").split(/\s+/).length;
export const lesezeitMin = (i: Insight) => Math.max(2, Math.round(wortAnzahl(i) / 200));
