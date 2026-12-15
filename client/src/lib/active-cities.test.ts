import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cities, getActiveCities, getActiveMusicalsByCity, getFooterDachCities, musicals, type Musical } from "./data";

const show = musicals.find((musical) => musical.id === "dracula")!;
function catalogFor(city: string, endDate?: string): Musical[] {
  return [{ ...show, city, cities: [city], tourDates: [{ city, venue: "Testtheater", startDate: "2026-12-01", ...(endDate ? { endDate } : {}), eventimUrl: show.eventimUrl }] }];
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-12T12:00:00Z"));
});
afterEach(() => vi.useRealTimers());

describe("Städte nur mit aktivem Musicalprogramm", () => {
  it("blendet Oberhausen und Solingen aus, ohne ihre gespeicherten Daten zu löschen", () => {
    expect(cities.filter((city) => getActiveMusicalsByCity(city.name).length === 0).map((city) => city.slug)).toEqual(["oberhausen", "solingen"]);
    expect(getActiveCities().map((city) => city.slug)).not.toContain("oberhausen");
    expect(getActiveCities().map((city) => city.slug)).not.toContain("solingen");
    expect(cities.some((city) => city.slug === "oberhausen")).toBe(true);
    expect(cities.some((city) => city.slug === "solingen")).toBe(true);
  });

  it.each(["2026-12-12", "2027-12-12", undefined])("erhält laufende, künftige und offene Spielzeiten (Ende %s)", (end) => {
    expect(getActiveCities(catalogFor("Oberhausen", end)).map((city) => city.slug)).toEqual(["oberhausen"]);
  });

  it("behält ein erst 2027 beginnendes Gastspiel auch neben einem alten Termin", () => {
    const catalog = catalogFor("Bremen", "2026-12-11");
    catalog[0].tourDates!.push({ city: "Bremen", venue: "Metropol Theater", startDate: "2027-12-10", endDate: "2027-12-12", eventimUrl: show.eventimUrl });
    expect(getActiveCities(catalog).map((city) => city.slug)).toEqual(["bremen"]);
  });

  it("blendet nur vergangene oder deaktivierte Shows aus, trotz gespeicherter Stadtzuordnung", () => {
    expect(getActiveCities(catalogFor("Oberhausen", "2026-12-11"))).toEqual([]);
    const disabled = catalogFor("Oberhausen", "2027-12-12").map((musical) => ({ ...musical, id: "tarzan", slug: "disneys-musical-tarzan" }));
    expect(getActiveCities(disabled)).toEqual([]);
    expect(getActiveCities([])).toEqual([]);
  });

  it("nimmt neue zukünftige Termine wieder auf und entfernt nach Ablauf automatisch", () => {
    const catalog = catalogFor("Solingen", "2027-12-12");
    expect(getActiveCities(catalog).map((city) => city.slug)).toEqual(["solingen"]);
    vi.setSystemTime(new Date("2027-12-13T12:00:00Z"));
    expect(getActiveCities(catalog)).toEqual([]);
  });

  it("erhält Shows ohne feste Tourdaten, Katalogreihenfolge und unveränderte Quelldaten", () => {
    const catalog = [{ ...show, city: "Hamburg", cities: ["Hamburg"], tourDates: undefined }];
    const before = JSON.stringify({ cities, catalog });
    expect(getActiveCities(catalog).map((city) => city.slug)).toEqual(["hamburg"]);
    expect(JSON.stringify({ cities, catalog })).toBe(before);
    expect(getActiveCities()).toEqual(cities.filter((city) => getActiveMusicalsByCity(city.name).length > 0));
  });

  it("filtert Footerlinks nach derselben Programmquelle", () => {
    expect(getFooterDachCities([])).toEqual([]);
    expect(getFooterDachCities(catalogFor("Berlin", "2027-12-12")).map((city) => city.slug)).toEqual(["berlin"]);
  });

  it("bewahrt sämtliche Daten-/Startseitenbytes außerhalb der exakt autorisierten Stadtfilteränderungen", () => {
    const data = readFileSync("client/src/lib/data.ts", "utf8")
      .replace('/** Nur Städte mit laufendem, künftigem oder offen angekündigtem aktivem Programm. */\nexport function getActiveCities(catalog: Musical[] = musicals): City[] {\n  return cities.filter((city) => getActiveMusicalCountByCity(city.name, catalog) > 0);\n}\n\n', "")
      .replace("export function getFooterDachCities(catalog: Musical[] = musicals): City[] {", "export function getFooterDachCities(): City[] {")
      .replace("new Map(getActiveCities(catalog).map((city) => [city.slug, city]))", "new Map(cities.map((city) => [city.slug, city]))");
    const home = readFileSync("client/src/pages/Home.tsx", "utf8")
      .replace('<span className="min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1">', '<span className="min-w-0">')
      .replace('<span data-testid="result-count" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold">', '<span data-testid="result-count" className="font-extrabold text-gold">')
      .replace('<ArrowDown className="mt-2 h-4 w-4 shrink-0 text-gold', '<ArrowDown className="mt-1 h-4 w-4 shrink-0 text-gold')
      .replaceAll("? 80 : 80", "? 80 : 64")
      .replace("? 104 : 104", "? 104 : 88")
      .replace("fixed inset-x-0 top-20 z-40", "fixed inset-x-0 top-16 z-40")
      .replace("  getActiveCities,", "  cities,")
      .replace("getActiveCities(managedMusicals).sort", "[...cities].sort");
    const hash = (value: string) => createHash("sha256").update(value).digest("hex");
    // git show 4ff83ef: beide Dateien vor diesem Auftrag, offline und ohne Git-Abhängigkeit geschützt.
    expect(hash(data)).toBe("1972c84bd4ea3fe6a15c52c2814b9334ccaf03f58545d1dcb62e8583688111f1");
    expect(hash(home)).toBe("c52bd55e20cfbd86c776b4a19b2af338821c58e088c198a8b280ab0ceca30387");
  });

  it("verbindet Startteaser, Weitere-Städte, Direktseite und Prerender mit der zentralen Auswahl", () => {
    const home = readFileSync("client/src/pages/Home.tsx", "utf8");
    const detail = readFileSync("client/src/pages/CityDetail.tsx", "utf8");
    const prerender = readFileSync("scripts/prerender-seo-routes.ts", "utf8");
    expect(home).toContain("getActiveCities(managedMusicals).sort");
    expect(detail).toContain("const activeCities = getActiveCities(managedMusicals)");
    expect(detail).toContain("activeCities.find((candidate) => candidate.slug === params.slug)");
    expect(detail).toContain("const otherCities = activeCities.sort");
    expect(prerender).toContain("...getActiveCities().map(createCityPage)");
    expect(prerender).not.toContain("...cities.map(createCityPage)");
  });
});
