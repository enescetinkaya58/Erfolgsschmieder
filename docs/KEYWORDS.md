# Keyword-Recherche 360 Wealth & Performance (Runde 1)

Stand: 2. Dezember 2026. **Kein Suchvolumen, kein Wettbewerbswert:** DataForSEO war nicht verbunden, es wurden keine Zahlen geschätzt. Quellen: Google-Suggest (`suggestqueries.google.com`, Sprache de, Land DE, abgerufen per curl) und eine Websuche zu den SERP-Typen. Suggest zeigt nur, dass Suchanfragen existieren und wie sie sich fortsetzen, nicht wie häufig sie sind. Rohdaten der Abfragen: siehe Tabelle unten.

## Seeds und Suggest-Ergebnisse (Auszug, unverändert aus der Abfrage)

| Seed | Google-Suggest-Fortsetzungen |
|---|---|
| unternehmensberatung berlin | …liste, …jobs, …praktikum, …werkstudent, …mitte, …charlottenburg, …kudamm |
| business coaching berlin | …ausbildung berlin, …frauen berlin, systemisches business coaching berlin |
| executive coaching berlin | (nur der Seed selbst) |
| führungskräfte coaching berlin | …frauen berlin |
| coaching berlin | …mitte, …avgs, …frauen, …pankow, …steglitz, …wedding, …jobcenter, …berufliche neuorientierung |
| coaching reinickendorf | coaching berlin reinickendorf |
| unternehmer coaching | …gmbh, …für landwirte, …master coaching (Fremdmarken) |
| unternehmer mentoring | unternehmertum mentoring, … (Fremdmarken) |
| existenzgründung beratung berlin | existenzgründungsberatung berlin |
| unternehmensnachfolge beratung | …hamburg, …stuttgart, …berlin, …ihk, beratungskosten …betriebsausgaben |
| was kostet unternehmensberatung | …eine stunde unternehmensberatung |
| business coaching kosten | (Kostenfragen existieren) |
| delegieren lernen führungskraft | delegieren lernen als führungskraft |
| entscheidungen treffen unter unsicherheit | (Seed bestätigt) |
| prozesse digitalisieren mittelstand | (Seed bestätigt) |
| finanzplanung unternehmer | finanzplanung für unternehmer |
| vermögensaufbau beratung | nur Personen-/Markennamen |
| leistungscoaching, performance coaching unternehmer, strategieberatung mittelstand, vertrieb skalieren beratung, mittelstand beratung berlin, unternehmensberatung reinickendorf | keine oder nur der Seed selbst (Nischen- oder Long-Tail-Begriffe, Suggest liefert nichts) |

SERP-Typ laut Websuche: Für "Unternehmensberatung Berlin" und "Business Coaching Berlin" dominieren Verzeichnisse (OMR Reviews, Clutch, Noomii, StepStone, Das Örtliche) und große Anbieter. Reine Brand-Seiten kleinerer Beratungen sind selten. Das spricht für Long-Tail, lokale Zusätze und Informationsinhalte statt für den Head-Term.

## Intent-Cluster und Zuordnung

| Cluster | Keywords (Beispiele) | Intent | Zielseite | Status |
|---|---|---|---|---|
| Marke und Kern lokal | Unternehmensberatung Berlin, Beratung und Coaching Berlin | kommerziell, lokal | `/` (Title, Hero-Eyebrow, Beschreibung) | umgesetzt |
| Strategie / Mittelstand | Strategieberatung Mittelstand, Unternehmensberatung Mittelstand | kommerziell | `/leistungen/strategieberatung` | Title und Beschreibung angepasst |
| Nachfolge | Unternehmensnachfolge Beratung (Berlin) | kommerziell + informativ | Leistung Strategieberatung, Insight "Unternehmensnachfolge früh planen" | Insight neu, interne Verlinkung |
| Vertrieb | Vertriebsberatung Mittelstand, Vertrieb aufbauen | kommerziell | `/leistungen/vertrieb-und-skalierung` | Title angepasst |
| Prozesse | Prozessoptimierung, Prozesse digitalisieren Mittelstand | kommerziell + informativ | `/leistungen/prozesse-und-digitalisierung`, Insight "Prozesse digitalisieren im Mittelstand" | Insight neu |
| Gründung | Existenzgründungsberatung Berlin | kommerziell, lokal | `/leistungen/existenzgruendung` | Title angepasst |
| Coaching | Business Coaching Berlin, Unternehmer Coaching, Mentoring Unternehmer, Führungskräfte Coaching Berlin | kommerziell, lokal | `/leistungen/coaching-und-mentoring`, `/ueber-uns` (Jerome Deres) | Title angepasst |
| Coaching lokal | Coaching Reinickendorf | lokal | `/kontakt` (Anfahrt, Reinickendorf), Startseite | Suggest bestätigt Begriff "coaching berlin reinickendorf" |
| Führung | Delegieren lernen als Führungskraft, Selbstführung | informativ | Insights "Delegieren als Führungskraft", "Leistung nachhaltig entwickeln" | vorhanden |
| Entscheidungen | Entscheidungen treffen unter Unsicherheit | informativ | Insight "Entscheidungen unter Unsicherheit" | vorhanden |
| Finanzen (informativ) | Finanzplanung für Unternehmer, Vermögen aufbauen | informativ | Insight "Vermögen aufbauen: erst der Überblick" (mit Hinweis "keine Anlageberatung") | vorhanden |
| Preisfragen | Was kostet Unternehmensberatung, Business Coaching Kosten | informativ, transaktional | FAQ "Was kostet eine Zusammenarbeit?" (ohne Preise, da keine freigegeben sind) | FAQ neu |
| Abgrenzung | Beratung oder Coaching | informativ | FAQ "Unterschied zwischen Beratung und Coaching" | FAQ neu |

## Bewusst nicht bedient
- **Ausbildung, Jobs, Praktikum, Werkstudent, AVGS, Jobcenter, berufliche Neuorientierung:** anderer Intent, kein Angebot.
- **"Vermögensaufbau Beratung", Anlageberatung, Rendite:** Erlaubnispflicht ungeklärt (siehe `docs/OFFENE-BELEGE.md`); nur allgemeine Information in Insights, keine Landingpage.
- **Fremdmarken** (z. B. in "unternehmer master coaching").
- **Leistungscoaching, Performance Coaching Unternehmer:** Suggest ohne Treffer; als Begriff im Insight "Leistung nachhaltig entwickeln" und auf der Coaching-Seite sachlich verwendbar, aber kein eigener Fokus ohne Volumendaten.

## Lücken und nächste Schritte
1. Volumen und Wettbewerb nachziehen, sobald DataForSEO oder die Search Console verfügbar ist; erst dann Priorisierung.
2. Nach Livegang: Google Search Console und Bing Webmaster einrichten, Sitemap einreichen, Anfragen nach 4 bis 8 Wochen auswerten.
3. Lokale Signale: Google-Unternehmensprofil für die Anschrift (erst, wenn Standort und Empfang geklärt sind), Einträge in Verzeichnissen (OMR Reviews, Clutch) nur mit echten Bewertungen.
4. Inhalte mit Belegen: Fallstudien (siehe `docs/REFERENZEN-INTERVIEW.md`) sind der größte offene Vertrauens- und Ranking-Hebel.
5. Autorenzuordnung der Insights (Person statt Organisation) nach Freigabe der Biografien.
