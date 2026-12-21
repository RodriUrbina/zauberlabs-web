import LegalPage from "@/components/LegalPage";
import { SHOP_LAUNCHED } from "@/lib/shop-flag";

export const metadata = { title: "Datenschutz — zauberlabs", robots: { index: false } };

/*
 * ─── FILL IN BEFORE PUBLISHING ────────────────────────────────────────────
 * Replace every [PLACEHOLDER]. Written for what this site actually does today:
 * Vercel hosting, self-hosted fonts, Upstash Redis for votes/suggestions, one
 * vote cookie, cookieless Vercel Web Analytics (Abschnitt 5, BL-008), no other tracking, no newsletter tool.
 * E46BUILD configurator at e46.zauberlabs.de (BL-031, PO-approved 2026-10-07; facts from e46 master 63cf51e): website + API on Vercel
 * (functions fra1, edge delivery; API request log = method, URL incl. random car ID, host, client IP + port, no UA, in
 * Vercel runtime logs), Neon Postgres (Neon, LLC — a Databricks company) via the Vercel Marketplace (Frankfurt, AWS
 * eu-central-1): car record with random ID + optional label, attributes/answers, build items with seller-offer snapshot;
 * free-text box parsed in memory, not stored; no account/name/email/IP/cookie ID stored; no cookies, no web storage;
 * Vercel Web Analytics (see Abschnitt 5), no other tracking; self-hosted fonts; links to external sellers.
 * BL-043 (E46 T-078, PO-approved 2026-10-12): optional E46BUILD owner accounts — email, passwordless sign-in link (15 min), session cookie
 * (60 days, no IP/UA stored), keyed-hash rate limits, sign-in emails via Brevo (Abschnitt 12). Accounts off until this text is live.
 * BL-044 (PO decision 2026-10-14): E46BUILD reads the visitor's country from Vercel's x-vercel-ip-country header to show which
 * sellers deliver there; not stored (Abschnitt 10). Must be live before the next e46build production promotion.
 * BL-082 (PO-approved 2026-10-26): Vercel Speed Insights on zauberlabs.de and e46.zauberlabs.de (Abschnitt 5; E46BUILD via T-177).
 * BL-050: one Vercel Web Analytics custom event, "configurator_click" with only { configurator }, described in Abschnitt 5;
 * BL-116: plus { from, place }, the page and the spot on it where the link was clicked.
 * BL-119: "visit_from" { from: "instagram", page } on the first page load from our Instagram links (lib/visit-from.ts); no storage.
 * T-415 (PO 2026-12-21): "screen" { band, dpr } once per visit (lib/screen-band.ts); no storage.
 * T-415 (PO 2026-12-21), § 10: E46BUILD sends the same "screen" { band, dpr } event once per visit (e46build agent-3/T-415-screen-event); no storage.
 * BL-128 (PO-approved 2026-11-10): from= also pdf, reddit, email, whatsapp; §5 names all five sources, and since E46 T-285
 * (E46BUILD counts the same five) §10 too.
 * BL-097: three shop events (lib/shop-analytics.ts), described right after it: shop_add_to_cart { design, lang },
 * shop_checkout_start { items, total_bucket, lang }, shop_order_completed { lang }.
 * BL-051: own anonymous statistics (Abschnitt 6): daily counters in Upstash, salted daily hash only inside a HyperLogLog.
 * BL-052 (E46 T-106): optional seller notices for signed-in owners — part, build, delivery country (detected from the IP, not confirmed by the owner), date; the PO emails owners by hand
 * from hello@zauberlabs.de (no automatic notifier, no Brevo); stopped ones deleted at once, open ones after 12 months (Abschnitt 10).
 * T-108.1 (E46 API 367d665): the operator sees email, part, build label, request day and country on a protected admin page, only
 * where a seller now delivers there; nothing new collected, copied, cached, logged or shared; emailed + marked → kept 30 days, then deleted.
 * BL-061 (DRAFT): eBay Partner Network links in E46BUILD (Abschnitt 14); we set no cookies and store no clicks for them.
 * BL-062 (eBay listings, T-102.5): server-side Browse API with part numbers + delivery country only; in-memory cache, re-fetched after 3 h, never shown after 6 h; images via our proxy (Abschnitt 14).
 * BL-084/BL-085 (rendered only with SHOP_LAUNCHED=1): § 2 line and section 15 "Bestellungen und Zahlungen" for the fan shop
 * (cart in localStorage, Stripe, PayPal/Klarna, Deutsche Post/DHL, withdrawal confirmations via Brevo, retention), and § 12
 * renamed "E-Mail-Versand (Brevo)" with the withdrawal mails. BL-090: + the order confirmation via Brevo (§ 15, § 12). Self-drafted, not lawyer-reviewed. With the flag on, "Deine
 * Rechte" and "Aktualität" become 16 and 17.
 * If you add another analytics tool, a newsletter tool, embeds or ads, this page must be updated.
 * Boilerplate only, not legal advice — have it checked if you're unsure.
 */
const C = {
  name: "Alvaro Hernandez",
  street: "Anton-Wilhelm-Amo-Straße 50",
  city: "10117 Berlin",
  email: "hello@zauberlabs.de",
  vatId: "DE452363836",
  // Supervisory authority of YOUR federal state, e.g. Hessen → "Der Hessische Beauftragte für Datenschutz und Informationsfreiheit"
  authority: "Berliner Beauftragte für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin (www.datenschutz-berlin.de)",
  updated: "Oktober 2026",
};

