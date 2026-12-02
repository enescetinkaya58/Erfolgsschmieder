# Offene Belege und Platzhalter (Rebrand 360 Wealth & Performance)

Stand: Rebrand-Branch `claude/rebrand-360`. **Nicht mergen, bis `src/lib/site.ts` ausgefüllt ist.**

## 1. Rechtsdaten der 360 Wealth & Performance GmbH (Platzhalter `[noch offen]`)

Alle Felder stehen an **einer** Stelle: `SITE` in `src/lib/site.ts`. Impressum, Datenschutz, Footer, Kontakt und JSON-LD lesen sie von dort. Platzhalter erscheinen sichtbar markiert; im JSON-LD werden offene Felder weggelassen.

| Feld | Verwendet in |
|---|---|
| `strasse`, `plz`, `ort` | Impressum, Datenschutz, Footer, Kontakt, JSON-LD (Adresse) |
| `vertretung` (Geschäftsführer) | Impressum, Datenschutz |
| `registergericht`, `registernummer` | Impressum |
| `ustId` | Impressum, JSON-LD (`vatID`) |
| `aufsicht` (Aufsichtsbehörde, Erlaubnisse, berufsrechtliche Angaben) | Impressum |
| `inhaltlichVerantwortlich` (Name und Anschrift) | Impressum |

Unverändert gelassen: Telefon 030 7095 7015 (gehört zur bisherigen Seite, bei Bedarf in `SITE.tel` / `SITE.telHref` ändern), E-Mail `info@erfolgsschmieder.de`, Domain.

**Sicherung:** `npm run build` ruft `scripts/check-legal.mjs` auf. Bei `VERCEL_ENV=production` (oder `REQUIRE_LEGAL=1`) bricht der Build ab, solange ein Feld `OPEN` ist. Vorschau-Deployments laufen weiter. Alte Produktion bleibt dann online.

Nach dem Ausfüllen rechtlich prüfen lassen (Agent `recht`): Das Impressum nennt weiterhin "§ 5 TMG" und "§ 55 Abs. 2 RStV" (seit 2024 DDG und MStV); der Text wurde bewusst nicht inhaltlich geändert. Die Datenschutzerklärung wurde nur beim Verantwortlichen angepasst.

## 2. Aussagen aus main, die einen Beleg brauchen (unverändert übernommen)

- "5,0 Google Bewertung" (Referenzen, Über uns) und das Sternesymbol bei Kundenstimmen. Die Bewertung gehört vermutlich zur bisherigen Firma, Quelle und Zuordnung zur neuen GmbH klären.
- Drei Kundenzitate (Emsal Gruppe, "Gastronomie Berlin", Solar Star GmbH): Freigabe der Zitierten fehlt.
- "8+ bekannte Kundenunternehmen" und die Kundenlogos (Freigabe zur Logo-Nutzung).
- "Zertifizierter Sachverständiger für Photovoltaik & Stromspeicher" (Zertifikat/Stelle nennen).
- "Experte für Versicherung, Immobilien & Skalierung", "Versicherungsmakler" (FAQ, Leistung Solar/Versicherung): Erlaubnis nach § 34d GewO gehört ggf. zur alten Firma; für die neue GmbH klären und unter `aufsicht` eintragen, falls Versicherungsvermittlung weiter angeboten wird.
- "Seit 2017 unternehmerisch tätig", "CTN GmbH gegründet 2021", "Gründer & Geschäftsführer der CTN GmbH": Historie des Gründers; Entscheidung nötig, ob die alte Firmierung hier genannt bleiben soll.
- Team: Jerome Deres (Business Master Coach), Jeannette Klüsener (Dipl.-Finw. (FH), Steuerberaterin): Einwilligung und Titel prüfen, ob sie für die neue GmbH tätig sind.
- Hinweis "Die Bilder auf dieser Seite sind KI-generierte Illustrationen" steht weiter im Footer. Das Gründerfoto (`gruender.webp`) wirkt wie ein reales Foto; Herkunft bestätigen.

## 3. Sonstiges

- `src/lib/agent.ts`: Prompt enthält keine Anschrift mehr (alte Adresse entfernt, Verweis aufs Impressum). Teamnamen "Mahmoud, Elif" und Kundenliste unverändert.
- Absender `funnel@` / `enes@erfolgsschmieder.de` unverändert (Domain bleibt); Anzeigename des Funnel-Absenders ist neu.
- Nicht mehr verwendete Bilder: `public/bilder/haende.webp`, `public/bilder/glut.webp` (Schmiede-Motive), bewusst nicht gelöscht.
