# Offene Belege und Entscheidungen (Rebrand 360 Wealth & Performance)

Stand: Branch `claude/rebrand-360`. Die 360 Wealth & Performance GmbH ist die **umbenannte CTN Immobilien und Versicherung GmbH** (dieselbe Gesellschaft, keine Neugründung). Kunden-, Referenz- und Zitataussagen stehen nicht auf der Seite, weil keine Freigaben vorliegen.

## 1. Rechtsdaten (zentral in `src/lib/site.ts`, Objekt `SITE`)

| Feld | Stand |
|---|---|
| Firma | 360 Wealth & Performance GmbH, mit Hinweis "bisher: CTN Immobilien und Versicherung GmbH" in Impressum, Datenschutz und Footer-Rechtszeile (nicht in Seitentitel oder Logo) |
| Anschrift | Provinzstraße 40a, 13409 Berlin |
| Vertretung | Enes Cetinkaya und Jerome Deres, jeweils Geschäftsführer und vertretungsberechtigt |
| Register | Amtsgericht Charlottenburg (Berlin), HRB 235172 B |
| USt-ID | DE348809822 |
| Aufsicht | Tätigkeit nicht erlaubnispflichtig, keine Aufsichtsbehörde |
| Verantwortlicher (Inhalt) | Enes Cetinkaya, Provinzstraße 40a, 13409 Berlin |
| Telefon, E-Mail | 030 7095 7015, info@erfolgsschmieder.de |
| JSON-LD | `legalName` 360 Wealth & Performance GmbH, `alternateName` CTN Immobilien und Versicherung GmbH, `vatID`, Adresse |

`scripts/check-legal.mjs` sperrt den Produktionsbuild nur bei Feldern mit "[noch offen]"; aktuell ist keines offen.

**Zu bestätigen (Anwalt/Notar), bevor die Seite live geht:**
- Umfirmierung (Gesellschafterbeschluss, Anmeldung, Eintragung) und Sitzverlegung nach Provinzstraße 40a müssen im Handelsregister stehen oder beantragt sein. Bis zur Eintragung ist der Hinweis "bisher: CTN Immobilien und Versicherung GmbH" zwingend sinnvoll; danach die Registerdaten gegen den aktuellen Auszug prüfen.
- Jerome Deres als Geschäftsführer ist laut Handelsregister zu bestätigen.
- Impressum und Datenschutz rechtlich gegenlesen (Verweise auf DDG/MStV sind gesetzt).
- Gehört die Telefonnummer 030 7095 7015 der Gesellschaft?

## 2. Leistungsumfang und Erlaubnisse
- Aussagen aus main zu Qualifikationen stehen wieder auf der Seite (Leistung Solar/Versicherung, FAQ): "Sachverständiger für Photovoltaik und Stromspeicher", Erfahrung in der Versicherungsvermittlung. **Beleg fehlt:** Zertifikat/Stelle. Für Versicherungsvermittlung und Anlageberatung sind Erlaubnisse zu prüfen (§ 34d/§ 34f GewO, § 32 KWG); die Aussage "nicht erlaubnispflichtig" im Impressum setzt voraus, dass beides nicht angeboten wird. Die Vermögens-Insights sind allgemeine Information.
- Der Funnel enthält Branchen-Auswahlfelder (z. B. "Gastronomie & Hotellerie"); das sind keine Aussagen zu Kunden.

## 3. Personen und Firmenhistorie

Auf der Seite: "E. Cetinkaya" und "Jerome Deres", beide "Partner, Founder & CEO" (Vorgabe).

| Aussage | Quelle | Offener Beleg |
|---|---|---|
| E. Cetinkaya: "Seit 2017 als Unternehmer in Berlin aktiv"; Gesellschaft 2021 gegründet, heute 360 Wealth & Performance GmbH (bisher CTN Immobilien und Versicherung GmbH), tätig in Unternehmensberatung, Versicherung, Immobilien, erneuerbare Energien | bisheriger Seitentext in main, neutral umformuliert | Bestätigen (Handelsregisterauszug für Gründungsjahr, persönliche Aussage zu 2017) |
| E. Cetinkaya: Sachverständiger für Photovoltaik und Stromspeicher | main | Zertifikat |
| Jerome Deres: Coach und Mentor, Schwerpunkt Klarheit, Führung, Skalierung | main, ohne Titel, Zertifikate, Zahlen | Profil bestätigen |
| Portraits | `public/bilder/gruender.webp`, `public/images/team-jerome.jpg` aus main | Einwilligung beider Personen; Herkunft von `gruender.webp` klären (Foto oder KI-Bild) |

Nicht auf die Seite übernommen: Finanz-/Wealth-Schwerpunkte aus internen Notizen (Erlaubnisfragen, Abschnitt 2). Die Absenderadresse `enes@erfolgsschmieder.de` im Funnel bleibt technisch bestehen, der Anzeigename ist "E. Cetinkaya".

## 4. Referenzen und Kunden: nicht auf der Seite

Entfernt, weil keine Freigaben vorliegen: Seite `/referenzen` (leitet auf `/vorgehen` um, nicht in Navigation, Sitemap, Footer), Kundenlogos (Dateien gelöscht), Zitate (auch anonymisierte), Kennzahlen, Abschnitt "Stimmen", "Vertrauen von …", Branchen-Erfahrungsaussagen, "Unternehmer, die zu uns kommen". Die Google-Bewertung (5,0) und "8+ Kundenunternehmen" bleiben ebenfalls weg.

Vorbereitet: Fallstudien-Vorlage `src/components/Fallstudie.tsx` (ohne Daten, nicht eingebunden), Leitfaden `docs/REFERENZEN-INTERVIEW.md`. Für jede spätere Nennung nötig: Zustimmung, Logofreigabe, Zitatfreigabe, Ergebnisbeleg; bei nahestehenden Unternehmen offen kennzeichnen. Dann `/referenzen` neu anlegen, Redirect in `next.config.ts` entfernen, Navigation und Sitemap ergänzen.

## 5. Büro, Fotos und Anschrift
- **Offene Fragen:** Coworking-Raum? Gäste- und Kundenempfang vor Ort? Termine nur nach Vereinbarung? Bis zur Klärung steht nur "Beratung in Berlin-Reinickendorf" und "Termine nach Vereinbarung", ohne "Firmensitz" oder "Büro seit".
- **Bildrechte:** Fotos vom Büro (`public/buero/`) hat E. Cetinkaya selbst aufgenommen; Person im Hintergrund nicht zu sehen (Bild nicht verwendet bzw. weggeschnitten), ebenso Hoftor-Briefkasten, Schuhe, Jacken, Kabel, Küchengeräte. Dezentes Grading, WebP, je unter 220 KB.
- Footer: Stadt- und Leistungsbilder sind KI-generierte Illustrationen, Fotos der Büroräume sind eigene Aufnahmen.

## 6. Insights
Sechs allgemeine Fachartikel (`src/lib/insights.ts`), Stand Dezember 2026, ohne Zahlen, Renditeaussagen oder Produktempfehlungen, Verfasser ist die Organisation. Redaktionell und, beim Vermögensartikel, rechtlich gegenlesen. Funnel auf `noindex` und nicht in der Sitemap (`src/app/funnel/layout.tsx`, `src/app/sitemap.ts`).

## 7. Umgebung für den Livegang (Vercel)
Variablen laut Code: `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_KEY`. Resend-Absender `funnel@` und `enes@erfolgsschmieder.de` für die Domain verifizieren.