export default async function Datenschutz({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    <LegalPage lang={lang} title="Datenschutzerklärung">
      {lang === "en" && <p className="italic">This privacy policy is provided in German.</p>}

      <h2>1. Verantwortlicher</h2>
      <p>
        {C.name}, {C.street}, {C.city}, Deutschland
        <br />
        E-Mail: <a className="underline" href={`mailto:${C.email}`}>{C.email}</a>
        <br />
        Umsatzsteuer-Identifikationsnummer: {C.vatId}
      </p>

      <h2>2. Überblick</h2>
      <p>
        Wir verarbeiten personenbezogene Daten nur, soweit es für den Betrieb dieser Website und ihrer Funktionen nötig ist. Zur Reichweitenmessung
        nutzen wir Vercel Web Analytics (Abschnitt 5) und eine eigene Zählung (Abschnitt 6), zur Messung der Ladezeiten Vercel Speed Insights
        (ebenfalls Abschnitt 5); alle arbeiten ohne Cookies. Darüber hinaus setzen wir keine Tracking- oder
        Werbe-Tools ein und verkaufen keine Daten.
        {SHOP_LAUNCHED && " Für Bestellungen in unserem Fan-Shop nutzen wir den Zahlungsdienstleister Stripe; die Einzelheiten stehen in Abschnitt 15."}
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei Vercel Inc. (USA) gehostet. Die Serverfunktionen dieser Website (Abstimmung, Vorschläge) laufen in Frankfurt am Main
        (Vercel-Region „fra1“); statische Seiten liefert Vercel über sein weltweites Netz aus Zwischenspeichern aus. Dasselbe gilt für unseren
        Konfigurator E46BUILD unter e46.zauberlabs.de: Website und Programmierschnittstelle (API) laufen ebenfalls bei Vercel, die Serverfunktionen
        in Frankfurt am Main (Region „fra1“), die Auslieferung über Vercels weltweites Netz. Beim Aufruf der Seiten verarbeitet Vercel
        technisch notwendige Daten, insbesondere IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer sowie Browser- und
        Betriebssysteminformationen. Dies ist erforderlich, um die Website auszuliefern, ihre Sicherheit zu gewährleisten und Missbrauch
        abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb).
      </p>
      <p>
        Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung. Eine Übermittlung in die USA ist möglich; sie erfolgt auf Grundlage des
        EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln. Weitere Informationen: https://vercel.com/legal/privacy-policy
      </p>
      <p>
        Die Programmierschnittstelle (API) von E46BUILD schreibt zusätzlich ein eigenes Zugriffsprotokoll: je Anfrage Methode, aufgerufene Adresse
        (einschließlich der zufälligen Kennung einer Konfiguration), Host sowie IP-Adresse und Port des Aufrufers – ohne Browserkennung. Diese
        technischen Zugriffsprotokolle verarbeitet Vercel für uns und speichert sie für die Dauer der Log-Aufbewahrung von Vercel (derzeit
        höchstens 1 Tag). Rechtsgrundlage ist auch hier Art. 6 Abs. 1 lit. f DSGVO (Sicherheit und Betrieb).
      </p>

      <h2>4. Schriftarten</h2>
      <p>Alle Schriftarten werden lokal von unserem Server ausgeliefert. Es findet keine Verbindung zu Servern von Google oder anderen Drittanbietern statt.</p>

      {/* BL-008 — wording drafted from https://vercel.com/docs/analytics/privacy-policy (version of 2026-06-26): no cookies,
          visitors grouped by a hash built from the request and discarded after 24 h, aggregated data only, no cross-site tracking. */}
      <h2>5. Reichweitenmessung und Ladezeiten (Vercel Web Analytics, Vercel Speed Insights)</h2>
      <p>
        Um zu verstehen, welche Seiten gelesen werden, nutzen wir Vercel Web Analytics, einen Dienst der Vercel Inc. (USA), die auch unsere Website
        hostet. Der Dienst setzt keine Cookies. Bei jedem Seitenaufruf werden erfasst: Zeitpunkt, aufgerufene
        Seite und verweisende Seite (Referrer), gefilterte URL-Parameter, ungefährer Standort (Land, Region, Stadt), Betriebssystem und Browser
        jeweils mit Version, Gerätetyp (Desktop, Tablet oder Mobil) sowie die Version des Analyse-Skripts. Mehrere Aufrufe desselben Besuchs werden über einen aus der Anfrage gebildeten Hash-Wert
        zusammengefasst, der nach 24 Stunden verworfen wird; deine IP-Adresse wird nicht zusammen mit diesen Daten gespeichert, und eine Wiedererkennung über andere
        Websites hinweg oder eine Zuordnung zu deiner Person ist nicht möglich. Wir sehen ausschließlich zusammengefasste Statistiken.
        Außerdem zählen wir, wie oft ein Link zu einem unserer Konfiguratoren (z. B. E46BUILD) angeklickt wird: Dabei wird ein Ereignis an Vercel Web
        Analytics übermittelt, das nur den Namen des Konfigurators und die Seite enthält, auf der geklickt wurde (samt der Stelle auf der Seite,
        z. B. Fußzeile), zusammen mit denselben Angaben wie bei einem Seitenaufruf. Kommst du über einen von uns gesetzten Link
        (erkennbar am Zusatz „from=…“ in der Adresse: aus unserem Instagram-Profil, unserem Projekt-PDF, Reddit, einer E-Mail oder WhatsApp),
        übermitteln wir beim Laden der ersten Seite ein Ereignis an Vercel Web
        Analytics, das nur diese Herkunft und die aufgerufene Seite (ohne Parameter) enthält, zusammen mit denselben Angaben wie bei einem
        Seitenaufruf; in deinem Browser wird dafür nichts gespeichert. Einmal je Besuch übermitteln wir außerdem ein Ereignis, das nur die
        Breitenklasse deines Bildschirms (z. B. Smartphone, Tablet oder Desktop) und seine Pixeldichte (1, 2 oder 3 und mehr) enthält, ohne
        genaue Maße, zusammen mit denselben Angaben wie bei einem Seitenaufruf; auch dafür wird in deinem Browser nichts gespeichert.
        Ebenso zählen wir im Fan-Shop, wie oft ein Sticker in den Warenkorb gelegt, die Zahlung begonnen und eine Bestellung abgeschlossen
        wird: Dabei werden Ereignisse an Vercel Web Analytics übermittelt, die nur das Motiv, die Anzahl der Sticker, eine Preisspanne und die
        Sprache der Seite enthalten, zusammen mit denselben Angaben wie bei einem Seitenaufruf; personenbezogene Daten sowie Bestell- oder
        Zahlungsnummern sind nicht dabei.
      </p>
      {/* BL-082 — checked against @vercel/speed-insights 2.0.0 and its script (/_vercel/speed-insights/script.js, script version
          0.1.3): one POST per page with the measured values (LCP, FCP, TTFB, CLS, INP/FID), page address and route, the page
          element concerned (CSS selector), the connection type (e.g. "4g") and SDK/script versions. No cookies, no local storage;
          not sent from headless browsers; beforeSend drops everything on devices in internal mode and strips query and hash from the page address
          (components/SiteAnalytics.tsx). */}
      <p>
        Um zu sehen, wie schnell unsere Seiten laden, nutzen wir auf dieser Website und auf e46.zauberlabs.de (Abschnitt 10) außerdem Vercel
        Speed Insights, ebenfalls von Vercel Inc.: Dein Browser sendet dabei Messwerte ohne Nutzerkennung zu Ladegeschwindigkeit,
        Layout-Stabilität und Reaktionszeit der Seite an Vercel, zusammen mit der aufgerufenen Seite (ohne Parameter), dem betroffenen Seitenelement, der Art der Netzverbindung (z. B.
        „4g“) und der Version des Messskripts; der Dienst setzt keine Cookies und speichert nichts auf deinem Gerät, und wir sehen nur von Vercel
        zusammengefasste Werte.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse, die Nutzung unserer Website zu verstehen und sie zu verbessern). Da
        beide Dienste keine Cookies setzen, ist dafür keine Einwilligung nach § 25 TDDDG erforderlich. Es gilt der mit Vercel geschlossene Vertrag zur Auftragsverarbeitung (siehe Abschnitt 3). Weitere Informationen:
        https://vercel.com/docs/analytics/privacy-policy und https://vercel.com/docs/speed-insights/privacy-policy
      </p>

      {/* BL-051 — own anonymous statistics (PO decision 2026-10-19, option A: daily salted hash in a HyperLogLog, salt deleted
          after 24 h, 13-month retention). Text as drafted by the Builder and approved in principle by the PO; the § 25 TDDDG
          question is with the lawyer brief and deliberately not stated here. Code: app/api/m, lib/metrics*.ts. */}
      <h2>6. Eigene Reichweitenmessung</h2>
      <p>
        Zusätzlich zu Vercel Web Analytics zählen wir selbst, wie unsere Artikel gelesen werden. Beim Aufruf eines Artikels sendet dein Browser
        eine kurze Meldung an unseren Server: welcher Artikel in welcher Sprache aufgerufen wurde und von welcher Website du kamst – nur deren
        Domainname, z. B. google.com. Beim Verlassen der Seite meldet er, wie lange der Artikel ungefähr aktiv angezeigt wurde und ob du bis zum
        Ende gelesen hast. Klicks auf Links zu unseren Konfiguratoren zählen wir ebenso. Dein ungefähres Land, das unser Hoster aus deiner
        IP-Adresse ableitet, zählen wir getrennt von allen anderen Angaben. Gibst du eine Stimme im Community-Voting ab, zählen wir außerdem pro
        Tag, für welches Auto abgestimmt wurde, von welcher Website du auf unsere Seite gekommen bist (nur der Domainname) und – getrennt davon –
        dein ungefähres Land; nimmst du eine Stimme zurück, zählen wir pro Tag nur, für welches Auto. Diese Zähler sind nicht mit der
        zufälligen Kennung aus Abschnitt 7 verknüpft.
      </p>
      <p>
        Gespeichert werden ausschließlich Tageszähler (z. B. „Artikel X: 42 Aufrufe“) bei unserem Datenbank-Dienstleister (Abschnitt 9); Daten
        einzelner Besucher legen wir nicht ab, und wir setzen keine Cookies und speichern nichts in deinem Browser. Um mehrfache Aufrufe desselben
        Lesers an einem Tag nur einmal zu zählen, bilden wir aus deiner IP-Adresse, der Kennung deines Browsers und einem täglich wechselnden
        Zufallswert einen Hash-Wert. Er fließt nur in eine statistische Zählstruktur ein, aus der er sich nicht zurückgewinnen lässt; der
        Zufallswert wird nach 24 Stunden gelöscht. Dafür speichern wir deine IP-Adresse nicht. Die Tageszähler löschen wir nach 13 Monaten.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse, zu verstehen, welche Artikel gelesen werden, und sie zu
        verbessern).
      </p>

      <h2>7. Community-Voting</h2>
      <p>
        Du kannst abstimmen, welches Auto wir als Nächstes umsetzen. Damit jede Person pro Auto nur einmal abstimmen kann, setzen wir beim
        Abstimmen ein Cookie namens „zl_vid“ mit einer zufälligen Kennung (Speicherdauer: 12 Monate). Es enthält keine Angaben zu deiner Person
        und wird nicht für Tracking verwendet. Das Cookie ist für die von dir ausdrücklich gewünschte Abstimmfunktion unbedingt erforderlich
        (§ 25 Abs. 2 Nr. 2 TDDDG); die weitere Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Dieselbe zufällige Kennung
        speichern wir außerdem auf unserem Server zu jedem Auto, für das du abgestimmt hast, ohne Ablaufdatum – nur so können wir Doppelstimmen
        verhindern; deiner Person lässt sie sich nicht zuordnen. Stimmen aus Browsern, in denen wir selbst unsere interne Markierung gesetzt
        haben (ein Cookie „zl_internal“, das es nur auf unseren eigenen Geräten gibt), zählen wir nicht mit; dafür lesen wir beim Abstimmen nur
        diese Markierung. Für unsere Statistik speichern wir zu jeder gezählten Stimme (und jeder zurückgenommenen) nur das Auto, die Stunde
        der Abstimmung, dein ungefähres Land (von unserem Hoster aus der IP-Adresse abgeleitet, die wir dafür nicht speichern), die Seite, über
        die du gekommen bist (nur die Domain, z. B. google.com, oder „direkt“), und die Sprache der Seite – ohne Cookie-Kennung, IP-Adresse
        oder andere Angaben zu deiner Person. Diese Einträge bewahren wir ohne zeitliche Begrenzung auf; sie enthalten keine Angaben, die sich deiner Person zuordnen lassen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse, zu verstehen, welche Autos gewünscht werden und woher die Stimmen kommen).
        {/* BL-104: lib/metrics-store.ts pushVoteLog — vl:{YYYY-MM}, six fields; BL-104.1: kept without expiry (PERSIST). */}
        {/* BL-078: app/api/vote/route.ts reads the zl_internal cookie (lib/internal-mode-client.ts hasInternalMarker); such votes go to
            voters-internal:{car} and never change the count. Withdrawals: vw:{day} in lib/metrics-store.ts. */}
      </p>
      <p>
        Zum Schutz vor Missbrauch (z. B. automatisierten Massenabstimmungen) wird deine IP-Adresse ausschließlich in gehashter (unkenntlich gemachter) Form
        verarbeitet und nach spätestens 10 Minuten gelöscht. Rückschlüsse auf deine Person sind uns dadurch nicht möglich. Rechtsgrundlage ist
        Art. 6 Abs. 1 lit. f DSGVO.
      </p>

      <h2>8. Autovorschläge</h2>
      <p>
        Wenn du uns über das Formular ein Auto vorschlägst, speichern wir deinen Text und – nur falls du sie angibst – deine E-Mail-Adresse, um
        dich zu informieren, wenn wir dieses Auto umsetzen. Zusammen mit dem Vorschlag speichern wir außerdem die Sprache der Seite (Deutsch oder
        Englisch) und den Zeitpunkt des Vorschlags. Die Angabe der E-Mail-Adresse ist freiwillig; Rechtsgrundlage ist deine Einwilligung
        (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie jederzeit per E-Mail an {C.email} widerrufen; wir löschen deine Adresse dann umgehend,
        spätestens jedoch, wenn der Zweck entfallen ist.
      </p>
      <p>
        Vorschläge werden erst nach unserer Prüfung veröffentlicht, und zwar nur als Name des Fahrzeugmodells im Community-Voting – ohne
        Bezug zu deiner Person und niemals zusammen mit deiner E-Mail-Adresse.
      </p>

      <h2>9. Datenbank-Dienstleister</h2>
      <p>
        Abstimmungen, Vorschläge und die Tageszähler unserer eigenen Reichweitenmessung (Abschnitt 6) werden bei Upstash, Inc. (USA) in einem Rechenzentrum in Frankfurt am Main gespeichert. Mit Upstash besteht
        ein Vertrag zur Auftragsverarbeitung; soweit ein Zugriff aus den USA möglich ist, erfolgt er auf Grundlage der EU-Standardvertragsklauseln.
        Weitere Informationen: https://upstash.com
      </p>

      {/* BL-031 — E46BUILD configurator. Facts from the e46 code (master 63cf51e) and the Neon/Databricks privacy notice (2026-10-06).
          Wording approved by the PO 2026-10-07: Vercel plan Pro without Observability Plus → runtime-log retention 1 day
          (https://vercel.com/docs/logs/runtime, 2026-08-28: Hobby 1 h, Pro 1 day, Pro + Observability Plus 30 days, Enterprise 3 days);
          Neon DPA with SCCs accepted; records kept indefinitely without personal reference (the planned 30-day cleanup, E46 T-066, was
          cancelled by the PO).
          BL-087 (Writer's text, 2026-10-27): the opening describes how E46BUILD starts today — body style first, or taken from a
          start link (?start=<body>, optionally &section=…, T-179), then only fit questions; the free-text "Beschreibe dein Auto" box
          is gone (e46build master 1c64fe32, apps/web/src/app/HomePage.tsx T-144: describe box removed; ?describe= is development only). */}
      <h2>10. E46BUILD-Konfigurator (e46.zauberlabs.de)</h2>
      <p>
        Unser Konfigurator E46BUILD läuft unter e46.zauberlabs.de. Ohne Konto und ohne Anmeldung kannst du dort dein Auto auswählen und eine
        Konfiguration zusammenstellen. Du beginnst mit der Karosserieform deines E46, zum Beispiel Touring; kommst du über einen Link, der die
        Karosserieform und gegebenenfalls einen Bereich wie Felgen schon enthält, übernimmt E46BUILD diese Auswahl. Danach fragt E46BUILD nur, was
        für die Passform eines Teils nötig ist, etwa Baujahr, Facelift oder Motor. Ein Freitextfeld zur Beschreibung deines Autos gibt es nicht. Gespeichert
        werden nur die Angaben, die du bestätigst oder aus Listen auswählst: Karosserieform, Modell, Baujahr und deine Antworten auf Passform-Fragen
        (z. B. die Scheinwerferform), sowie die Teile, die du in deine Konfiguration legst – je Teil das Produkt und ein Abbild des gewählten
        Händlerangebots (Händlername, Link zum Angebot, Preis). Jede Konfiguration erhält dafür eine zufällige Kennung und optional eine Bezeichnung,
        die du selbst vergibst. Wir verwenden dein ungefähres Land, das unser Hoster aus deiner IP-Adresse ableitet, nur um anzuzeigen, welche
        Verkäufer zu dir liefern, und um zu entscheiden, ob wir dein Auto als US-Fahrzeug oder als europäisches Fahrzeug behandeln, also welche
        Teilenummern und Verkäufer dazu passen. Dafür speichern wir deine IP-Adresse nicht. Außerdem speichern wir dein ungefähres Land (nur den
        zweistelligen Ländercode, z. B. „DE“, nie deine IP-Adresse) zusammen mit den Teilen, die du dir in der Konfiguration ansiehst, sowie,
        ob dein Auto als US- oder europäisches Fahrzeug gilt, um zu verstehen, in welchen Ländern welche Teile gesucht werden. Um zu erfahren,
        wie lange der E46-Konfigurator genutzt wird, sendet dein Browser beim Verlassen oder Wechseln der Seite die Anzahl der Sekunden, die der
        Konfigurator auf deinem Bildschirm sichtbar war, zusammen mit der anonymen ID deines Projekts, einer zufälligen Kennung für diesen Besuch
        (neu bei jedem Seitenaufruf) und deinem Land (zwei Buchstaben, z. B. DE). Dafür speichern wir weder deine IP-Adresse noch Browserangaben
        oder Cookies, nichts wird an Dritte weitergegeben, und die Daten werden zusammen mit dem Projekt gelöscht.
        {/* BL-129 (PO 2026-11-12, with E46 T-311): the time-in-configurator sentence (visible seconds, project ID, a per-page-load visit
            ID, 2-letter country), approved wording, kept as the PO wrote it.
            BL-071: E46BUILD T-136 (master 81b52ab, rule e46-market-from-owner-country): market US for a US visitor, decided per
            request in apps/api/src/domain/vehicle-knowledge.ts requestDetectedMarket, never written to the car.
            BL-117 (PO 2026-11-05, with E46 T-207): the demand events store the 2-letter country code from Vercel (never the IP), so the
            clause "country only with a seller notification" is gone; so is the clause that the US/Europe market is not stored, as the
            demand events have stored it since E46 T-074 (DemandEvent.market); the PO chose to name it (2026-11-05). */}
      </p>
      <p>
        Bei Konfigurationen ohne Konto werden kein Name, keine E-Mail-Adresse, keine IP-Adresse, keine Cookie-Kennung und kein Freigabelink
        gespeichert; die zufällige Kennung deines Projekts liegt im lokalen Speicher deines Browsers (siehe unten). Konfigurationen ohne Konto bewahren wir ohne
        Personenbezug auf, um zu verstehen, was Besitzer konfigurieren und kaufen möchten, und um den Dienst zu
        verbessern – so lange, wie sie für diesen Zweck erforderlich sind. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am
        Betrieb und an der Verbesserung des Konfigurators). Ohne Konto ist ein Bezug zu deiner Person nur vorübergehend möglich: Für höchstens einen Tag enthält
        das Zugriffsprotokoll des Hostings (Abschnitt 3) deine IP-Adresse zusammen mit der zufälligen Kennung in der aufgerufenen Adresse; nach Ablauf
        dieser Log-Aufbewahrung lassen sich die Datensätze keiner Person mehr zuordnen – es sei denn, du trägst selbst personenbezogene Angaben in die
        Bezeichnung ein. Die Konfigurationen liegen in unserer Datenbank (Abschnitt 11).
      </p>
      {/* BL-122 (PO 2026-11-06, with E46 T-277): E46BUILD's own Analytics events, and visit_from there as on this site (BL-119);
          the missing-translation sentence covers E46BUILD's api_text_missing event (T-256), approved by the PO 2026-11-07. */}
      {/* T-403 (PO-approved 2026-12-10; e46build docs/legal/t403-datenschutz-new-flow.md @ bb33ace7): the new flow (FLOW_V4). These three
          paragraphs replace „Ohne Konto setzt E46BUILD keine Cookies und legt nichts im lokalen Speicher deines Browsers ab“; the rest of
          that sentence („für ein Konto siehe den folgenden Absatz“) stays where it was. Live together with the flow's production switch. */}
      <p>
        <strong>Dein Projekt in diesem Browser.</strong> „Wo kaufen“ merkt sich dein Projekt in diesem Browser: nur seine zufällige Kennung, im
        lokalen Speicher deines Browsers, damit es sich öffnet, wenn du zurückkommst. Kein Cookie, kein Name, keine E-Mail-Adresse. Du kannst sie
        jederzeit löschen, indem du die Websitedaten dieser Seite in deinem Browser löschst.
      </p>
      <p>
        <strong>Deine E-Mail-Adresse, wenn du sie angibst.</strong> Gibst du in „Wo kaufen“ deine E-Mail-Adresse an, nutzen wir sie nur, um dir zu
        schreiben, wenn ein Händler ein Teil hat, das du deinem Projekt hinzugefügt hast. Wir schicken zuerst eine E-Mail, um die Adresse zu
        bestätigen; bis du den Link darin öffnest, schicken wir nichts weiter. Jede E-Mail enthält einen Link, der das mit einem Klick beendet
        und deine Adresse löscht. Händler bekommen deine E-Mail-Adresse nie. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a
        DSGVO), die du mit diesem Link widerrufst. Die E-Mails verschicken wir über Brevo (Abschnitt 12).
      </p>
      <p>
        <strong>Was Besitzer suchen.</strong> Wir bewahren auf, welche Teile für welches Auto und in welchem Land hinzugefügt wurden (Teil × Auto ×
        Land). Daraus sehen Händler, welche Teile Besitzer suchen. Es enthält keine E-Mail-Adresse, keinen Namen und keine IP-Adresse und bleibt
        bestehen, wenn deine Adresse gelöscht wird. Rechtsgrundlage ist unser berechtigtes Interesse am Betrieb und an der Verbesserung des
        Konfigurators und daran, Händler für diese Teile zu finden (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      {/* T-409 (PO, via the Coordinator, 2026-12-18; e46build docs/legal/t409-datenschutz-browser-language.md, agent-3/T-409-language-funnel
          @ 6d06b1e5): the browser-language visit log. Live together with T-409's production promote. */}
      <p>
        <strong>Browsersprache.</strong> Für die Nutzungsstatistik speichern wir je Besuch von E46BUILD die Hauptsprache deines Browsers (nur das
        Kürzel wie „de“, nie die ganze Liste), die angezeigte Seitensprache, wie weit du gekommen bist (Auto gewählt, ein Schritt, ein Teil
        hinzugefügt, Wo kaufen) und wie lange die Seite sichtbar war – unter einer Zufallsnummer nur für diesen einen Besuch, die nicht in deinem
        Browser gespeichert wird, ohne deine IP-Adresse, ohne Cookie und ohne dein Auto. Rechtsgrundlage ist unser berechtigtes Interesse, den
        Konfigurator für Besitzer in jeder Sprache zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Für ein Konto siehe den folgenden Absatz. Zur
        Reichweitenmessung nutzt auch e46.zauberlabs.de Vercel Web Analytics – ohne Cookies, zusammengefasste Seitenaufrufe und Besucherzahlen sowie
        einzelne Ereignisse, die nur die jeweils genannte Angabe enthalten –, zur Messung der Ladezeiten Vercel Speed Insights; es gilt Abschnitt 5.
        Kommst du über einen von uns gesetzten Link (Zusatz „from=…“: aus unserem Instagram-Profil, unserem Blog, unserem Projekt-PDF, Reddit,
        einer E-Mail oder WhatsApp) zu E46BUILD, übermitteln wir wie in Abschnitt 5 beim
        Laden der ersten Seite ein Ereignis nur mit dieser Herkunft und der aufgerufenen Seite (ohne Parameter); in deinem Browser wird dafür
        nichts gespeichert. Fehlt für einen Hinweistext von E46BUILD noch die deutsche Übersetzung, übermitteln wir ein Ereignis nur mit diesem
        englischen Text. Einmal je Besuch übermitteln wir außerdem wie in Abschnitt 5 ein Ereignis, das nur die Breitenklasse deines Bildschirms
        (z. B. Smartphone, Tablet oder Desktop) und seine Pixeldichte (1, 2 oder 3 und mehr) enthält, ohne genaue Maße; auch dafür wird in deinem
        Browser nichts gespeichert. Darüber hinaus setzt E46BUILD keine Tracking- oder Analyse-Tools ein. Schriftarten werden lokal ausgeliefert; es findet
        keine Verbindung zu Google Fonts statt. Angebote im Konfigurator verlinken auf die Websites externer Händler; sobald du einem solchen Link
        folgst, gelten deren Datenschutzbestimmungen (Abschnitt 14).
      </p>

      {/* BL-098 — E46 T-196 plan feedback (e46build agent-3/T-196-plan-feedback 09457dc2): PlanFeedback rows (rating 1–5, fixed
          topics, a note of at most 200 characters) linked only to the build's random id, deleted with the build (onDelete Cascade);
          at most 3 per build per 24 h; not cleared by releaseAll/detach (PO decision 2026-10-28). Wording decided by the PO via the
          Coordinator. Must be live before or with the E46 release. */}
      <p>
        <strong>Rückmeldung zu deinem Plan (optional).</strong> Auf der Seite „Mein E46-Plan“ kannst du den Konfigurator mit 1 bis 5 Sternen
        bewerten, aus festen Themen auswählen, was du dir als Nächstes wünschst, und eine kurze Notiz (höchstens 200 Zeichen) hinzufügen. Wir speichern
        deine Bewertung, die gewählten Themen und deine Notiz nur zusammen mit der zufälligen Kennung der Konfiguration – ohne Namen, E-Mail-Adresse
        oder IP-Adresse – und nutzen sie nur, um zu entscheiden, was wir verbessern und als Nächstes ergänzen. Bitte schreib keine persönlichen
        Angaben in die Notiz. Die Rückmeldungen bewahren wir so lange auf wie die Konfiguration (siehe oben), auch wenn du dein Konto löschst oder die
        Konfiguration aus deinem Konto entfernst; sie haben dann keinen Bezug mehr zu dir. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an der Verbesserung des Konfigurators).
      </p>

      {/* BL-043 — owner accounts (E46 card T-078). Text from e46build docs/legal/t078-lawyer-review.md § 6, adjusted per the
          Coordinator's brief and approved by the PO on 2026-10-12 (T-078.6b live in production a5ad73d; Brevo DPA in place).
          E46BUILD accounts are switched on in production only once this text is live. */}
      <p>
        <strong>Konto (optional): Konfigurationen speichern.</strong> Den Konfigurator kannst du ohne Konto nutzen. Nur wenn du eine Konfiguration
        speichern möchtest („Meinen Build speichern“), legst du ein Konto an. Dafür verarbeiten wir deine E-Mail-Adresse: Wir senden dir einen
        einmaligen Anmeldelink (gültig 15 Minuten) und verknüpfen deine gespeicherten Konfigurationen mit deinem Konto, damit du sie auf jedem Gerät
        wieder öffnen kannst. Ein Passwort gibt es nicht. Solange du angemeldet bist, werden neue Konfigurationen automatisch in deinem Konto
        gespeichert.
      </p>
      <p>
        Für die Anmeldung setzen wir ein technisch notwendiges Cookie, das dich bis zu 60 Tage angemeldet hält (bei Nutzung verlängert) und beim
        Abmelden oder Löschen des Kontos entfernt wird. Zu deinem Konto und zur Anmeldung speichern wir weder IP-Adresse noch Browserkennung. Um
        Missbrauch der Anmelde-E-Mails zu verhindern, zählen wir Anfragen je E-Mail-Adresse und je IP-Adresse; dabei speichern wir nur einen mit einem
        geheimen Schlüssel gebildeten Prüfwert (Hash), nicht die Adresse selbst, und löschen ihn in der Regel nach etwa einem Tag.
      </p>
      <p>
        Die Anmelde-E-Mails versenden wir über Brevo als Auftragsverarbeiter (Abschnitt 12); Absender ist hello@zauberlabs.de. Sie enthalten nur den
        Anmeldelink – keine Werbung. Brevo kann technisch erfassen, ob eine Anmelde-E-Mail geöffnet und ob der Link darin angeklickt wurde; diese
        Angaben nutzen wir nicht.
      </p>
      <p>
        Rechtsgrundlage für Konto, Anmeldung und gespeicherte Konfigurationen ist Art. 6 Abs. 1 lit. b DSGVO, für den Missbrauchsschutz Art. 6 Abs. 1
        lit. f DSGVO. Deine Daten bleiben gespeichert, bis du dein Konto löschst. Auf der Seite „Meine Builds“ kannst du jederzeit deine Daten
        herunterladen, einzelne Konfigurationen aus deinem Konto entfernen oder dein Konto löschen. Beim Löschen entfernen wir deine E-Mail-Adresse und
        alle Anmeldedaten; deine Konfigurationen bleiben ohne Bezug zu dir und ohne von dir eingegebene Freitexte erhalten (siehe oben) – mit Ausnahme
        der Notiz in einer Rückmeldung zu deinem Plan, die ebenfalls ohne Bezug zu dir erhalten bleibt. Die Daten liegen
        in unserer Datenbank (Abschnitt 11).
      </p>
      {/* BL-052 — E46 T-106 "Notify me when a seller is found". Based on the draft in e46build docs/plans/t106-notify-when-seller-found.md § 6
          (master 889252d), shortened, with the PO's facts of 2026-10-19. Lawyer question Q17 (service message vs. advertising) is open. */}
      <p>
        <strong>Benachrichtigung, wenn ein Verkäufer gefunden ist (optional).</strong> Gibt es für ein passendes Teil noch keinen Verkäufer, kannst
        du dich mit deinem Konto benachrichtigen lassen. Dafür speichern wir zu deinem Konto, für welche Konfiguration und welches Teil du
        benachrichtigt werden möchtest, das Land, in das geliefert werden soll (wie oben beschrieben aus deiner IP-Adresse abgeleitet, falls erkannt), und das Datum.
        Gibt es einen Verkäufer, der das Teil anbietet und in dieses Land liefert, sehen nur wir als Betreiber auf einer geschützten Admin-Seite deine
        E-Mail-Adresse, das Teil, die Bezeichnung deiner Konfiguration, den Tag deiner Anfrage und das Land, um dir von hello@zauberlabs.de eine E-Mail
        zu schreiben. Dafür erheben wir keine weiteren Daten; nichts davon wird kopiert, zwischengespeichert, protokolliert oder an Dritte weitergegeben.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Du kannst Benachrichtigungen jederzeit auf „Meine Builds“ beenden.
        Beendest du eine Benachrichtigung, löschen wir sie sofort. Offene Benachrichtigungen enden nach 12 Monaten und werden dann gelöscht. Nachdem wir dir
        geschrieben haben, bleibt die Benachrichtigung noch 30 Tage gespeichert, damit du auf „Meine Builds“ siehst, dass ein Verkäufer gefunden wurde, und wird dann gelöscht.
        Beim Löschen deines Kontos oder beim Entfernen der Konfiguration aus deinem Konto löschen wir sie sofort. Es bleibt nur eine anonyme Zählung ohne
        Bezug zu dir. Deine Benachrichtigungen sind Teil deines Datenexports.
      </p>

      <h2>11. Datenbank-Dienstleister für E46BUILD (Neon)</h2>
      <p>
        Die Daten des Konfigurators (Abschnitt 10) werden bei Neon, LLC (USA; ein Unternehmen von Databricks, Inc.) gespeichert, eingerichtet über den
        Vercel Marketplace, in einem Rechenzentrum in Frankfurt am Main (AWS-Region eu-central-1). Mit Neon besteht ein Vertrag zur Auftragsverarbeitung
        einschließlich der EU-Standardvertragsklauseln; Databricks, Inc. und Neon, LLC sind zudem nach dem EU-US Data Privacy Framework zertifiziert.
        Weitere Informationen:
        https://www.databricks.com/legal/privacynotice
      </p>

      {/* BL-085: with the shop launched, Brevo also sends the withdrawal confirmations (§ 15); the title loses "für E46BUILD". */}
      <h2>12. {SHOP_LAUNCHED ? "E-Mail-Versand (Brevo)" : "E-Mail-Versand für E46BUILD (Brevo)"}</h2>
      <p>
        Die Anmelde-E-Mails für E46BUILD-Konten (Abschnitt 10) versenden wir über Brevo (Paris, Frankreich) als Auftragsverarbeiter. Dabei verarbeitet
        Brevo deine E-Mail-Adresse, den Betreff und den Anmeldelink. Mit Brevo besteht ein Vertrag zur Auftragsverarbeitung.
        {SHOP_LAUNCHED &&
          " Ebenfalls über Brevo versenden wir die Bestellbestätigungen und die Eingangsbestätigungen für Widerrufe aus unserem Fan-Shop, jeweils mit einer Kopie an uns; dabei verarbeitet Brevo deine E-Mail-Adresse und den Inhalt der Bestätigung, bei Bestellungen auch Name, Lieferadresse und Artikel (Abschnitt 15)."}
      </p>

      <h2>13. Kontakt per E-Mail</h2>
      <p>
        Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine Angaben zur Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO)
        und löschen sie, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>

      <h2>14. Externe Links</h2>
      <p>
        Unsere Konfiguratoren verlinken auf externe Händler und Plattformen. Erst wenn du einen solchen Link anklickst, verlässt du unsere
        Website; ab dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>
      {/* BL-061 (DRAFT; release together with E46BUILD T-123) — adapted from e46build
          docs/plans/t091-6-epn-phase1.md § 6 (branch agent-2/T-091.6-epn-plan, 0c7b09e), du form; updated 2026-10-21 for T-123 (eBay
          SEARCH links on part pages). EPN privacy-notice URL supplied by the PO (agents may not open eBay pages). The consent question is in
          the lawyer brief. */}
      <p>
        <strong>eBay Partner Network.</strong> Auf den Teile-Seiten von E46BUILD führen einige Links zu einer passenden Suche auf eBay. Diese Links
        enthalten eine Kennung des eBay Partner Network (eBay Partner Network, Inc., USA), damit eBay einen Kauf unserem Angebot zuordnen kann; wir
        erhalten dafür unter Umständen eine Provision, der Preis ändert sich für dich nicht. Wir selbst setzen dafür keine Cookies und speichern keine
        Klicks auf diese Links. Erst wenn du einen solchen Link anklickst, verarbeitet eBay auf seinen Seiten Daten (z. B. Cookies, Klick- und
        Kaufdaten) nach seinen eigenen Bestimmungen; siehe den Datenschutzhinweis des eBay Partner Network:
        https://partnernetwork.ebay.com/page/network-agreement#privacy-notice. Informationen zum Widerspruch findest du im Datenschutzhinweis des eBay
        Partner Network (Link oben).
      </p>
      {/* BL-062 (Coordinator 2026-10-22; e46build T-102.5, apps/api/src/ebay/browse.ts on master 4392b212, read-only): live eBay
          listings via the Browse API, server-side; part numbers + delivery country only; in-memory cache (re-fetched after 3 h, never
          shown after 6 h, no age sweep: entries are replaced, pushed out by the 500-entry cap or lost on restart — Editor review of
          151dbd5); images via our proxy; affiliate links. Categories and the seller-name use (repeat listings: same seller + same
          title are dropped) per e46build agent-1/T-128-ebay-more-categories 5d5edfeb (T-127/T-128). 
          BL-069: eBay picks in the plan per e46build agent-1/T-133-ebay-in-plan 6c27f870 — the plan stores buyingOption
          { id: "ebay:<itemId>", kind: our unit type, label: our fixed label } only; getItem sends item id + country + EPN context;
          itemFor keeps the row in memory (≤ 3 h fresh, never > 6 h); removeItem/removeLine delete it; account deletion keeps the
          plan without the user (Abschnitt 10).
          T-134 (e46build master 075d9fb, live): EBAY_US + USD and ebay.com EPN links for a US delivery country, EBAY_DE + EUR
          otherwise (ebayMarketplaceFor); same request data; the US is now a recognised owner country. A US pick is stored as
          "ebay:<itemId>@EBAY_US" (packages/types/src/ebay.ts ebayBuyingOptionId), so the plan also keeps the marketplace. */}
      <p>
        <strong>eBay-Angebote in E46BUILD.</strong> Für manche Teile (Felgen, Scheinwerfer, Stoßstangen und Lenkräder) zeigt E46BUILD zusätzlich aktuelle Angebote von eBay, die zu
        deinem Auto passen. Dafür fragt unser Server – nicht dein Browser – die Programmierschnittstelle von eBay ab und übermittelt dabei nur unsere
        BMW-Teilenummern und das Lieferland. Das Land leitet unser Hoster aus deiner IP-Adresse ab (siehe Abschnitt 10); deine IP-Adresse selbst,
        Cookies oder Kontodaten werden nicht an eBay übermittelt. Die Ergebnisse halten wir nur im Arbeitsspeicher unseres Servers vor: Nach 3
        Stunden fragen wir eBay neu ab, und Angebote, die älter als 6 Stunden sind, zeigen wir nie an. Ältere Einträge werden überschrieben oder beim
        nächsten Neustart verworfen. Fügst du ein eBay-Angebot zu deinem Plan hinzu, speichern wir bei deinem Plan nur das Teil, die
        eBay-Artikelnummer, bei Angeboten von eBay USA einen Vermerk dafür, und unsere Einordnung (Satz, Paar, einzeln) – keinen Titel, Preis, Verkäufer, kein Bild und keinen Link. Zeigen wir den Plan an, fragt unser Server dieses eine Angebot
        bei eBay ab und übermittelt dabei nur die Artikelnummer, das Lieferland und unsere Partner-Kennung; die Antwort halten wir wie oben beschrieben
        nur im Arbeitsspeicher. Ist das Angebot beendet, zeigt der Plan das an. Die Artikelnummer bleibt gespeichert, solange der Plan besteht; Pläne
        bewahren wir wie in Abschnitt 10 beschrieben auf, auch ohne Konto und ohne Bezug zu deiner Person. Entfernst du das Teil aus deinem Plan, löschen
        wir die Artikelnummer. Den Namen des Verkäufers zeigen wir so an, wie eBay ihn liefert, und nutzen ihn sonst nur, um doppelte Angebote desselben Verkäufers auszublenden. Die Bilder der Angebote laden wir über
        unseren eigenen Server, sodass dein Browser beim Ansehen der Seite keine Verbindung zu eBay aufnimmt. Jedes Angebot verlinkt mit einem Link des
        eBay Partner Network zu eBay; erst wenn du ihn anklickst, setzt eBay eigene Cookies (siehe oben).
        Liegt dein Lieferland in den USA, nutzen wir für die Angebote, die Suchlinks und die Links eBay USA (ebay.com), sonst eBay Deutschland
        (ebay.de); übermittelt werden in beiden Fällen dieselben Angaben.
      </p>

      {/* BL-085: § 15 as drafted by the Writer (e46 docs/copy/bl085-shop-legal-texts.md § 4) with the Editor's resolutions; the
          withdrawal paragraph matches app/api/withdrawal (Brevo, nothing stored beyond the two e-mails). Not lawyer-reviewed. */}
      {SHOP_LAUNCHED && (
        <>
          <h2>15. Bestellungen und Zahlungen (Fan-Shop)</h2>
          <p>
            <strong>Warenkorb.</strong> Was du in den Warenkorb legst und welches Lieferland du wählst, speichern wir nur im lokalen Speicher deines Browsers
            („localStorage“, Einträge „zl_shop_cart“ und „zl_shop_country“). Wir verwenden dafür kein Cookie und speichern es nicht auf unserem Server. Du kannst die
            Einträge jederzeit über die Einstellungen deines Browsers löschen; nach einer erfolgreichen Bestellung leeren wir den Warenkorb selbst. Diese Speicherung
            ist für den von dir gewünschten Warenkorb unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
          </p>
          <p>
            <strong>Bestellung und Zahlung.</strong> Wenn du auf „Weiter zur Zahlung“ klickst, schickt dein Browser den Warenkorb (Artikel und Mengen), das Lieferland
            und die Sprache der Seite an unseren Server. Unser Server berechnet daraus die Preise und legt bei Stripe eine Bezahlsitzung an. Dabei übermittelt er die
            Bestellpositionen (Bezeichnung, Menge, Preis), die Versandkosten, das Lieferland und die Sprache. Name, E-Mail-Adresse, Lieferadresse und Zahlungsdaten
            gibst du direkt auf der Zahlungsseite von Stripe ein; Kartendaten erreichen uns nicht. Zahlungsdienstleister ist die Stripe Payments Europe, Ltd.,
            Dublin, Irland („Stripe“). Stripe verarbeitet diese Daten zur Abwicklung der Zahlung; für eigene Zwecke wie Betrugsprävention und gesetzliche Pflichten
            ist Stripe selbst verantwortlich. Stripe kann Daten auch an die Stripe, Inc. in den USA übermitteln; die Übermittlung stützt sich auf die Zertifizierung
            nach dem EU-US Data Privacy Framework bzw. auf EU-Standardvertragsklauseln (Einzelheiten: https://stripe.com/de/privacy). Auf der Zahlungsseite gelten
            zusätzlich die Datenschutzhinweise von Stripe. Nutzt du Stripe Link, um Zahlungsdaten bei Stripe zu speichern, ist das ein eigener Dienst von Stripe, für
            den Stripe selbst verantwortlich ist. Wählst du PayPal oder Klarna, verarbeiten auch die PayPal (Europe) S.à r.l. et Cie, S.C.A. bzw. die Klarna Bank AB
            deine Zahlungsdaten nach ihren eigenen Datenschutzhinweisen.
          </p>
          <p>
            Die Bestelldaten (Artikel, Name, E-Mail-Adresse, Lieferadresse, Zahlungsstatus) liegen in unserem Stripe-Konto; eine eigene Bestelldatenbank führen wir
            nicht. Stripe schickt dir einen Beleg per E-Mail. Zusätzlich schicken wir dir eine Bestellbestätigung per E-Mail: Dafür liest unser Server nach der Zahlung die Bestellung bei Stripe ab (Name, E-Mail-Adresse,
            Lieferadresse, Artikel, Beträge) und versendet die E-Mail über Brevo (Paris, Frankreich) als Auftragsverarbeiter, mit einer Kopie an
            uns (Abschnitt 12). Auf unserem Server speichern wir davon nichts; bei der Zahlung in Stripe vermerken wir nur, dass die Bestätigung
            verschickt wurde.
          </p>
          <p>
            <strong>Versand.</strong> Für den Versand übergeben wir deine Sendung mit Name und Lieferadresse an die Deutsche Post AG bzw. an DHL.
          </p>
          <p>
            <strong>Widerruf über „Vertrag widerrufen“.</strong> Nutzt du unsere Widerrufsfunktion, verarbeiten wir deinen Namen, deine E-Mail-Adresse, die
            Bestellnummer, das Bestelldatum und die widerrufenen Artikel, um den Widerruf zu bearbeiten und dir die gesetzlich vorgeschriebene Eingangsbestätigung zu
            senden. Die Eingangsbestätigung und eine Kopie an uns versenden wir über Brevo (Paris, Frankreich) als Auftragsverarbeiter; Brevo verarbeitet dafür deine
            E-Mail-Adresse und den Inhalt der Bestätigung (siehe Abschnitt 12). Auf unserem Server speichern wir die Erklärung nicht; als Nachweis bewahren wir nur die
            Kopie dieser E-Mail in unserem Postfach auf, solange Ansprüche aus dem Vertrag geltend gemacht werden können, längstens bis zum Ende der gesetzlichen
            Aufbewahrungsfristen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO (§ 356a BGB) und lit. b DSGVO.
          </p>
          <p>
            <strong>Rechtsgrundlage und Speicherdauer.</strong> Rechtsgrundlage für Bestellung, Zahlung und Versand ist Art. 6 Abs. 1 lit. b DSGVO (Vertrag). Bestell-
            und Buchungsunterlagen bewahren wir auf, solange gesetzliche Aufbewahrungspflichten bestehen (Art. 6 Abs. 1 lit. c DSGVO): Buchungsbelege und Rechnungen
            zehn Jahre, Handels- und Geschäftsbriefe sechs Jahre (§ 147 AO, § 257 HGB). Danach löschen wir sie.
          </p>
        </>
      )}

      {/* BL-118 (DRAFT for the PO, 2026-11-06): our Instagram profile. Facts from lib/instagram/comments.ts and graph.ts: the daily
          digest reads the text and time of comments on our own posts (fields=id,text,timestamp; no username), mails them to
          hello@zauberlabs.de through Brevo, and keeps only the ids of comments already mailed (Redis set "ig:comments:seen").
          Nothing is replied, liked or followed automatically. The Insights joint-controller addendum is Meta's own page. */}
      <h2>{SHOP_LAUNCHED ? 16 : 15}. Unser Instagram-Profil</h2>
      <p>
        Wir betreiben auf Instagram das Profil „zauberlabs“. Instagram ist ein Dienst der Meta Platforms Ireland Ltd. (Irland); was
        Instagram selbst verarbeitet, wenn du unser Profil besuchst oder mit ihm interagierst, regeln die Datenschutzbestimmungen von Meta
        (https://privacycenter.instagram.com/policy). Für die Statistiken, die Instagram uns zu unserem Profil anzeigt, sind wir mit Meta
        gemeinsam verantwortlich; die Vereinbarung dazu: https://www.facebook.com/legal/terms/information_about_page_insights_data.
        Kommentierst du einen unserer Beiträge, rufen wir einmal am Tag über die Schnittstelle von Instagram den Text und den Zeitpunkt
        neuer Kommentare zu unseren eigenen Beiträgen ab – nicht deinen Namen – und schicken sie uns über Brevo (Abschnitt 12) per E-Mail,
        damit wir antworten können. Wir antworten selbst, nie automatisch. Bei uns gespeichert wird dabei nur die Kennung der bereits
        gemeldeten Kommentare, damit keiner doppelt gemeldet wird. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse,
        mit den Menschen zu sprechen, die sich für unsere Konfiguratoren interessieren).
      </p>

      <h2>{SHOP_LAUNCHED ? 17 : 16}. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
        Datenübertragbarkeit (Art. 20) sowie auf Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21). Eine erteilte
        Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Schreib uns dazu einfach an {C.email}. Hast du ein E46BUILD-Konto,
        kannst du auf der Seite „Meine Builds“ jederzeit selbst deine Daten herunterladen, einzelne Konfigurationen aus deinem Konto entfernen oder dein
        Konto löschen (Abschnitt 10).
      </p>
      <p>
        Außerdem hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, zum Beispiel bei: {C.authority}.
      </p>

      <h2>{SHOP_LAUNCHED ? 18 : 17}. Aktualität</h2>
      <p>Stand: {C.updated}. Wir passen diese Erklärung an, wenn sich unsere Website oder die Rechtslage ändert.</p>
    </LegalPage>
  );
}
