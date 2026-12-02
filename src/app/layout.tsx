import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE, SITE, isOpen } from "@/lib/site";

const grotesk = Hanken_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Beratung & Coaching Berlin`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Unternehmensberatung und Coaching in Berlin für den Mittelstand: Strategie, Vertrieb, Prozesse und Führung. Jetzt kostenloses Erstgespräch sichern.",
  openGraph: { siteName: SITE.name, locale: "de_DE", type: "website", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE.name }] },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE.url}/#organisation`,
  name: SITE.name,
  legalName: SITE.firma,
  ...(SITE.bisher ? { alternateName: SITE.bisher } : {}),
  url: SITE.url,
  logo: `${SITE.url}/360-logo.svg`,
  image: `${SITE.url}${OG_IMAGE}`,
  description: "360°-Beratung für den deutschen Mittelstand aus Berlin.",
  telephone: "+49 30 70957015",
  email: SITE.email,
  // Rechtsdaten nur ausgeben, wenn in site.ts eingetragen (nie Platzhalter in strukturierte Daten)
  ...(isOpen(SITE.ustId) ? {} : { vatID: SITE.ustId }),
  ...(isOpen(SITE.strasse) || isOpen(SITE.plz) || isOpen(SITE.ort)
    ? {}
    : { address: { "@type": "PostalAddress", streetAddress: SITE.strasse, postalCode: SITE.plz, addressLocality: SITE.ort, addressCountry: "DE" } }),
  founder: [
    { "@type": "Person", name: "E. Cetinkaya", jobTitle: "Partner, Founder & CEO" },
    { "@type": "Person", name: "Jerome Deres", jobTitle: "Partner, Founder & CEO" },
  ],
  areaServed: "DE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${grotesk.variable} ${newsreader.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={orgLd} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "de-DE", publisher: { "@id": `${SITE.url}/#organisation` } }} />
        {children}
      </body>
    </html>
  );
}
