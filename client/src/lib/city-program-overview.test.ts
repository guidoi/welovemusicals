import { describe, expect, it } from "vitest";
import type { MusicalTourDate } from "./data";
import { getCityProgramOverview } from "./city-program-overview";

const today = "2026-12-12";
function date(venue: string, startDate = "2027-01-01", city = "Bremen"): MusicalTourDate {
  return { city, venue, startDate, endDate: startDate, eventimUrl: "https://example.com/tickets" };
}

describe("Zusätzliche Stadt-Terminübersicht", () => {
  it("zeigt keinen zusätzlichen Kasten ohne Programm oder bei nur einem Termin", () => {
    expect(getCityProgramOverview("Bremen", [], today)).toEqual([]);
    expect(getCityProgramOverview("Bremen", [{ title: "A", tourDates: [date("Metropol Theater")] }], today)).toEqual([]);
  });

  it("zeigt bei mehreren Shows oder Gastspielen an nur einer Spielstätte keinen Zusatzkasten", () => {
    const shows = [
      { title: "A", tourDates: [date("Metropol Theater"), date("Metropol Theater", "2028-01-01")] },
      { title: "B", tourDates: [date("Metropol Theater", "2027-02-01")] },
    ];
    expect(getCityProgramOverview("Bremen", shows, today)).toEqual([]);
  });

  it("zählt eine Spielstätte unabhängig von Großschreibung oder äußerem Leerraum nur einmal", () => {
    expect(getCityProgramOverview("Bremen", [{ title: "A", tourDates: [
      date("Metropol Theater"), date(" metropol theater ", "2027-02-01"),
    ] }], today)).toEqual([]);
  });

  it("zeigt mehrere Spielstätten und Termine chronologisch mit denselben lokalen Labels", () => {
    const shows = [{ title: "A", tourDates: [
      date("Zweites Theater", "2027-02-01"), date("Erstes Theater"),
    ] }];
    const original = JSON.stringify(shows);
    expect(getCityProgramOverview("Bremen", shows, today).map((entry) => [entry.venue, entry.label]))
      .toEqual([["Erstes Theater", "01.01.2027"], ["Zweites Theater", "01.02.2027"]]);
    expect(JSON.stringify(shows)).toBe(original);
  });

  it("entscheidet vor der bisherigen Sechser-Begrenzung anhand des ganzen lokalen Programms", () => {
    const dates = Array.from({ length: 7 }, (_, index) => date(index === 6 ? "Zweites Theater" : "Erstes Theater", `2027-01-0${index + 1}`));
    expect(getCityProgramOverview("Bremen", [{ title: "A", tourDates: dates }], today)).toHaveLength(6);
  });

  it("zählt weder beendete Gastspiele noch Termine anderer Städte als zweite Spielstätte", () => {
    expect(getCityProgramOverview("Bremen", [{ title: "A", tourDates: [
      date("Metropol Theater"), date("Vergangenes Theater", "2026-12-11"), date("Berliner Theater", "2027-02-01", "Berlin"),
    ] }], today)).toEqual([]);
  });

  it("berücksichtigt offene Spielzeiten und bestätigte Ankündigungen ohne falsche Enddaten", () => {
    const result = getCityProgramOverview("Bremen", [{
      title: "A",
      tourDates: [{ ...date("Erstes Theater"), endDate: undefined, displayLabel: "Ab Januar 2027" }],
      seasonAnnouncements: [{ city: "Bremen", venue: "Zweites Theater", startDate: "2027-10-01", displayLabel: "Ab Oktober 2027", note: "Neue Spielzeit", campaignGroupId: "test" }],
    }], today);
    expect(result.map((entry) => entry.label)).toEqual(["Ab Januar 2027", "Ab Oktober 2027"]);
    expect(result.every((entry) => entry.endDate === undefined)).toBe(true);
  });

  it("behält die bestehende exakte Duplikatbereinigung pro Show bei", () => {
    const first = date("Erstes Theater");
    const result = getCityProgramOverview("Bremen", [{ title: "A", tourDates: [first, { ...first }, date("Zweites Theater", "2027-02-01")] }], today);
    expect(result).toHaveLength(2);
  });
});
