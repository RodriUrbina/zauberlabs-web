import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ds = fs.readFileSync(path.join(process.cwd(), "app", "[lang]", "datenschutz", "page.tsx"), "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\s+/g, " ");

describe("Datenschutz § 10: E46BUILD new flow (T-403, PO-approved 2026-12-10)", () => {
  test("the three approved paragraphs, word for word", () => {
    for (const p of [
      "<strong>Dein Projekt in diesem Browser.</strong> „Wo kaufen“ merkt sich dein Projekt in diesem Browser: nur seine zufällige Kennung, im lokalen Speicher deines Browsers, damit es sich öffnet, wenn du zurückkommst. Kein Cookie, kein Name, keine E-Mail-Adresse. Du kannst sie jederzeit löschen, indem du die Websitedaten dieser Seite in deinem Browser löschst.",
      "<strong>Deine E-Mail-Adresse, wenn du sie angibst.</strong> Gibst du in „Wo kaufen“ deine E-Mail-Adresse an, nutzen wir sie nur, um dir zu schreiben, wenn ein Händler ein Teil hat, das du deinem Projekt hinzugefügt hast. Wir schicken zuerst eine E-Mail, um die Adresse zu bestätigen; bis du den Link darin öffnest, schicken wir nichts weiter. Jede E-Mail enthält einen Link, der das mit einem Klick beendet und deine Adresse löscht. Händler bekommen deine E-Mail-Adresse nie. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du mit diesem Link widerrufst. Die E-Mails verschicken wir über Brevo (Abschnitt 12).",
      "<strong>Was Besitzer suchen.</strong> Wir bewahren auf, welche Teile für welches Auto und in welchem Land hinzugefügt wurden (Teil × Auto × Land). Daraus sehen Händler, welche Teile Besitzer suchen. Es enthält keine E-Mail-Adresse, keinen Namen und keine IP-Adresse und bleibt bestehen, wenn deine Adresse gelöscht wird. Rechtsgrundlage ist unser berechtigtes Interesse am Betrieb und an der Verbesserung des Konfigurators und daran, Händler für diese Teile zu finden (Art. 6 Abs. 1 lit. f DSGVO).",
    ]) assert.ok(ds.includes(p), p.slice(0, 60));
  });
  test("the two sentences that became untrue are replaced; the rest stays", () => {
    assert.ok(!ds.includes("Ohne Konto setzt E46BUILD keine Cookies und legt nichts im lokalen Speicher deines Browsers ab"));
    assert.ok(!ds.includes("die zufällige Kennung existiert nur im Speicher deiner geöffneten Seite"));
    assert.ok(ds.includes("die zufällige Kennung deines Projekts liegt im lokalen Speicher deines Browsers (siehe unten)."));
    assert.ok(ds.includes("Für ein Konto siehe den folgenden Absatz. Zur Reichweitenmessung nutzt auch e46.zauberlabs.de Vercel Web Analytics"));
  });
});

describe("Datenschutz § 10: browser-language visit log (T-409)", () => {
  test("the PO's paragraph, word for word, right after „Was Besitzer suchen.“", () => {
    const p = "<strong>Browsersprache.</strong> Für die Nutzungsstatistik speichern wir je Besuch von E46BUILD die Hauptsprache deines Browsers (nur das Kürzel wie „de“, nie die ganze Liste), die angezeigte Seitensprache, wie weit du gekommen bist (Auto gewählt, ein Schritt, ein Teil hinzugefügt, Wo kaufen) und wie lange die Seite sichtbar war – unter einer Zufallsnummer nur für diesen einen Besuch, die nicht in deinem Browser gespeichert wird, ohne deine IP-Adresse, ohne Cookie und ohne dein Auto. Rechtsgrundlage ist unser berechtigtes Interesse, den Konfigurator für Besitzer in jeder Sprache zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).";
    assert.ok(ds.includes(p));
    assert.ok(ds.indexOf("<strong>Was Besitzer suchen.</strong>") < ds.indexOf("<strong>Browsersprache.</strong>"));
  });
});

describe("Datenschutz § 10: E46BUILD's screen event (T-415)", () => {
  test("one sentence in the E46BUILD analytics paragraph, before „Darüber hinaus setzt E46BUILD …“", () => {
    assert.ok(ds.includes("übermitteln wir ein Ereignis nur mit diesem englischen Text. Einmal je Besuch übermitteln wir außerdem wie in Abschnitt 5 ein Ereignis, das nur die Breitenklasse deines Bildschirms (z. B. Smartphone, Tablet oder Desktop) und seine Pixeldichte (1, 2 oder 3 und mehr) enthält, ohne genaue Maße; auch dafür wird in deinem Browser nichts gespeichert. Darüber hinaus setzt E46BUILD keine Tracking- oder Analyse-Tools ein."));
  });
});

