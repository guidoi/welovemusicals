import { afterEach, describe, expect, it, vi } from "vitest";
import { getActiveMusicalsByCity, getMusicalBySlug } from "./data";

const AS_OF = "2026-12-04";

describe("Fack Ju Göhte Affiliate-Links – Terminpflege 04.12.2026", () => {
  afterEach(() => vi.useRealTimers());

  it("verwendet den gelieferten AWIN-Textlink für allgemeine CTAs", () => {
    const musical = getMusicalBySlug("fack-ju-goehte");
    expect(musical).toBeDefined();

    const expectedBase = "https://www.awin1.com/awclick.php?gid=492097&mid=11388&awinaffid=2865727&linkid=4568988&clickref=";
    expect(musical?.keyvisualLink).toBe(`${expectedBase}fjg-keyvisual`);
    expect(musical?.ticketCtaUrl).toBe(`${expectedBase}fjg-cta`);
    expect(musical?.eventimUrl).toBe(`${expectedBase}fjg-ticket`);
    expect(musical?.awinHeroUrl).toBe(`${expectedBase}fjg-hero`);
    expect(musical?.awinStickyUrl).toBe(`${expectedBase}fjg-sticky`);
    expect(musical?.awinBoxUrl).toBe(`${expectedBase}fjg-box`);
  });

  it("behält alle sieben Stadtblöcke exakt und migriert nur Graz und Wien in das eigene Oeticket-Awin-Programm", () => {
    const musical = getMusicalBySlug("fack-ju-goehte")!;
    const eventim = "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=";
    const artist = "&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3D";
    const oeticket = (city: string, clickref: string) =>
      `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent(`https://www.oeticket.com/artist/fack-ju-goehte-se-mjusicael/?cityname=${city}`)}&clickref=${clickref}`;
    expect(musical.tourDates).toEqual([
      { city: "Dresden", venue: "Messe", startDate: "2026-12-21", endDate: "2026-12-22", eventimUrl: `${eventim}fjg-dresden-dates${artist}Dresden` },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2026-12-03", endDate: "2026-12-05", eventimUrl: `${eventim}fjg-frankfurt-dates${artist}Frankfurt` },
      { city: "Graz", venue: "Helmut List Halle", startDate: "2026-12-25", endDate: "2026-12-27", eventimUrl: oeticket("Graz", "fjg-graz-dates") },
      { city: "Hildesheim", venue: "Halle 39", startDate: "2026-12-12", endDate: "2026-12-12", eventimUrl: `${eventim}fjg-hildesheim-dates${artist}Hildesheim` },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2026-12-07", endDate: "2026-12-08", eventimUrl: `${eventim}fjg-nuernberg-dates${artist}N%C3%BCrnberg` },
      { city: "Stuttgart", venue: "Liederhalle – Hegel-Saal", startDate: "2026-12-17", endDate: "2026-12-19", eventimUrl: `${eventim}fjg-stuttgart-dates${artist}Stuttgart` },
      { city: "Wien", venue: "Museumsquartier (Halle E)", startDate: "2026-12-29", endDate: "2027-01-03", eventimUrl: oeticket("Wien", "fjg-wien-dates") },
    ]);
    expect(musical.cities).toEqual(musical.tourDates!.map(({ city }) => city));
  });

  it("führt das laufende Frankfurt-Gastspiel und das künftige Dresden-Gastspiel auf den Stadtseiten", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(`${AS_OF}T12:00:00+01:00`));
    for (const city of ["Frankfurt", "Dresden"]) {
      expect(getActiveMusicalsByCity(city).map((musical) => musical.id)).toContain("fackjugoehte");
    }
  });

  it("entfernt gemäß neuer Freigabe nur die acht abgespielten Städte aus Terminen und aktueller Ortswerbung", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(`${AS_OF}T12:00:00+01:00`));
    const musical = getMusicalBySlug("fack-ju-goehte")!;
    for (const city of ["München", "Berlin", "Bochum", "Bremen", "Duisburg", "Köln", "Linz", "Solingen"]) {
      expect(musical.tourDates?.some((date) => date.city === city), city).toBe(false);
      expect(musical.cities, city).not.toContain(city);
      expect(getActiveMusicalsByCity(city).map((item) => item.id), city).not.toContain(musical.id);
    }
    expect(musical.uspItems).toContainEqual({
      icon: "MapPin", title: "Tournee 2026/2027",
      text: "Aktuelle Spielorte und Termine in Deutschland und Österreich entdecken",
    });
  });

  it("führt den Tabellenpreis als redaktionellen Fallback ohne abgelaufene Sale-Aktion", () => {
    const musical = getMusicalBySlug("fack-ju-goehte");
    expect(musical?.priceFrom).toBe("40,49");
    expect(musical?.sale).toBeUndefined();
  });
});
