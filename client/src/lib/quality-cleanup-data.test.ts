import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ACTIVE_MUSICAL_IDS,
  cities,
  getActiveMusicals,
  getActiveMusicalsByCity,
  getMusicalBySlug,
  musicals,
  ZIZ_STAGE_TEXT_LINK_URL,
} from "./data";

// Stichtag der ausdrücklichen Freigabe zum Entfernen abgespielter Tourzeilen.
const AS_OF = "2026-12-04";
const show = (slug: string) => getMusicalBySlug(slug)!;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(`${AS_OF}T12:00:00+01:00`));
});
afterEach(() => vi.useRealTimers());

describe("Qualitätsbereinigung – freigegebene Datenkorrekturen 04.12.2026", () => {
  it("führt bei allen 21 aktiven Shows nur nicht beendete Terminzeilen und wirbt nur für zugehörige Städte", () => {
    const active = getActiveMusicals();
    expect(active).toHaveLength(21);
    for (const musical of active) {
      const dates = musical.tourDates ?? [];
      expect(dates.length, musical.id).toBeGreaterThan(0);
      expect(dates.every(({ endDate }) => !endDate || endDate >= AS_OF), musical.id).toBe(true);
      const currentCities = new Set(dates.map(({ city }) => city));
      if (musical.cities) expect(new Set(musical.cities), musical.id).toEqual(currentCities);
      for (const city of musical.headerCities ?? []) expect(currentCities.has(city), `${musical.id}: ${city}`).toBe(true);
      for (const city of Object.keys(musical.venuePerCity ?? {})) expect(currentCities.has(city), `${musical.id}: ${city}`).toBe(true);
      if (musical.city) expect(currentCities.has(musical.city), musical.id).toBe(true);
    }
  });

  it.each([
    ["dracula", 21, 18],
    ["moulin-rouge", 1, 1],
    ["fack-ju-goehte", 7, 7],
    ["drei-haselnuesse-fuer-aschenbroedel", 88, 75],
    ["gloeckner-von-notre-dame", 7, 7],
  ] as const)("bewahrt die erwarteten aktuellen Katalogblöcke von %s", (slug, rows, cityCount) => {
    const musical = show(slug);
    expect(musical.tourDates).toHaveLength(rows);
    expect(new Set(musical.tourDates!.map(({ city }) => city)).size).toBe(cityCount);
  });

  it("behält heutige Enden, laufende Spannen und offene Laufzeiten unverändert", () => {
    expect(show("drei-haselnuesse-fuer-aschenbroedel").tourDates).toContainEqual(expect.objectContaining({
      city: "Halle (Saale)", startDate: "2026-12-03", endDate: AS_OF,
    }));
    expect(show("fack-ju-goehte").tourDates).toContainEqual(expect.objectContaining({
      city: "Frankfurt", startDate: "2026-12-03", endDate: "2026-12-05",
    }));
    expect(show("phantom-der-oper").tourDates?.[0]).toMatchObject({ city: "Köln", startDate: "2026-11-05" });
    expect(show("phantom-der-oper").tourDates?.[0].endDate).toBeUndefined();
    expect(show("tina-das-tina-turner-musical").tourDates?.[0]).toMatchObject({ city: "Hamburg", startDate: "2027-04-06" });
    expect(show("tina-das-tina-turner-musical").tourDates?.[0].endDate).toBeUndefined();
  });

  it("löscht weder künftige Wiederholungsbesuche noch globale Stadtlandingpages mit anderen Shows", () => {
    const aschenbroedel = show("drei-haselnuesse-fuer-aschenbroedel");
    for (const city of ["Duisburg", "Frankfurt am Main", "Fulda", "Koblenz", "Wetzlar"]) {
      expect(aschenbroedel.cities).toContain(city);
      expect(aschenbroedel.tourDates?.some((date) => date.city === city && date.startDate > AS_OF), city).toBe(true);
    }
    const dresden = show("fack-ju-goehte").tourDates?.find(({ city }) => city === "Dresden");
    expect(dresden).toMatchObject({ startDate: "2026-12-21", endDate: "2026-12-22" });
    expect(cities.some(({ name }) => name === "Köln")).toBe(true);
    expect(getActiveMusicalsByCity("Köln").map(({ id }) => id)).toContain("phantom-der-oper");
    expect(cities.some(({ name }) => name === "München")).toBe(true);
    expect(getActiveMusicalsByCity("München").map(({ id }) => id)).toContain("dreihaselnuesse");
  });

  it("lässt Tarzan deaktiviert und seinen historischen Datensatz unangetastet", () => {
    expect(ACTIVE_MUSICAL_IDS).not.toContain("tarzan");
    expect(getActiveMusicals().map(({ id }) => id)).not.toContain("tarzan");
    expect(musicals.find(({ id }) => id === "tarzan")?.tourDates?.[0]).toMatchObject({
      city: "Hamburg", startDate: "2025-10-01", endDate: "2026-10-31",
    });
  });

  it("formuliert Moulin in Hamburg als laufende Produktion statt Köln oder künftiger Ankündigung", () => {
    const moulin = show("moulin-rouge");
    expect(moulin.seoTitle).toContain("Hamburg");
    expect(`${moulin.seoTitle} ${moulin.seoDescription}`).not.toContain("Köln");
    expect(moulin.description).toContain("seit Herbst 2026");
    expect(moulin.detailDescription).toContain("Seit Herbst 2026");
    expect(moulin.detailDescription).toContain("wurde das Theater am Großmarkt von Grund auf neu gestaltet");
    expect(moulin.detailDescription).not.toMatch(/kommt nach Deutschland|Ab Herbst 2026|wird das Theater/);
  });

  it("bewirbt Glöckner ohne das abgespielte München und korrigiert nur das Brand-Adjektiv", () => {
    const gloeckner = show("gloeckner-von-notre-dame");
    expect(gloeckner.cities).not.toContain("München");
    expect(gloeckner.headerCities).not.toContain("München");
    expect(`${gloeckner.seoDescription} ${JSON.stringify(gloeckner.faqItems)}`).not.toContain("München");
    expect(gloeckner.detailDescription).toMatch(/^Ein verheerender Brand im April 2019 erschütterte die Welt:/);
    expect(gloeckner.tourDates?.find(({ city }) => city === "Zürich")?.eventimUrl)
      .toBe("https://www.ticketcorner.ch/artist/disney-der-gloeckner-von-notre-dame-das-musical/?affiliate=FBM");
  });

  it("nennt für Lord, Eiskönigin und Julia gesicherte Spielzeiten statt veralteter relativer Ansprache", () => {
    const lord = show("der-kleine-lord");
    expect(lord.detailDescription).toMatch(/^Seit dem 13\. November 2026 ist DER KLEINE LORD/);
    expect(lord.detailDescription).toContain("Die Berliner Spielzeit läuft bis zum 30. Dezember 2026.");
    const frozen = show("die-eiskoenigin");
    expect(frozen.faqItems?.find(({ question }) => question === "Wie lange läuft die Show noch?")?.answer)
      .toBe("Die Spielzeit wurde bis zum 31. Januar 2027 verlängert.");
    const julia = show("und-julia");
    expect(julia.detailDescription).toContain("seit dem 30. September 2026");
    expect(julia.detailDescription).toContain("bis zum 2. Mai 2027");
    expect(julia.uspItems?.at(-1)?.text).toContain("Seit dem 30. September 2026");
    expect(julia.seoDescription).toContain("Seit 30.09.2026 – bis 02.05.2027");
    expect(`${julia.detailDescription} ${JSON.stringify(julia.uspItems)} ${julia.seoDescription}`).not.toMatch(/ab Herbst 2026|Ab Herbst 2026/);
    expect(julia.tourDates?.[0]).toMatchObject({ startDate: "2026-09-30", endDate: "2027-05-02" });
  });

  it("behält die separate ZIZ-Stuttgart-Ankündigung ohne Ende, Link oder Änderung der Kampagne", () => {
    const ziz = show("zurueck-in-die-zukunft-das-musical");
    expect(ziz.tourDates).toEqual([{
      city: "Hamburg", venue: "Stage Operettenhaus", startDate: "2026-03-01", endDate: "2027-12-31", eventimUrl: ZIZ_STAGE_TEXT_LINK_URL,
    }]);
    expect(ziz.seasonAnnouncements).toEqual([{
      city: "Stuttgart", venue: "Stage Palladium Theater", startDate: "2027-10-05", premiereDate: "2027-10-12",
      displayLabel: "Ab Oktober 2027", note: "Previews ab 05.10.2027, Premiere am 12.10.2027. Der Vorverkauf läuft bereits.",
      campaignGroupId: "26229530",
    }]);
    expect(ziz.faqItems?.find(({ question }) => question === "Ab wann ist das Musical in Hamburg zu sehen?")?.answer)
      .toBe("Die Hamburger Produktion ist seit Frühjahr 2026 im Stage Operettenhaus zu sehen. Tickets sind für die verfügbaren Vorstellungen erhältlich.");
    expect(JSON.stringify([ziz.faqItems, ziz.seasonAnnouncements])).not.toContain("Black-Sale");
  });
});
