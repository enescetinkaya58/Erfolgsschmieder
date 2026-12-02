// Bricht den Produktionsbuild ab, solange in src/lib/site.ts noch Rechtsdaten offen sind.
// Gesperrt wird nur bei Feldern mit dem Platzhalter OPEN ("[noch offen]"); Einträge wie "wird nach Vergabe ergänzt" (z. B. ustId) sperren nicht.
// Vorschau-Builds (nicht VERCEL_ENV=production) laufen weiter, offene Felder sind dort sichtbar markiert.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/lib/site.ts", import.meta.url), "utf8");
const block = src.slice(src.indexOf("export const SITE"), src.indexOf("};", src.indexOf("export const SITE")));
const offen = [...block.matchAll(/^\s*(\w+):\s*OPEN,/gm)].map((m) => m[1]);

if (offen.length === 0) process.exit(0);
const msg = `Rechtsdaten noch offen in src/lib/site.ts: ${offen.join(", ")}`;
if (process.env.VERCEL_ENV === "production" || process.env.REQUIRE_LEGAL === "1") {
  console.error(`FEHLER: ${msg}. Produktionsbuild abgebrochen (docs/OFFENE-BELEGE.md).`);
  process.exit(1);
}
console.warn(`Hinweis: ${msg} (Vorschau/Entwicklung, kein Abbruch).`);
