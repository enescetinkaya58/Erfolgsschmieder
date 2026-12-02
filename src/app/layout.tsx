import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "CTN Schmiede Berlin – Unternehmensberatung für den Mittelstand",
    template: "%s | CTN Schmiede Berlin",
  },
  description:
    "360°-Beratung für mittelständische Unternehmen. Strategie, Vertrieb, Prozesse und Coaching – aus Berlin.",
  openGraph: { siteName: SITE.name, locale: "de_DE", type: "website", images: ["/bilder/hero.webp"] },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE.url}/#organisation`,
  name: "CTN Schmiede",
  legalName: SITE.firma,
  url: SITE.url,
  logo: `${SITE.url}/ctn-schmiede-logo.svg`,
  image: `${SITE.url}/bilder/hero.webp`,
  description: "360°-Unternehmensberatung für den deutschen Mittelstand aus Berlin.",
  telephone: "+49 30 70957015",
  email: SITE.email,
  vatID: "DE348809822",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.strasse,
    postalCode: SITE.plz,
    addressLocality: SITE.ort,
    addressCountry: "DE",
  },
  founder: { "@type": "Person", name: "Enes Cetinkaya" },
  areaServed: "DE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={orgLd} />
        {children}
      </body>
    </html>
  );
}
