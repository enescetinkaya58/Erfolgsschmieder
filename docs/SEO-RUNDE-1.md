# SEO- und Qualitätsrunde 1

Stand: 2. Dezember 2026, geprüft gegen den lokalen Produktionsbuild (`npm run build && npm start`, Port 3360), nicht gegen eine Vercel-Vorschau. Werkzeuge: Lighthouse (mobil: Standard-Drosselung, desktop: Preset), axe-core 4 (WCAG 2.0/2.1 A und AA plus Best Practice, Viewport 390 und 1440 px), eigener Crawler (Status, Titel, Beschreibung, Canonical, JSON-LD), headless Chrome (Fokusreihenfolge, Funnel-Durchlauf), curl (API).

> Hinweis: Die Messwerte beziehen sich auf den Stand vor dem Entfernen der Referenzen-Seite, der Kundenlogos und Zitate (keine Freigaben). `/referenzen` leitet seitdem auf `/vorgehen` um; Seitenzahlen (23 Seiten, 22 Sitemap-URLs) sind entsprechend um eins niedriger.

## 1. Test vorher

| Seite | Lighthouse mobil (Perf/A11y/BP/SEO) | LCP mobil (simuliert) | Lighthouse desktop |
|---|---|---|---|
| Startseite | 89/100/100/100 | 3,8 s | 100/100/100/100 |
| Leistung Strategieberatung | 92/100/100/100 | 3,3 s | 100/100/100/100 |
| Insight (Artikel) | 100/100/100/100 | 0,8 s | 100/100/100/100 |
| Kontakt | 92/100/100/100 | 3,4 s | 100/100/100/100 |
| Funnel | 91/98/100/100 | 3,6 s | 100/98/100/100 |

Weitere Befunde:
- **axe:** 4 Verstöße, alle auf `/funnel` (kein `main`-Landmark, Inhalt außerhalb von Landmarks). 12 weitere Seiten in beiden Viewports ohne Verstoß, inklusive Kontrast.
- **Linkcheck:** 21 Seiten per Crawl, alle Status 200, Sitemap deckungsgleich mit dem Crawl, `robots.txt`, Icons, OG-Bild erreichbar.
- **Titel/Beschreibung:** 8 Titel über 60 Zeichen (Startseite 71, Artikel 76 bis 98), Funnel ohne eigenen Titel (Standardtitel), zwei Beschreibungen zu kurz (Impressum 56, Datenschutz 59), eine zu lang (Leistungen 164).
- **Tastatur:** Sprunglink "Zum Inhalt springen" ist der erste Fokus, danach Logo, Navigation, CTA in sinnvoller Reihenfolge, Fokusring überall sichtbar. Im Funnel wird "Weiter" bis zur Auswahl bewusst übersprungen (deaktiviert).
- **Funnel und API:** Fragebogen bis zum Kontaktschritt (7 Schritte) funktioniert; ungültige POSTs (ungültige Mail, kaputtes JSON, zu lange Felder, ungültige Schlüssel) liefern 400. Es wurden keine gültigen Anfragen an Live-Dienste gesendet.

## 2. Vergleich

Methode: Seiten per curl abgerufen (HTML-Größe, Antwortzeit, Titel, Beschreibung, JSON-LD, Begriffe im HTML) und Websuche zu den Suchbegriffen. Mit Browser-User-Agent abgerufen; Horváth blockierte den Abruf (HTTP 403, Bot-Schutz), Oliver Wyman und Management Angels wurden nicht ausgewertet. Die Spalten "im HTML" zeigen nur, ob der Begriff im Quelltext vorkommt, nicht, wie gut die Seite ist.

