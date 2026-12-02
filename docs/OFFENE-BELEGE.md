# Offene Belege und Platzhalter (Rebrand 360 Wealth & Performance)

Stand: Rebrand-Branch `claude/rebrand-360`. **Nicht mergen, bis `src/lib/site.ts` ausgefüllt ist.**

## 1. Rechtsdaten der 360 Wealth & Performance GmbH (Platzhalter `[noch offen]`)

**Eingetragen:** Anschrift Provinzstraße 40a, 13409 Berlin (`strasse`, `plz`, `ort`). Die Anschrift der CTN Immobilien und Versicherung GmbH steht nirgends mehr auf der Seite.

Die übrigen Felder stehen an **einer** Stelle: `SITE` in `src/lib/site.ts`. Impressum, Datenschutz, Footer, Kontakt und JSON-LD lesen sie von dort. Platzhalter erscheinen sichtbar markiert; im JSON-LD werden offene Felder weggelassen.

| Feld | Verwendet in |
|---|---|
| `vertretung` (Geschäftsführer) | Impressum, Datenschutz |
| `registergericht`, `registernummer` | Impressum |
| `ustId` | Impressum, JSON-LD (`vatID`) |
| `aufsicht` (Aufsichtsbehörde, Erlaubnisse, berufsrechtliche Angaben) | Impressum |
| `inhaltlichVerantwortlich` (Name und Anschrift) | Impressum |

Unverändert gelassen: Telefon 030 7095 7015 (gehört zur bisherigen Seite, bei Bedarf in `SITE.tel` / `SITE.telHref` ändern), E-Mail `info@erfolgsschmieder.de`, Domain.

**Sicherung:** `npm run build` ruft `scripts/check-legal.mjs` auf. Bei `VERCEL_ENV=production` (oder `REQUIRE_LEGAL=1`) bricht der Build ab, solange ein Feld `OPEN` ist. Vorschau-Deployments laufen weiter. Alte Produktion bleibt dann online.

Nach dem Ausfüllen rechtlich prüfen lassen (Agent `recht`): Das Impressum nennt weiterhin "§ 5 TMG" und "§ 55 Abs. 2 RStV" (seit 2024 DDG und MStV); der Text wurde bewusst nicht inhaltlich geändert. Die Datenschutzerklärung wurde nur beim Verantwortlichen angepasst.

## 2. Aussagen aus main, die einen Beleg brauchen

Personen- und Referenz-Aussagen siehe Abschnitte 4 und 5. Weitere übernommene Aussagen:

- "Zertifizierter Sachverständiger für Photovoltaik & Stromspeicher" und Erfahrung in Versicherungsvermittlung (Leistung Solar/Versicherung, FAQ, Team): Zertifikat/Stelle nennen; Erlaubnis nach § 34d GewO gehört ggf. zur alten Firma und ist für die neue GmbH zu klären (Eintrag unter `aufsicht`).
- "Experte für Versicherung, Immobilien & Skalierung": Beleg oder Streichung.
- Hinweis "Die Bilder ... KI-generiert" im Footer ist angepasst (Stadt- und Leistungsbilder KI, Büro-Fotos eigene Aufnahmen).

## 3. Sonstiges

- `src/lib/agent.ts`: Prompt enthält keine Anschrift mehr (alte Adresse entfernt, Verweis aufs Impressum). Teamnamen entfernt (nur die zwei Partner genannt), Kundenliste unverändert.
- Absender `funnel@` / `enes@erfolgsschmieder.de` unverändert (Domain bleibt); Anzeigename des Funnel-Absenders ist neu.
- Nicht mehr verwendete Bilder: `public/bilder/haende.webp`, `public/bilder/glut.webp` (Schmiede-Motive), bewusst nicht gelöscht.

## 4. Personen und Biografien (Stand der Überarbeitung auf zwei Partner)

Auf der Seite erscheinen nur "E. Cetinkaya" und "Jerome Deres", beide als "Partner, Founder & CEO" (Vorgabe). Jeannette Klüsener und weitere Personen sind aus Texten, Bildern und Prompts entfernt (`public/images/team-jeannette.jpg` gelöscht). Hinweis: Absenderadresse `enes@erfolgsschmieder.de` im Funnel bleibt technisch bestehen (Mail-Konto), nur der Anzeigename ist "E. Cetinkaya".

| Aussage auf der Seite | Quelle | Offener Beleg |
|---|---|---|
| E. Cetinkaya: seit 2017 unternehmerisch in Berlin aktiv; mit der CTN GmbH Unternehmen in Beratung, Versicherung, Immobilien, erneuerbaren Energien aufgebaut | bisheriger Seitentext in main (früheres Team-Modul) | Bestätigen; Entscheidung, ob "CTN GmbH" genannt bleibt |
| E. Cetinkaya: Sachverständiger für Photovoltaik und Stromspeicher, Erfahrung in Versicherungsvermittlung (FAQ, Leistung Solar/Versicherung) | bisheriger Seitentext in main | Zertifikat/Stelle, ggf. Erlaubnis nach § 34d GewO |
| Jerome Deres: Coach und Mentor, Schwerpunkt Klarheit, Führung, Skalierung ("Clarity, Leadership, Scale") | bisheriger Seitentext in main; Formulierung auf Vorgabe neutral gehalten | Bestätigung des Profils; Titel wie "Master", Zertifikate, Zahlen bewusst weggelassen |
| Fotos beider Personen | `public/bilder/gruender.webp`, `public/images/team-jerome.jpg` aus main | Einwilligung zur Veröffentlichung; bei `gruender.webp` Herkunft klären (Foto oder KI-Bild) |

