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

## 2. Leistungsumfang und Solar-Aussagen (Hinweis, kein Blocker)
- Die Leistung "Solar, Versicherung & Immobilien" steht mit dem früheren Wortlaut wieder auf der Seite (Leistungsseite und FAQ): "Sachverständiger für Photovoltaik und Stromspeicher", "erfahrener Versicherungsmakler". Nur der Vorname in der FAQ ist zu "E. Cetinkaya" gekürzt. **Beleg-Hinweis für Enes:** Zertifikat/Stelle für die Sachverständigen-Aussage; für Versicherungsvermittlung (§ 34d GewO) und Anlageberatung (§ 34f GewO, § 32 KWG) die Erlaubnis der Gesellschaft bereithalten. Die Aussage "nicht erlaubnispflichtig" im Impressum passt nur, solange beides nicht angeboten wird.
- Der Funnel enthält Branchen-Auswahlfelder (z. B. "Gastronomie & Hotellerie"); das sind keine Aussagen zu Kunden.

## 3. Personen

Auf der Seite: "E. Cetinkaya" und "Jerome Deres", beide "Partner, Founder & CEO". Die Profile nennen nur Rolle und Schwerpunkte, **keine Firmenhistorie** (keine CTN-Nennung, keine Gründungsjahre, kein "Seit 2017").

| Aussage | Quelle | Offener Beleg |
|---|---|---|
| E. Cetinkaya: Strategie, Vertrieb, Prozesse, Skalierung, Investitionsentscheidungen | Leistungsangebot der Seite | Bestätigen |
| Jerome Deres: Coach und Mentor, Schwerpunkt Klarheit, Führung, Skalierung | früherer Seitentext aus main, ohne Titel, Zertifikate, Zahlen | Profil bestätigen |
| **Portraits** | wieder auf der Seite (`public/images/portrait-ec.webp`, `portrait-jd.webp`, `FOTOS_FREIGEGEBEN = true`) | **Hinweis:** Einwilligung beider Personen bereithalten; Herkunft des Bildes von E. Cetinkaya klären (Foto oder KI-Bild). Ausblenden: `FOTOS_FREIGEGEBEN = false` |

Die Absenderadresse `enes@erfolgsschmieder.de` im Funnel bleibt technisch bestehen, der Anzeigename ist "E. Cetinkaya".

## 4. Referenzen, Logos, Zitat (Hinweis, kein Blocker)

Wieder auf der Seite: `/referenzen` (Navigation, Sitemap), Logo-Leiste (Startseite und Referenzen) mit acht Kundenlogos, ein Zitat der Solar Star GmbH mit Nennung (Wortlaut aus dem früheren Stand).
- **Logos:** Dateien `public/images/kunde-01.webp` bis `kunde-08.webp`, Alt-Text neutral "Logo eines Kunden", keine Firmennamen im sichtbaren Text oder Markup. **Hinweis für Enes:** Logofreigaben der acht Unternehmen bereithalten; bei nahestehenden Unternehmen ggf. offen kennzeichnen.
- **Solar-Zitat:** Zitatfreigabe der Solar Star GmbH bereithalten.
- Weiter entfernt bleiben: Kennzahlen, die anonymisierten Zitate anderer Unternehmen, Sterne/Google-Bewertung und alle Firmennamen außer Solar Star. Die Fallstudien-Vorlage `src/components/Fallstudie.tsx` ist weiter nicht eingebunden (`docs/REFERENZEN-INTERVIEW.md`).

## 5. Büro, Fotos und Anschrift
- **Offene Fragen:** Coworking-Raum? Gäste- und Kundenempfang vor Ort? Termine nur nach Vereinbarung? Bis zur Klärung steht nur "Beratung in Berlin-Reinickendorf" und "Termine nach Vereinbarung", ohne "Firmensitz" oder "Büro seit".
- **Bildrechte:** Fotos vom Büro (`public/buero/`) hat E. Cetinkaya selbst aufgenommen; Person im Hintergrund nicht zu sehen (Bild nicht verwendet bzw. weggeschnitten), ebenso Hoftor-Briefkasten, Schuhe, Jacken, Kabel, Küchengeräte. Dezentes Grading, WebP, je unter 220 KB.
- Footer: Stadt- und Leistungsbilder sind KI-generierte Illustrationen, Fotos der Büroräume sind eigene Aufnahmen.

## 6. Insights
Sechs allgemeine Fachartikel (`src/lib/insights.ts`), Stand Dezember 2026, ohne Zahlen, Renditeaussagen oder Produktempfehlungen, Verfasser ist die Organisation. Redaktionell und, beim Vermögensartikel, rechtlich gegenlesen. Funnel auf `noindex` und nicht in der Sitemap (`src/app/funnel/layout.tsx`, `src/app/sitemap.ts`).

## 7. Umgebung für den Livegang (Vercel)
Variablen laut Code: `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_KEY`. Resend-Absender `funnel@` und `enes@erfolgsschmieder.de` für die Domain verifizieren.
