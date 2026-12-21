import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { dprClass, screenBand, screenEvent } from "../lib/screen-band";

const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p), "utf8");
const HOST = "www.zauberlabs.de";

describe("screen event (T-415)", () => {
  test("band from the CSS width, at every edge", () => {
    for (const [w, b] of [[320, "xs"], [374, "xs"], [375, "phone"], [429, "phone"], [430, "phone-l"], [767, "phone-l"], [768, "tablet"], [1023, "tablet"], [1024, "laptop"], [1439, "laptop"], [1440, "desktop"], [2560, "desktop"]] as const) {
      assert.equal(screenBand(w), b, String(w));
    }
  });
  test("dpr rounded: ≤ 1.4 '1', ≤ 2.4 '2', else '3+'", () => {
    for (const [d, c] of [[1, "1"], [1.25, "1"], [1.4, "1"], [1.5, "2"], [2, "2"], [2.4, "2"], [2.625, "3+"], [3, "3+"], [0, "1"], [NaN, "1"]] as const) assert.equal(dprClass(d), c, String(d));
  });
  test("only band and dpr; not again when the visitor came from one of our own pages; nothing stored", () => {
    assert.deepEqual(screenEvent(390, 3, "https://www.google.com/", HOST), { band: "phone", dpr: "3+" });
    assert.deepEqual(screenEvent(1440, 1, "", HOST), { band: "desktop", dpr: "1" });
    assert.equal(screenEvent(390, 3, "https://www.zauberlabs.de/de/blog", HOST), null);
    const tracker = read("components", "ScreenTracker.tsx");
    assert.ok(!/sessionStorage|localStorage|document\.cookie\s*=|indexedDB/.test(tracker + read("lib", "screen-band.ts")));
    assert.match(tracker, /if \(hasInternalMarker\(document\.cookie\)\) return;/, "the PO's own devices send nothing");
    assert.match(tracker, /whenAnalyticsReady\(\(\) => track\(SCREEN_EVENT, props\)\)/);
    assert.match(read("app", "[lang]", "layout.tsx"), /<ScreenTracker \/>/);
  });
  test("Datenschutz § 5 names it, next to the other events", () => {
    const ds = read("app", "[lang]", "datenschutz", "page.tsx").replace(/\s+/g, " ");
    assert.ok(ds.includes("Einmal je Besuch übermitteln wir außerdem ein Ereignis, das nur die Breitenklasse deines Bildschirms (z. B. Smartphone, Tablet oder Desktop) und seine Pixeldichte (1, 2 oder 3 und mehr) enthält, ohne genaue Maße, zusammen mit denselben Angaben wie bei einem Seitenaufruf; auch dafür wird in deinem Browser nichts gespeichert."));
  });
});
