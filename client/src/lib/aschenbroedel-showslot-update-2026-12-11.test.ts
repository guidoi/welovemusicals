import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getActiveMusicalsByCity, getMusicalBySlug } from "./data";
import update from "./__fixtures__/aschenbroedel-showslot-update-2026-12-11.json";

const key = (d: { city: string; startDate: string; endDate?: string }) => `${d.city}|${d.startDate}|${d.endDate ?? d.startDate}`;
const sorted = <T extends { city: string; startDate: string; endDate?: string }>(ds: T[]) => [...ds].sort((a, b) => key(a).localeCompare(key(b)));
const musical = getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")!;
const dates = musical.tourDates!;
const expected = [
  ...update.baselineStops.filter(d => d.endDate >= update.retrieved)
    .map(d => update.changes.find(c => key(c.before) === key(d))?.after ?? d),
  ...update.newStops,
];

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date("2026-12-11T12:00:00+01:00")); });
afterEach(() => vi.useRealTimers());

describe("Aschenbrödel – vollständige Showslot-Ergebnisseiten vom 11.12.2026", () => {
  it("sichert sieben wirklich unterschiedliche API-Seiten je Sprache statt wiederholter HTML-Ergebnisse", () => {
    expect(update.sourceRows).toHaveLength(73);
    expect(new Set(update.sourceRows.map(r => r.id)).size).toBe(73);
    expect(new Set(update.sourceRows.map(r => r.portalCity)).size).toBe(73);
    for (const language of ["de", "en"]) {
      const pages = update.pages.filter(p => p.language === language);
      expect(pages.map(p => p.page)).toEqual([1, 2, 3, 4, 5, 6, 7]);
      expect(pages.map(p => p.count)).toEqual([12, 12, 12, 12, 12, 12, 1]);
      expect(new Set(pages.map(p => p.rowSha256)).size).toBe(7);
      expect(new Set(pages.flatMap(p => p.ids)).size).toBe(73);
      for (const p of pages) {
        expect(p.status).toBe(200);
        expect(p.metadata.page).toBe(p.page);
        expect(p.metadata.totalPages).toBe(7);
        expect(p.metadata.total).toBe(73);
        expect(new URL(p.url).pathname).toBe("/api/musical-events/");
        expect(new URL(p.url).searchParams.get("seite")).toBe(String(p.page));
      }
    }
    for (const row of update.sourceRows) {
      const page = update.pages.find(p => p.language === "de" && p.page === row.sourcePage)!;
      expect(page.ids).toContain(row.id);
      expect(row.apiSourceUrl).toBe(page.url);
    }
  });

  it("deckt alle 73 offiziellen Städte und die Randtage ab, ohne den ausdrücklich entfernten Würzburg-Termin zu reaktivieren", () => {
    for (const row of update.sourceRows) {
      const cityDates = dates.filter(d => d.city === row.portalCity);
      expect(cityDates.length, row.city).toBeGreaterThan(0);
      const last = row.dateLabel.match(/(\d{2})\.(\d{2})\.(\d{4})$/)!;
      const lastDay = `${last[3]}-${last[2]}-${last[1]}`;
      expect(cityDates.some(d => d.startDate <= lastDay && d.endDate! >= lastDay), `${row.city}: letzter Tag`).toBe(true);
      const firstDay = row.isoDateTime.slice(0, 10);
      if (firstDay >= update.retrieved && !(row.portalCity === "Würzburg" && firstDay === "2026-12-11")) {
        expect(cityDates.some(d => d.startDate <= firstDay && d.endDate! >= firstDay), `${row.city}: erster Tag`).toBe(true);
      }
    }
    expect(dates.some(d => d.city === "Würzburg" && d.startDate === "2026-12-11")).toBe(false);
  });

  it("integriert Ilsenburg, Neunkirchen/Saar und den separaten Landauer Oktoberblock mit eigenen sauberen Affiliatepfaden", () => {
    expect(update.newStops.map(d => [d.city, d.startDate, d.endDate])).toEqual([
      ["Ilsenburg", "2028-01-01", "2028-01-02"],
      ["Neunkirchen/Saar", "2027-10-08", "2027-10-09"],
      ["Landau", "2027-10-06", "2027-10-07"],
    ]);
    for (const added of update.newStops) {
      expect(dates.filter(d => key(d) === key(added))).toEqual([added]);
      expect(getActiveMusicalsByCity(added.city).map(m => m.id)).toContain(musical.id);
      const url = new URL(added.eventimUrl);
      expect(url.hostname).toBe("www.awin1.com");
      expect(url.searchParams.get("awinmid")).toBe("11388");
      expect(url.searchParams.get("awinaffid")).toBe("2865727");
      expect([...url.searchParams.keys()].sort()).toEqual(["awinaffid", "awinmid", "clickref", "ued"]);
      const inner = new URL(url.searchParams.get("ued")!);
      expect(inner.hostname).toBe("www.eventim.de");
      expect([...inner.searchParams.keys()]).toEqual(["cityname"]);
    }
    expect(dates.filter(d => d.city === "Landau").map(d => [d.startDate, d.endDate])).toEqual([
      ["2026-12-12", "2026-12-13"], ["2027-10-06", "2027-10-07"],
    ]);
  });

  it("erweitert nur Dresdens Februarstart und korrigiert nur die Weimarhalle, jeweils mit identischer bestehender URL", () => {
    expect(update.changes).toHaveLength(2);
    for (const c of update.changes) {
      expect(dates).toContainEqual(c.after);
      expect(c.after.eventimUrl).toBe(c.before.eventimUrl);
    }
    expect(dates.filter(d => d.city === "Dresden").map(d => [d.startDate, d.endDate])).toEqual([
      ["2026-12-16", "2026-12-20"], ["2027-02-11", "2027-02-14"],
    ]);
    expect(dates.find(d => d.city === "Weimar")?.venue).toBe("CC Weimarhalle");
  });

  it("entfernt exakt fünf abgespielte Zeilen und behält jeden künftigen Bestandsblock samt URL als separates Gastspiel", () => {
    expect(update.removedExpiredStops.map(d => d.city)).toEqual(["Crailsheim", "Fulda", "Gera", "Halle (Saale)", "Zwickau"]);
    expect(sorted(dates)).toEqual(sorted(expected));
    expect(dates).toHaveLength(86);
    expect(new Set(dates.map(key)).size).toBe(86);
    expect(musical.cities).toHaveLength(75);
    expect(new Set(dates.map(d => d.city)).size).toBe(75);
    expect([...musical.cities!].sort()).toEqual([...new Set(dates.map(d => d.city))].sort());
    for (const before of update.baselineStops.filter(d => d.endDate >= update.retrieved)) {
      const after = update.changes.find(c => key(c.before) === key(before))?.after ?? before;
      expect(dates.filter(d => key(d) === key(after))).toEqual([after]);
    }
    for (const d of update.removedExpiredStops) expect(dates.some(a => key(a) === key(d))).toBe(false);
    for (const city of ["Crailsheim", "Gera"]) expect(getActiveMusicalsByCity(city).map(m => m.id)).not.toContain(musical.id);
    expect(dates.find(d => d.city === "München")?.endDate).toBe("2026-12-13");
    expect(dates.find(d => d.city === "Weiden i. d. Oberpfalz")?.startDate).toBe("2026-12-30");
  });

  it("schützt alle Datenbytes außerhalb der autorisierten Städte- und Tourfelder einschließlich Google-Suchtext und Preise", () => {
    // Nutzer 11.12.2026 21:29: exakt Phantom-heroImage/-Alt wie Startseite ergänzen.
    const source = readFileSync(new URL("./data.ts", import.meta.url), "utf8")
      .replace("\n    heroImage: \"https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tbtGIwcJwWJQDtge.webp\",\n    heroImageAlt: \"Das Phantom der Oper – Christine und das maskierte Phantom im Versteck (Foto 08) © Julian Huke Photography\",", "");
    const start = source.indexOf('\n  {\n    id: "dreihaselnuesse",');
    const end = source.indexOf('\n  {\n    id:', start + 1);
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    const normalized = source.slice(start, end)
      .replace(/    cities: \[[^\n]*\],/, '    cities: [/* autorisierter Tourabgleich 11.12.2026 */],')
      .replace(/    tourDates: \[[\s\S]*?\n    \],/, '    tourDates: [/* autorisierter Tourabgleich 11.12.2026 */],');
    // Nutzer 12.12.2026 23:57: nur getActiveCities und Footerfilter ergänzt; Daten unverändert (active-cities.test.ts).
    expect(createHash("sha256").update(source.slice(0, start) + normalized + source.slice(end)).digest("hex"))
      .toBe("d9f4ce0006da534a05110f310940ab5b041ca7c1c40537abfedbdb3972db7c28");
    expect(musical.seoDescription).toBe("Drei Haselnüsse für Aschenbrödel – Das Musical von 2026 bis 2028: aktuell 75 Städte in Deutschland und Österreich. Tickets ab 40,49 € sichern.");
  });
});
