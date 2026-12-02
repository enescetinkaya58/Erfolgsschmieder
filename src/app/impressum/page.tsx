import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Rechtswert from "@/components/Rechtswert";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Impressum", description: "Impressum von 360 Wealth & Performance, Provinzstraße 40a, 13409 Berlin: Anbieterkennzeichnung, Kontakt und rechtliche Hinweise.", path: "/impressum" });

export default function Impressum() {
  return (
    <>
      <Nav />
      <main id="inhalt" className="pt-36 pb-24 bg-white">
        <div className="wrap max-w-3xl">
          <h1 className="text-5xl text-brand mb-10">
            Impressum
          </h1>

          <div className="max-w-none text-muted leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Angaben gemäß § 5 DDG
              </h2>
              <p>
                {SITE.firma}
                <br />
                <span className="text-sm">{SITE.firmaZusatz}</span>
                <br />
                <strong>Geschäftsanschrift:</strong>
                <br />
                <Rechtswert v={SITE.strasse} />
                <br />
                <Rechtswert v={SITE.plz} /> <Rechtswert v={SITE.ort} />
              </p>
              <p>
                <strong>Vertreten durch:</strong>
                <br />
                <Rechtswert v={SITE.vertretung} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Kontakt
              </h2>
              <p>
                Telefon: {SITE.tel}
                <br />
                E-Mail: {SITE.email}
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Handelsregister
              </h2>
              <p>
                Registergericht: <Rechtswert v={SITE.registergericht} />
                <br />
                Registernummer: <Rechtswert v={SITE.registernummer} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Umsatzsteuer-ID
              </h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                Umsatzsteuergesetz:
                <br />
                <Rechtswert v={SITE.ustId} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Aufsichtsbehörde und berufsrechtliche Angaben
              </h2>
              <p>
                <Rechtswert v={SITE.aufsicht} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p>
                <Rechtswert v={SITE.inhaltlichVerantwortlich} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-8 mb-4">
                Haftungsausschluss
              </h2>
              <h3 className="text-xl text-brand mt-6 mb-2">
                Haftung für Inhalte
              </h3>
              <p>
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter
                sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen
                Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8
                bis 10 DDG sind wir als Diensteanbieter jedoch nicht
                verpflichtet, übermittelte oder gespeicherte fremde
                Informationen zu überwachen.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Haftung für Links
              </h3>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf
                deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
                diese fremden Inhalte auch keine Gewähr übernehmen. Für die
                Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
                oder Betreiber der Seiten verantwortlich.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Urheberrecht
              </h3>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                diesen Seiten unterliegen dem deutschen Urheberrecht. Die
                Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
                schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
