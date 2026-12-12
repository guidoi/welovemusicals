import { describe, expect, it } from "vitest";
import type { MusicalTourDate } from "./data";
import { getCityCardProgram } from "./city-card-program";

const TODAY = "2026-12-12";
const run = (startDate: string, endDate?: string, venue = "Metropol Theater"): MusicalTourDate => ({
  city: "Bremen", venue, startDate, endDate, eventimUrl: "https://example.com/tickets",
});

describe("Lokales Kartenprogramm auf allen Stadtseiten", () => {
  it("filtert fremde Städte und abgeschlossene Termine, behält den heutigen Tag", () => {
    const result = getCityCardProgram({ tourDates: [
      run("2026-12-11", "2026-12-11"),
      { ...run("2027-01-01", "2027-01-03"), city: "Berlin" },
      run(TODAY, TODAY),
    ] }, "Bremen", TODAY);
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe("12.12.2026");
  });

  it("zeigt einen zukünftigen Gastspielzeitraum vollständig", () => {
    expect(getCityCardProgram({ tourDates: [run("2027-12-10", "2027-12-12")] }, "Bremen", TODAY)[0].label)
      .toBe("10.12.2027 – 12.12.2027");
  });

  it("zeigt bei laufenden festen Spielzeiten das belegte Ende statt eines historischen Startjahres", () => {
    expect(getCityCardProgram({ tourDates: [run("2001-12-02", "2027-04-04")] }, "Bremen", TODAY)[0].label)
      .toBe("Bis 04.04.2027");
  });

  it("behält offene zukünftige und bereits begonnene Spielzeiten ohne erfundenes Ende", () => {
    expect(getCityCardProgram({ tourDates: [run("2027-04-06")] }, "Bremen", TODAY)[0].label)
      .toBe("Ab 06.04.2027");
    expect(getCityCardProgram({ tourDates: [run("2026-11-05")] }, "Bremen", TODAY)[0].label)
      .toBe("Ab 05.11.2026");
  });

  it("ordnet getrennte Gastspiele und verschiedene Spielstätten chronologisch ohne Sammelfenster", () => {
    const result = getCityCardProgram({ tourDates: [
      run("2028-01-01", "2028-01-02", "Zweites Theater"),
      run("2027-01-01", "2027-01-02"),
    ] }, "Bremen", TODAY);
    expect(result.map((entry) => entry.label)).toEqual(["01.01.2027 – 02.01.2027", "01.01.2028 – 02.01.2028"]);
    expect(result.map((entry) => entry.venue)).toEqual(["Metropol Theater", "Zweites Theater"]);
  });

  it("entfernt nur exakte doppelte Anzeigen und verändert die Quelldaten nicht", () => {
    const first = run("2027-01-01", "2027-01-02");
    const musical = { tourDates: [first, { ...first }, run("2027-02-01", "2027-02-02")] };
    const original = JSON.stringify(musical);
    expect(getCityCardProgram(musical, "Bremen", TODAY)).toHaveLength(2);
    expect(JSON.stringify(musical)).toBe(original);
  });

  it("respektiert redaktionelle Spielzeitlabels, ohne Premiere als Enddatum einzusetzen", () => {
    const result = getCityCardProgram({ tourDates: [{
      ...run("2027-04-06"), displayLabel: "Ab April 2027", premiereDate: "2027-04-17",
    }] }, "Bremen", TODAY);
    expect(result[0].label).toBe("Ab April 2027");
    expect(result[0].endDate).toBeUndefined();
  });

  it("zeigt nur die bestätigte lokale Spielzeitankündigung mit ihrem bestehenden Text", () => {
    const announcement = {
      city: "Stuttgart", venue: "Stage Palladium Theater", startDate: "2027-10-01",
      displayLabel: "Ab Oktober 2027", note: "Neue Spielzeit", campaignGroupId: "26229530",
    };
    expect(getCityCardProgram({ seasonAnnouncements: [announcement] }, "Bremen", TODAY)).toEqual([]);
    expect(getCityCardProgram({ seasonAnnouncements: [announcement] }, "Stuttgart", TODAY)[0]).toEqual({
      venue: "Stage Palladium Theater", startDate: "2027-10-01", label: "Ab Oktober 2027",
    });
  });

  it("erfindet keine Termine bei fehlenden Quelldaten", () => {
    expect(getCityCardProgram({}, "Zürich", TODAY)).toEqual([]);
  });
});
