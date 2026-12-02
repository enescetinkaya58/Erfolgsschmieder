import type { Metadata } from "next";
import { SITE } from "@/lib/site";

// Fragebogen ohne eigenen Suchinhalt: nicht indexieren, aber Links folgen.
export const metadata: Metadata = {
  title: "Kostenloses Erstgespräch sichern",
  description: `Kurzer Fragebogen für das kostenlose Erstgespräch mit ${SITE.name}. Dauert etwa 15 Minuten, unverbindlich.`,
  robots: { index: false, follow: true },
};

export default function FunnelLayout({ children }: { children: React.ReactNode }) {
  return <main id="inhalt">{children}</main>;
}