| Anbieter | HTML / Antwort | Titel (Auszug) | Beschreibung | JSON-LD | Hinweise |
|---|---|---|---|---|---|
| [Roland Berger](https://www.rolandberger.com/de/) | 204 KB, 0,26 s | Unternehmensberatung \| Roland Berger | ja | Organization, Person, Place, WebPage, BreadcrumbList u. a. | Insights, Podcast, Karriere, FAQ-Begriffe; klare Hauptnavigation |
| [Simon-Kucher](https://www.simon-kucher.com/de) | 181 KB, 0,19 s | Beratung für Unternehmenswachstum | ja | keines im Startseiten-HTML erkannt | Case-Studies mit Kennzahlen (nicht übernommen) |
| [Kienbaum](https://www.kienbaum.com/) | 286 KB, 0,34 s | … Personal- und Managementberatung | ja | WebSite, Organization, BreadcrumbList, WebPage | Insights, Podcast, Referenzen |
| [Haufe Akademie Coaching](https://www.haufe-akademie.de/coaching) | 347 KB, 0,23 s | Haufe Business Coaching \| … | **fehlt** | nur WebSite | FAQ, Referenzen, Coach-Vermittlung, Preise/Rahmendaten transparent |
| [Greator](https://greator.com/) | 691 KB, 0,15 s | Greator \| Deine Plattform … | ja | umfangreich (Product, Review, AggregateRating, Person) | Plattform mit Bewertungen; sehr schwere Seite |
| [Sharpist](https://www.sharpist.com/local/executive-coaching-berlin) | 141 KB, 0,22 s | "Sharpist Website" | **fehlt** | keines | schwacher Titel trotz lokaler Seite für "Executive Coaching Berlin" |
| Horváth | nicht messbar (403) | | | | Menü laut Suchergebnis: Cases, Insights, Core Offering, Team, Karriere |
| Verzeichnisse (OMR Reviews, Clutch, Noomii, Das Örtliche) | | | | | dominieren die Suchergebnisse für "Unternehmensberatung Berlin" und "Business Coaching Berlin" |
| Kleinere Berliner Anbieter (MP Sales Consulting, Reveniu, Iskander Business Partner, cm&p) | nur über Websuche gesehen, nicht abgerufen | | | | Themenfokus Vertrieb/CRM/Performance-Marketing im Mittelstand |
| **360 Wealth & Performance** (lokal) | 122 KB (Startseite), lokal | Beratung & Coaching Berlin | ja | Organization, Person, Service, FAQPage, Article, BreadcrumbList, WebSite | keine Fallstudien, keine Bewertungen, keine Kennzahlen |

**Einordnung:**
- **Technik:** Schnell, leicht, zugänglich und im Schema mindestens auf Niveau der Großen (diese Seite ist technisch besser als mehrere Vergleichsseiten).
- **Inhaltstiefe:** Mit vier Leistungsseiten, sechs Insights, FAQ und Team solide für eine junge Marke, aber deutlich dünner als die Insights-Archive der Großen. Die Insights sind der Hebel für Long-Tail.
- **Vertrauen:** Größte Lücke. Die Großen und Coaching-Plattformen zeigen Fallstudien, Bewertungen, Verbandszugehörigkeiten oder Kennzahlen. 360 zeigt aus Beleggründen bewusst keine; ohne Interviews (`docs/REFERENZEN-INTERVIEW.md`) bleibt das offen.
- **Funnel:** Der Fragebogen im Stil einer Qualifizierung ist bei Beratungen selten; Wettbewerber setzen auf Kontaktformular oder Matching. Das ist ein Unterscheidungsmerkmal, aber auch eine Hürde (7 Schritte, Telefonnummer ist Pflicht).
- **Lokales:** Für Reinickendorf/Berlin-Reinickendorf liefert Suggest nur "coaching berlin reinickendorf". Lokale Seiten mit eigener Anfahrt und Beschreibung fehlen den meisten Anbietern.

## 3. Maßnahmen (umgesetzt)

| Bereich | Änderung |
|---|---|
| Titel und Beschreibung | Startseite "Beratung & Coaching Berlin", Leistungen mit Schlüsselbegriff im Titel (z. B. "Strategieberatung Mittelstand Berlin", "Existenzgründungsberatung Berlin", "Business Coaching Berlin"), alle Beschreibungen 109 bis 153 Zeichen, Insight-Titel auf Kurztitel (`seoTitel`), Funnel mit eigenem Titel |
| H1 und Hero | H1 je Seite genau eine, Hero-Eyebrow der Startseite nennt "Unternehmensberatung und Coaching in Berlin" |
| Interne Verlinkung | Insights verlinken auf die passende Leistung und das Erstgespräch, Leistungsseiten zeigen "Passende Insights", Brotkrumen auf Leistungs- und Insight-Seiten, Insights im Footer-Menü |
| Schema | WebSite (global), Organization mit zwei Personen, AboutPage mit Person-Einträgen auf der Teamseite, Service mit `serviceType`, BreadcrumbList, Article, FAQPage |
| Inhalte | Zwei neue Insights passend zum Keyword-Mapping (Prozesse, Nachfolge), zwei neue FAQ (Kosten, Beratung gegenüber Coaching), siehe `docs/KEYWORDS.md` |
| Indexierung | Funnel `noindex, follow` und aus der Sitemap entfernt (dünner Inhalt, Fragebogen) |
| Barrierefreiheit | Funnel erhält `main`-Landmark |
| Performance | Hero-Bild mit `preload` und `fetchPriority="high"`, Logo nur in der Kopfzeile vorgeladen, Hero-Text beginnt nicht mehr bei Deckkraft 0 |

## 4. Test nachher

| Seite | Lighthouse mobil (Perf/A11y/BP/SEO) | LCP mobil (simuliert / beobachtet) | Lighthouse desktop |
|---|---|---|---|
| Startseite | 90 bis 100 / 100 / 100 / 100 (3 Läufe: 100, 100, 90) | 0,9 bis 3,6 s / 0,12 s | 100/100/100/100 |
| Leistung Strategieberatung | 91 bis 93 / 100 / 100 / 100 | 3,3 bis 3,4 s / 0,09 s | 100/100/100/100 |
| Insight (Artikel) | 100/100/100/100 | 0,8 s | 100/100/100/100 |
| Kontakt | 91 bis 92 / 100 / 100 / 100 | 3,3 bis 3,5 s / 0,09 s | 100/100/100/100 |
| Funnel | 90 / 100 / 100 / **66** | 3,6 s | 100/100/100/**66** |

- **Funnel SEO 66:** gewollt, Lighthouse meldet die bewusste `noindex`-Anweisung.
- **LCP mobil:** Die simulierte Drosselung schwankt zwischen 0,9 und 3,6 s, obwohl das Hero-Bild nur rund 20 KB groß ist und die beobachtete Zeit bei etwa 0,1 s liegt. Das ist ein Messartefakt der Simulation, keine Verschlechterung im Browser. Eine echte Messung (Vercel-Vorschau, Chrome UX Report nach Livegang) steht aus.
- **axe:** 0 Verstöße auf allen geprüften Seiten und beiden Viewports (Stichprobe nach den Änderungen: Startseite, Coaching-Leistung, neuer Insight, Team, Kontakt, Funnel, Referenzen; die übrigen Seiten wurden vor den Änderungen ohne Verstoß geprüft).
- **Crawl:** 23 Seiten, alle Status 200; Sitemap 22 URLs, alle erreichbar; Titel maximal 65 Zeichen (3 Seiten über 60), Beschreibungen 109 bis 153 Zeichen; je Seite genau ein H1, Canonical auf allen indexierbaren Seiten, keine Bilder ohne Alt-Text.
- **Funnel und API:** bis zum Kontaktschritt durchgeklickt, ungültige POSTs liefern 400. Lint und Build grün.
- Kein horizontales Scrollen bei 390 und 1440 px auf 13 Seiten.

## 5. Offen
- Messung gegen eine echte Vorschau-URL und später gegen Livedaten (Search Console, CrUX).
- Volumendaten für Keywords (DataForSEO war nicht verbunden).
- Fallstudien, Bewertungen, Verbandszugehörigkeiten (Vertrauen); Autor-Person bei Insights; Google-Unternehmensprofil nach Klärung des Standorts.
- Offene Rechtsdaten blockieren weiter den Produktionsbuild (`scripts/check-legal.mjs`).
