import Image from "next/image";
import { CheckIcon } from "./icons";
import { Heading } from "./Bausteine";
import { SITE } from "@/lib/site";

// Aussagen aus der bisherigen Seite übernommen; Belege stehen aus (docs/OFFENE-BELEGE.md).
const credentials = [
  "Gründer & Geschäftsführer der CTN GmbH",
  "Seit 2017 unternehmerisch tätig – Versicherung, Vertrieb & Beratung",
  "Zertifizierter Sachverständiger für Photovoltaik & Stromspeicher",
  "Kunden u.a. Hasir, Emsal Gruppe, Solar Star GmbH",
  "Experte für Versicherung, Immobilien & Skalierung",
];

const team = [
  {
    name: "Jerome Deres",
    role: "Business Master Coach & Strategieberater",
    image: "/images/team-jerome.jpg",
    description:
      "Coach, Speaker und Trainer mit Fokus auf Clarity, Leadership und Scale. Jerome begleitet Unternehmer auf dem Weg zu souveräner Selbstführung – die Klarheit und Entscheidungsstärke, die daraus entsteht, führt direkt zu messbaren Leistungsverbesserungen und nachhaltigem Wachstum.",
  },
  {
    name: "Jeannette Klüsener",
    role: "Dipl.-Finw. (FH) · Steuerberaterin",
    image: "/images/team-jeannette.jpg",
    description:
      "Erfahrene Steuerberaterin mit umfassender Expertise in Bilanzen, Jahresabschlüssen, Existenzgründung und steuerlicher Optimierung. Jeannette sorgt dafür, dass Ihre finanziellen Lösungen stets auf dem neuesten Stand und absolut zuverlässig sind.",
  },
];

const stat = "text-center flex-1";

export default function AboutEmre() {
  return (
    <section id="ueber-uns" className="py-24 lg:py-32 bg-surface">
      <div className="wrap">
        <Heading
          label="Über uns"
          title={`Die Menschen hinter ${SITE.name}`}
          text="Erfahrene Unternehmer, Coaches und Experten – vereint durch eine gemeinsame Mission: Ihren Erfolg."
        />

        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative reveal">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="/bilder/gruender.webp"
                alt={`Emre Enes Cetinkaya, Gründer von ${SITE.name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="on-dark absolute -bottom-6 left-5 right-5 bg-brand rounded-lg p-5 flex items-center shadow-xl">
              <div className={stat}><p className="serif text-3xl text-accent-light">2017</p><p className="text-xs text-soft mt-1">Unternehmer seit</p></div>
              <div className="w-px h-10 bg-white/20" />
              <div className={stat}><p className="serif text-3xl text-accent-light">2021</p><p className="text-xs text-soft mt-1">CTN GmbH gegründet</p></div>
              <div className="w-px h-10 bg-white/20" />
              <div className={stat}><p className="serif text-3xl text-accent-light">5,0</p><p className="text-xs text-soft mt-1">Google Rating</p></div>
            </div>
          </div>

          <div className="reveal">
            <p className="eyebrow">Gründer & Geschäftsführer</p>
            <h3 className="mt-4 text-4xl lg:text-5xl text-brand leading-tight">Emre Enes Cetinkaya</h3>
            <p className="mt-2 text-accent-ink font-medium">{SITE.name}</p>

            <div className="mt-8 space-y-4 text-muted leading-relaxed">
              <p>
                Ich weiß, wie es sich anfühlt, ein Unternehmen aufzubauen und gleichzeitig das Gefühl zu haben, auf der Stelle zu treten.
                Nicht, weil ich es in einem Lehrbuch gelesen habe &ndash; sondern weil ich es selbst erlebt habe.
              </p>
              <p>
                Seit 2017 bin ich als Unternehmer in Berlin aktiv. Mit der Gründung der CTN GmbH habe ich ein Unternehmen aufgebaut,
                das heute in den Bereichen Unternehmensberatung, Versicherung, Immobilien und erneuerbare Energien tätig ist.
                Auf diesem Weg habe ich jede Hürde selbst gemeistert, die unsere Kunden heute beschreiben.
              </p>
              <p>
                {SITE.name} ist aus einer einfachen Überzeugung entstanden: Unternehmer brauchen keine PowerPoint-Berater, die analysieren
                und dann verschwinden. Sie brauchen jemanden, der <span className="text-brand font-semibold">mit anpackt</span>,
                der die Sprache des Mittelstands spricht und der Ergebnisse liefert &ndash; nicht Berichte.
              </p>
              <p>
                Gemeinsam mit meinem Team aus Strategieberatern, Business-Coaches und Steuerexperten begleite ich Unternehmer dabei,
                aus Stagnation echtes Wachstum zu machen. Persönlich, direkt und auf Augenhöhe.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full border border-accent text-accent-ink flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  <span className="text-[0.95rem] text-ink">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-32">
          <Heading label="Unser Team" title="Die Experten an Ihrer Seite" />
          <div className="mt-14 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="reveal bg-white rounded-lg overflow-hidden border border-line">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image src={member.image} alt={member.name} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <div className="p-7">
                  <h4 className="serif text-2xl text-brand">{member.name}</h4>
                  <p className="text-sm text-accent-ink font-medium mt-1">{member.role}</p>
                  <p className="mt-4 text-[0.95rem] text-muted leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
