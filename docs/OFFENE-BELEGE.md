# Offene Belege und Entscheidungen (Rebrand 360 Wealth & Performance)

Stand: Branch `claude/rebrand-360`. **Marke und Firma sind getrennt:** Als Marke tritt die Seite überall als "360 Wealth & Performance" auf. Rechtlich eingetragen ist bis zur Eintragung der Umfirmierung (Notartermin steht aus) die **CTN Immobilien und Versicherung GmbH**; Impressum, Datenschutz (Verantwortlicher), Footer-Rechtszeile und JSON-LD `legalName` nennen diese Firma. Umschaltung nach dem Notar: `docs/NACH-DEM-NOTAR.md` (`UMFIRMIERT` in `src/lib/site.ts`).

## 1. Rechtsdaten (zentral in `src/lib/site.ts`, Objekt `SITE`)

| Feld | Stand |
|---|---|
| Firma | CTN Immobilien und Versicherung GmbH, Zusatz "Die Gesellschaft tritt unter der Marke 360 Wealth & Performance auf. Eine Umfirmierung in 360 Wealth & Performance GmbH ist in Vorbereitung." (kein "beschlossen") |
| Register | Amtsgericht Charlottenburg (Berlin), HRB 235172 B |
| USt-ID | DE348809822 |
| Vertretung | Enes Cetinkaya und Jerome Deres, jeweils Geschäftsführer und vertretungsberechtigt |
| Anschrift | Provinzstraße 40a, 13409 Berlin, im Impressum als "Geschäftsanschrift" bezeichnet |
| Aufsicht | Tätigkeit nicht erlaubnispflichtig, keine Aufsichtsbehörde |
| Verantwortlicher (Inhalt) | Enes Cetinkaya, Provinzstraße 40a, 13409 Berlin |
| Telefon, E-Mail | 030 7095 7015, info@erfolgsschmieder.de |
| JSON-LD | `name` 360 Wealth & Performance, `legalName` CTN Immobilien und Versicherung GmbH, `vatID`, Adresse |

`scripts/check-legal.mjs` sperrt den Produktionsbuild nur bei "[noch offen]"; aktuell ist nichts offen.

**Zu bestätigen (Anwalt/Notar):**
- Jerome Deres als Geschäftsführer laut Handelsregister; sonst `vertretung` nur mit Enes Cetinkaya.
- Ob Provinzstraße 40a der Registersitz ist; sonst Sitzverlegung anmelden und bis dahin "Geschäftsanschrift" beibehalten.
- Telefonnummer gehört der Gesellschaft?
- Impressum und Datenschutz rechtlich gegenlesen.

## 2. Leistungsumfang und Erlaubnisse
- Qualifikationsaussagen aus main ("Sachverständiger für Photovoltaik und Stromspeicher", Erfahrung in der Versicherungsvermittlung) stehen **nicht** auf der Seite; Beleg fehlt (Zertifikat/Stelle). Die Leistung "Solar, Versicherung & Immobilien" ist neutral beschrieben. Für Versicherungsvermittlung und Anlageberatung sind Erlaubnisse zu prüfen (§ 34d/§ 34f GewO, § 32 KWG); die Aussage "nicht erlaubnispflichtig" im Impressum setzt voraus, dass beides nicht angeboten wird. Die Vermögens-Insights sind allgemeine Information.
- Der Funnel enthält Branchen-Auswahlfelder (z. B. "Gastronomie & Hotellerie"); das sind keine Aussagen zu Kunden.

## 3. Personen

Auf der Seite: "E. Cetinkaya" und "Jerome Deres", beide "Partner, Founder & CEO". Die Profile nennen nur Rolle und Schwerpunkte, **keine Firmenhistorie** (keine CTN-Nennung, keine Gründungsjahre, kein "Seit 2017").

| Aussage | Quelle | Offener Beleg |
|---|---|---|
| E. Cetinkaya: Strategie, Vertrieb, Prozesse, Skalierung, Investitionsentscheidungen | Leistungsangebot der Seite | Bestätigen |
| Jerome Deres: Coach und Mentor, Schwerpunkt Klarheit, Führung, Skalierung | früherer Seitentext aus main, ohne Titel, Zertifikate, Zahlen | Profil bestätigen |
| **Portraits** | aus main nach `private/portraits/` verschoben, **nicht auf der Seite** (Initialen-Platzhalter) | Einwilligung beider Personen; Herkunft des Bildes von E. Cetinkaya klären; Rückschaltung in `docs/NACH-DEM-NOTAR.md` |

Die Absenderadresse `enes@erfolgsschmieder.de` im Funnel bleibt technisch bestehen, der Anzeigename ist "E. Cetinkaya".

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
