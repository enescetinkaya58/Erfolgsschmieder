import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Rechtswert from "@/components/Rechtswert";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Datenschutzerklärung", description: "Datenschutzerklärung von 360 Wealth & Performance, Berlin: Informationen zur Verarbeitung personenbezogener Daten auf dieser Website.", path: "/datenschutz" });

export default function Datenschutz() {
  return (
    <>
      <Nav />
      <main id="inhalt" className="pt-36 pb-24 bg-white break-words">
        <div className="wrap max-w-3xl">
          <h1 className="text-5xl text-brand mb-10">
            Datenschutzerklärung
          </h1>

          <div className="max-w-none text-muted leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                1. Datenschutz auf einen Blick
              </h2>
              <h3 className="text-xl text-brand mt-6 mb-2">
                Allgemeine Hinweise
              </h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber,
                was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
                Website besuchen. Personenbezogene Daten sind alle Daten, mit
                denen Sie persönlich identifiziert werden können. Ausführliche
                Informationen zum Thema Datenschutz entnehmen Sie unserer
                nachfolgenden Datenschutzerklärung.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Datenerfassung auf dieser Website
              </h3>
              <p className="font-medium text-brand">
                Wer ist verantwortlich für die Datenerfassung auf dieser
                Website?
              </p>
              <p>
                Die Datenverarbeitung auf dieser Website erfolgt durch den
                Websitebetreiber:
              </p>
              <p>
                {SITE.firma}
                <br />
                <br />
                <span className="text-sm">{SITE.firmaZusatz}</span>
                <br />
                Vertreten durch: <Rechtswert v={SITE.vertretung} />
                <br />
                <Rechtswert v={SITE.strasse} />
                <br />
                <Rechtswert v={SITE.plz} /> <Rechtswert v={SITE.ort} />
                <br />
                Telefon: {SITE.tel}
                <br />
                E-Mail: {SITE.email}
              </p>

              <p className="font-medium text-brand mt-4">
                Wie erfassen wir Ihre Daten?
              </p>
              <p>
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese
                mitteilen. Hierbei kann es sich z.&nbsp;B. um Daten handeln, die
                Sie in ein Kontaktformular eingeben. Andere Daten werden
                automatisch oder nach Ihrer Einwilligung beim Besuch der Website
                durch unsere IT-Systeme erfasst. Das sind vor allem technische
                Daten (z.&nbsp;B. Internetbrowser, Betriebssystem oder Uhrzeit
                des Seitenaufrufs).
              </p>

              <p className="font-medium text-brand mt-4">
                Wofür nutzen wir Ihre Daten?
              </p>
              <p>
                Ein Teil der Daten wird erhoben, um eine fehlerfreie
                Bereitstellung der Website zu gewährleisten. Andere Daten können
                zur Analyse Ihres Nutzerverhaltens verwendet werden. Sofern Sie
                über das Kontaktformular oder den Funnel eine Anfrage stellen,
                werden Ihre Angaben zur Bearbeitung Ihrer Anfrage und für den
                Fall von Anschlussfragen bei uns gespeichert.
              </p>

              <p className="font-medium text-brand mt-4">
                Welche Rechte haben Sie bezüglich Ihrer Daten?
              </p>
              <p>
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über
                Herkunft, Empfänger und Zweck Ihrer gespeicherten
                personenbezogenen Daten zu erhalten. Sie haben außerdem ein
                Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
                Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben,
                können Sie diese Einwilligung jederzeit für die Zukunft
                widerrufen. Außerdem haben Sie das Recht, unter bestimmten
                Umständen die Einschränkung der Verarbeitung Ihrer
                personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen
                ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                2. Hosting
              </h2>
              <p>
                Diese Website wird extern gehostet. Die personenbezogenen Daten,
                die auf dieser Website erfasst werden, werden auf den Servern des
                Hosters gespeichert. Hierbei kann es sich v.&nbsp;a. um
                IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten,
                Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige
                Daten, die über eine Website generiert werden, handeln.
              </p>
              <p>
                Der Einsatz des Hosters erfolgt im Interesse einer sicheren,
                schnellen und effizienten Bereitstellung unseres
                Online-Angebots. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
                DSGVO.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                3. Allgemeine Hinweise und Pflichtinformationen
              </h2>
              <h3 className="text-xl text-brand mt-6 mb-2">
                Datenschutz
              </h3>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen
                Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten
                vertraulich und entsprechend den gesetzlichen
                Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>
              <p>
                Wir weisen darauf hin, dass die Datenübertragung im Internet
                (z.&nbsp;B. bei der Kommunikation per E-Mail) Sicherheitslücken
                aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff
                durch Dritte ist nicht möglich.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Verantwortliche Stelle
              </h3>
              <p>Die verantwortliche Stelle für die Datenverarbeitung ist:</p>
              <p>
                {SITE.firma}
                <br />
                <br />
                <span className="text-sm">{SITE.firmaZusatz}</span>
                <br />
                Vertreten durch: <Rechtswert v={SITE.vertretung} />
                <br />
                <Rechtswert v={SITE.strasse} />
                <br />
                <Rechtswert v={SITE.plz} /> <Rechtswert v={SITE.ort} />
                <br />
                Telefon: {SITE.tel}
                <br />
                E-Mail: {SITE.email}
              </p>
              <p>
                Verantwortliche Stelle ist die natürliche oder juristische
                Person, die allein oder gemeinsam mit anderen über die Zwecke
                und Mittel der Verarbeitung von personenbezogenen Daten
                entscheidet.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Speicherdauer
              </h3>
              <p>
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere
                Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen
                Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt.
                Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine
                Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten
                gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe
                für die Speicherung Ihrer personenbezogenen Daten haben.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Widerruf Ihrer Einwilligung zur Datenverarbeitung
              </h3>
              <p>
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer
                ausdrücklichen Einwilligung möglich. Sie können eine bereits
                erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit
                der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom
                Widerruf unberührt.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Beschwerderecht bei der zuständigen Aufsichtsbehörde
              </h3>
              <p>
                Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein
                Beschwerderecht bei einer Aufsichtsbehörde zu. Zuständige
                Aufsichtsbehörde in datenschutzrechtlichen Fragen ist die
                Berliner Beauftragte für Datenschutz und Informationsfreiheit.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Recht auf Datenübertragbarkeit
              </h3>
              <p>
                Sie haben das Recht, Daten, die wir auf Grundlage Ihrer
                Einwilligung oder in Erfüllung eines Vertrags automatisiert
                verarbeiten, an sich oder an einen Dritten in einem gängigen,
                maschinenlesbaren Format aushändigen zu lassen.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Auskunft, Löschung und Berichtigung
              </h3>
              <p>
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen
                jederzeit das Recht auf unentgeltliche Auskunft über Ihre
                gespeicherten personenbezogenen Daten, deren Herkunft und
                Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht
                auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu
                weiteren Fragen zum Thema personenbezogene Daten können Sie sich
                jederzeit an uns wenden.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                4. Datenerfassung auf dieser Website
              </h2>
              <h3 className="text-xl text-brand mt-6 mb-2">
                Server-Log-Dateien
              </h3>
              <p>
                Der Provider der Seiten erhebt und speichert automatisch
                Informationen in sogenannten Server-Log-Dateien, die Ihr Browser
                automatisch an uns übermittelt. Dies sind:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Browsertyp und Browserversion</li>
                <li>Verwendetes Betriebssystem</li>
                <li>Referrer URL</li>
                <li>Hostname des zugreifenden Rechners</li>
                <li>Uhrzeit der Serveranfrage</li>
                <li>IP-Adresse</li>
              </ul>
              <p className="mt-2">
                Eine Zusammenführung dieser Daten mit anderen Datenquellen wird
                nicht vorgenommen. Grundlage für die Datenverarbeitung ist
                Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO.
              </p>

              <h3 className="text-xl text-brand mt-6 mb-2">
                Kontaktformular / Funnel
              </h3>
              <p>
                Wenn Sie uns per Kontaktformular oder über unseren Funnel
                Anfragen zukommen lassen, werden Ihre Angaben aus dem Formular
                inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei
                uns gespeichert. Diese Daten geben wir nicht ohne Ihre
                Einwilligung weiter.
              </p>
              <p>
                Die Verarbeitung dieser Daten erfolgt auf Grundlage von
                Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO, sofern Ihre Anfrage
                mit der Erfüllung eines Vertrags zusammenhängt oder zur
                Durchführung vorvertraglicher Maßnahmen erforderlich ist. In
                allen übrigen Fällen beruht die Verarbeitung auf unserem
                berechtigten Interesse an der effektiven Bearbeitung der an uns
                gerichteten Anfragen (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO)
                oder auf Ihrer Einwilligung (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a
                DSGVO).
              </p>
              <p>
                Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben
                bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung
                zur Speicherung widerrufen oder der Zweck für die
                Datenspeicherung entfällt. Zwingende gesetzliche Bestimmungen –
                insbesondere Aufbewahrungsfristen – bleiben unberührt.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                5. Analyse-Tools und Werbung
              </h2>
              <p>
                Derzeit werden auf dieser Website keine Analyse-Tools oder
                Tracking-Dienste eingesetzt. Sollte sich dies ändern, wird diese
                Datenschutzerklärung entsprechend aktualisiert.
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-brand mt-10 mb-4">
                6. SSL- bzw. TLS-Verschlüsselung
              </h2>
              <p>
                Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der
                Übertragung vertraulicher Inhalte eine SSL- bzw.
                TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
                daran, dass die Adresszeile des Browsers von „http://&quot; auf
                „https://&quot; wechselt und an dem Schloss-Symbol in Ihrer
                Browserzeile.
              </p>
            </section>

            <p className="text-sm text-gray-500 mt-12">
              Stand: April 2026
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
