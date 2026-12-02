# Offene Belege und Entscheidungen (Rebrand 360 Wealth & Performance)

Stand: Branch `claude/rebrand-360`. Die 360 Wealth & Performance GmbH ist eine eigene Gesellschaft **i. G.**; die CTN GmbH besteht getrennt davon. Die Seite behauptet deshalb keine Kunden, Referenzen, Zitate, Kennzahlen oder Firmenhistorie.

## 1. Rechtsdaten

Alle Rechtsdaten stehen zentral im Objekt `SITE` in `src/lib/site.ts` (Impressum, Datenschutz, Footer, Kontakt, JSON-LD). Aktueller Stand:

| Feld | Stand | Offen |
|---|---|---|
| Firma | "360 Wealth & Performance GmbH i. G." | Zusatz "i. G." entfällt nach Eintragung |
| Anschrift | Provinzstraße 40a, 13409 Berlin | Standort-Fragen siehe Abschnitt 5 |
| Vertretung, Verantwortlicher | eingetragen (von Auftraggeber vorgegeben) | rechtlich gegenlesen |
| Register | "noch nicht eingetragen" / "wird nach der Eintragung ergänzt" | Daten nach Eintragung |
| **USt-ID** | "wird nach Vergabe ergänzt" | Die USt-ID DE348809822 gehört der CTN, nicht der 360 i. G.; nach Vergabe in `ustId` eintragen, im JSON-LD erscheint sie dann automatisch (`vatID`) |
| Aufsicht | Hinweis "nicht erlaubnispflichtig" (von Auftraggeber vorgegeben) | siehe Abschnitt 2 (Versicherung, Anlage) |
| Telefon, E-Mail | 030 7095 7015 (bisherige Nummer), `info@erfolgsschmieder.de` | prüfen, ob die Nummer der 360 gehört |

**Sicherung:** `scripts/check-legal.mjs` sperrt den Produktionsbuild nur bei Feldern mit `OPEN` ("[noch offen]"). Einträge wie "wird nach Vergabe ergänzt" sperren nicht.

## 2. Leistungsumfang und Erlaubnisse

- Die Leistung "Solar, Versicherung & Immobilien" und die Vermögens-Insights sind allgemeine Beratung/Information. Persönliche Qualifikationen ("Sachverständiger für Photovoltaik", Erfahrung in Versicherungsvermittlung) stehen **nicht mehr** auf der Seite, weil kein Beleg für die 360 vorliegt. Falls Versicherungsvermittlung oder Anlageberatung angeboten werden soll: Erlaubnis (§ 34d/§ 34f GewO, § 32 KWG) prüfen, bevor die Seite das ausdrücklich bewirbt. Die Aussage "nicht erlaubnispflichtig" im Impressum setzt voraus, dass dies nicht angeboten wird.
- Der Funnel enthält Antwortoptionen zu Branchen (z. B. "Gastronomie & Hotellerie"); das sind Auswahlfelder, keine Aussagen zu Kunden.

## 3. Personen

Auf der Seite: "E. Cetinkaya" und "Jerome Deres", beide "Partner, Founder & CEO" (Vorgabe). Die Kurzprofile nennen nur Rolle und neutrale Schwerpunkte, **keine Firmenhistorie** (CTN GmbH, Gründungsjahre, Bewertungen und "Seit 2017" sind entfernt; "Seit 2017" ist als persönliche Aussage nicht belegt).

| Aussage | Quelle | Offener Beleg |
|---|---|---|
| E. Cetinkaya: begleitet Unternehmer bei Strategie, Vertrieb, Prozessen und Skalierung | Leistungsangebot der Seite | Bestätigen |
| Jerome Deres: Coach und Mentor, Schwerpunkt Klarheit, Führung, Skalierung | früherer Seitentext (neutral gefasst, ohne Titel, Zertifikate, Zahlen) | Profil bestätigen |
| Portraits | `public/bilder/gruender.webp`, `public/images/team-jerome.jpg` aus main | Einwilligung beider Personen; Herkunft von `gruender.webp` klären (Foto oder KI-Bild) |

Nicht auf die Seite übernommen: Hinweise aus internen Notizen zu Finanz-/Wealth-Schwerpunkten und Gesellschafterstruktur (Erlaubnisfragen, Abschnitt 2). Die Vertretung im Impressum nennt den Vornamen (rechtlich erforderlich); die Absenderadresse `enes@erfolgsschmieder.de` im Funnel bleibt technisch bestehen, der Anzeigename ist "E. Cetinkaya".

## 4. Referenzen und Kunden: entfernt

Entfernt (Stand dieser Runde): Seite `/referenzen` (leitet auf `/vorgehen` um, nicht in Navigation, Sitemap und Footer), Kundenlogos (Dateien gelöscht), Zitate (auch die anonymisierten), Kennzahlen und der Abschnitt "Stimmen" auf der Startseite, Aussagen wie "Vertrauen von …" und "Erfahrung in Gastronomie, Dienstleistung und Energiebranche", "Unternehmer, die zu uns kommen".

Beibehalten und vorbereitet: Fallstudien-Vorlage `src/components/Fallstudie.tsx` (ohne Daten, nicht eingebunden) und `docs/REFERENZEN-INTERVIEW.md`. Sobald echte Projekte der 360 vorliegen: Seite `/referenzen` neu anlegen, Redirect in `next.config.ts` entfernen, Navigation und Sitemap ergänzen. Jede Nennung braucht Zustimmung, Logofreigabe, Zitatfreigabe und Ergebnisbeleg.

## 5. Büro, Fotos und Anschrift

- **Offene Fragen:** Ist der Standort ein Coworking-Raum? Gibt es Gäste- und Kundenempfang vor Ort? Gelten Termine nur nach Vereinbarung? Bis zur Klärung steht nur "Beratung in Berlin-Reinickendorf" und "Termine nach Vereinbarung", ohne Aussagen wie "Firmensitz" oder "Büro seit".
- **Bildrechte:** Fotos vom Büro (`public/buero/`) hat E. Cetinkaya selbst aufgenommen. Die Person im Hintergrund ist nicht zu sehen (Bild mit Person nicht verwendet bzw. weggeschnitten), ebenso Hoftor-Briefkasten, Schuhe, Jacken, Kabel und Küchengeräte. Dezentes Grading Richtung Markenfarben, WebP, je unter 220 KB.
- Footer-Hinweis: Stadt- und Leistungsbilder sind KI-generierte Illustrationen; die Fotos der Büroräume sind eigene Aufnahmen.

## 6. Insights

Sechs allgemeine Fachartikel (`src/lib/insights.ts`), Stand Dezember 2026, ohne Zahlen, Renditeaussagen oder Produktempfehlungen, Verfasser ist die Organisation. Redaktionell und, beim Vermögensartikel, rechtlich gegenlesen lassen. Der Funnel steht auf `noindex` und ist nicht in der Sitemap (`src/app/funnel/layout.tsx`, `src/app/sitemap.ts`).

## 7. Umgebung für den Livegang (Vercel)

Variablen laut Code: `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_KEY`. Resend-Absender `funnel@` und `enes@erfolgsschmieder.de` für die Domain verifizieren.