Abweichungen in den Vault-Notizen (nicht auf die Seite übernommen): Der Vault (`Erfolgsschmieder/360 Wealth and Performance GmbH.md`, `Personen/Jerome.md`, MOC "360 Wealth & Performance") führt die GmbH als "in Gründung", nennt Jerome Deres als Gesellschafter/Geschäftsführer und beschreibt als Schwerpunkte Wealth Management, Investments, Finanzplanung, Vermögensaufbau plus Coaching. Daraus folgt: (a) Impressum braucht die Angabe zum Gründungsstand ("i. G." bis zur Eintragung) und die tatsächlich Vertretungsberechtigten, (b) Wealth-Management-/Anlageleistungen sind nicht als Angebot auf die Seite übernommen, weil dafür regulatorische Erlaubnisse zu klären sind (Insights sind ausdrücklich allgemeine Information, keine Anlageberatung).

## 5. Referenzen (Beleg-Status je Eintrag)

Quelle aller Einträge: bisherige Seite in main (`BRANCHEN_KUNDEN`, `Referenzen.tsx`). Im Vault und in den gesichteten Projektordnern wurde kein zusätzlicher Beleg gefunden.

| Referenz | Sichtbarkeit jetzt | Fehlender Beleg |
|---|---|---|
| Kundenlogos: Emsal Gastro, Hasir Nollendorfplatz, Beef & Grill Club by Hasir, Pascarella, Solar Star GmbH, Fitomat, Star Tours, Cizgi Rent a Car | sichtbar (wie in main) | Zustimmung zur Nennung, Logofreigabe, Nachweis der Zusammenarbeit; Klärung, ob einzelne Unternehmen nahestehend sind (dann offen kennzeichnen) |
| Zitat 1 ("In 3 Monaten mehr bewegt ...") | sichtbar, anonymisiert ("Geschäftsführung, Gastronomie-Gruppe"; vorher "Emsal Gruppe") | Zitatfreigabe, Zuordnung |
| Zitat 2 ("Endlich ein Berater ...") | sichtbar, anonymisiert ("Inhaber, Gastronomie, Berlin") | Zitatfreigabe |
| Zitat 3 ("Die Kombination ...") | sichtbar, anonymisiert ("Geschäftsführer, Energiebranche"; vorher "Solar Star GmbH") | Zitatfreigabe, Zuordnung |
| "5,0 Google Bewertung", Sternesymbole, "8+ bekannte Kundenunternehmen" | **entfernt** (kein Beleg, Bewertung gehört nicht zur neuen GmbH) | Quelle und Zuordnung, falls wieder gewünscht |
| Fallstudien | keine; Vorlage und Hinweis "in Vorbereitung" | Interviews nach `docs/REFERENZEN-INTERVIEW.md` |

## 6. Büro, Fotos und Anschrift

- **Anschrift:** Provinzstraße 40a, 13409 Berlin (Vorgabe). Die Frohnauer Str. 3 und die Spielhagenstraße 7 gehören zur CTN Immobilien und Versicherung GmbH und stehen nicht auf der Seite.
- **Offene Fragen:** Ist der Standort ein Coworking-Raum? Gibt es Gäste- und Kundenempfang vor Ort? Gelten Termine nur nach Vereinbarung? Bis zur Klärung steht auf der Seite nur "Beratung in Berlin-Reinickendorf" und "Termine nach Vereinbarung", ohne Aussagen wie "Firmensitz" oder "Büro seit".
- **Bildrechte:** Fotos vom Büro (`public/buero/`) hat E. Cetinkaya selbst aufgenommen. Die Person im Hintergrund ist nicht zu sehen (Bild mit Person nicht verwendet bzw. weggeschnitten), ebenso Hoftor-Briefkasten, Schuhe, Jacken, Kabel und Küchengeräte (Bilder 05, 11 und weitere nicht genutzt, Ausschnitte der Bilder 06, 13, 14, 16). Dezentes Grading Richtung Markenfarben, WebP, je unter 220 KB.
- Footer-Hinweis: Stadt- und Leistungsbilder sind weiter KI-generierte Illustrationen; die Fotos der Büroräume sind als eigene Aufnahmen ausgewiesen.

## 7. Insights

Sechs allgemeine Fachartikel (`src/lib/insights.ts`), Stand Dezember 2026, ohne Zahlen, Renditeaussagen oder Produktempfehlungen. Redaktionell und, beim Vermögensartikel, rechtlich gegenlesen lassen; Stand-Hinweise bei Änderungen aktualisieren.

Die Insights nennen als Verfasser die Organisation (kein Personenname), weil Biografien noch nicht freigegeben sind. Der Funnel ist auf `noindex` gestellt und nicht in der Sitemap; das bei Bedarf in `src/app/funnel/layout.tsx` und `src/app/sitemap.ts` ändern.

## 8. Umgebung für den Livegang (Vercel)
Benötigte Variablen laut Code: `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_KEY`. Resend-Absender `funnel@` und `enes@erfolgsschmieder.de` müssen für die Domain verifiziert sein.
