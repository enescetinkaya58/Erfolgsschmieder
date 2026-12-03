# Nach dem Notartermin (Umfirmierung)

Die Seite tritt als Marke "360 Wealth & Performance" auf. Rechtlich eingetragen ist bis zur Eintragung der Umfirmierung die **CTN Immobilien und Versicherung GmbH** (HRB 235172 B, Amtsgericht Charlottenburg). Deshalb nennen Impressum, Datenschutz (Verantwortlicher), Footer-Rechtszeile und `legalName` im JSON-LD diese Firma, mit dem Zusatz "Die Gesellschaft tritt unter der Marke 360 Wealth & Performance auf. Eine Umfirmierung in 360 Wealth & Performance GmbH ist in Vorbereitung."

## A. Umfirmierung umschalten (3 Schritte)
1. **Eintragung abwarten:** Erst wenn die Umfirmierung im Handelsregister eingetragen ist (Gesellschafterbeschluss, notarielle Anmeldung, Eintragung), den aktuellen Registerauszug prüfen: Firma, HRB-Nummer, Sitz, Geschäftsführer.
2. **Schalter setzen:** In `src/lib/site.ts` `UMFIRMIERT = true` setzen (und bei geänderten Registerdaten `registernummer`, `registergericht`, `vertretung` anpassen). Danach wechseln Impressum, Datenschutz, Footer-Rechtszeile und JSON-LD automatisch auf "360 Wealth & Performance GmbH (bisher: CTN Immobilien und Versicherung GmbH)"; `alternateName` im JSON-LD wird gesetzt.
3. **Prüfen und deployen:** `REQUIRE_LEGAL=1 npm run build`, dann `/impressum`, `/datenschutz` und den Footer ansehen. Danach mergen/deployen.

## B. Portraits
Die Portraits sind eingeschaltet (`FOTOS_FREIGEGEBEN = true`, Dateien in `public/images/`). Zum Ausblenden: `FOTOS_FREIGEGEBEN = false` setzen (statt der Fotos erscheinen Initialen); wer die Dateien zusätzlich aus der Auslieferung nehmen will, verschiebt `portrait-ec.webp` und `portrait-jd.webp` aus `public/images/` in einen Ordner außerhalb von `public/`.

## C. Zu klären, unabhängig vom Schalter
- **Geschäftsführung:** Jerome Deres als Geschäftsführer muss laut Handelsregister bestätigt sein, sonst im Feld `vertretung` nur Enes Cetinkaya nennen.
- **Anschrift:** Das Impressum bezeichnet Provinzstraße 40a, 13409 Berlin als "Geschäftsanschrift". Ist das nicht der Registersitz, ist eine Sitzverlegung ggf. ebenfalls anzumelden; Impressum dann nach dem Register ausrichten.
- Impressum und Datenschutz rechtlich gegenlesen lassen.
