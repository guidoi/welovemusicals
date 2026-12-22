import catalogBaseline from "./__fixtures__/oeticket-catalog-baseline-2026-12-22.json";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ACTIVE_MUSICAL_IDS,
  getActiveMusicalsByCity,
  getMusicalsByCity,
  musicals,
  type MusicalTourDate,
} from "./data";
import fixture from "./__fixtures__/dracula-tour-source-2026-11-22.json";

// Die Fixture stammt aus dem Originalbestand VOR der Ergänzung, nicht aus data.ts.
// Andere Produktionen werden verlustfrei durch kanonische SHA-256-Werte geschützt.
const AS_OF = "2026-12-04";
const original = fixture.baseline.dracula;
const retainedOriginalStops = original.tourDates.filter(({ endDate }) => endDate >= AS_OF);
const dracula = () => musicals.find(({ id }) => id === "dracula")!;
const stopKey = ({ city, startDate, endDate }: {
  city: string; startDate: string; endDate?: string;
}) => `${city}|${startDate}|${endDate ?? ""}`;
const originalKeys = new Set(original.tourDates.map(stopKey));
const removedOriginalApril = original.tourDates.find(({ city, startDate, endDate }) =>
  city === "Innsbruck" && startDate === "2027-04-21" && endDate === "2027-04-23",
)!;
// Freigabe 21.12.2026: Kölns Start korrigieren und den unbestätigten Aprilblock
// in Innsbruck entfernen. Ausschließlich für den historischen Vergleich den
// statischen Originalblock an seiner früheren Position direkt vor Köln einfügen
// und Köln zurückdatieren. Die echte 20er-Liste wird separat exakt geprüft.
const historicalTourDates = (): MusicalTourDate[] => dracula().tourDates!.flatMap((stop) => {
  if (stop.city === "Köln" && stop.startDate === "2027-10-29" && stop.endDate === "2027-10-31") {
    return [removedOriginalApril, { ...stop, startDate: "2027-10-28" }];
  }
  return [stop];
});
const additions = () => historicalTourDates().filter((stop) => !originalKeys.has(stopKey(stop)));
const projectStop = ({ city, venue, startDate, endDate }: {
  city: string; venue: string; startDate: string; endDate?: string;
}) => ({ city, venue, startDate, endDate });
const byStop = (a: Parameters<typeof stopKey>[0], b: Parameters<typeof stopKey>[0]) =>
  stopKey(a).localeCompare(stopKey(b), "de");

// Freigabe 22.12.2026 00:51: genau diese vier AT-Gastspiele erhalten eigenes Tracking.
// Die historische Quellfixture und alle Nicht-Link-Felder bleiben unverändert.
const oeticketClickrefs: Record<string, string> = {
  "Wien|2027-11-23|2027-11-28": "dracula-wien-2027-11-23-dates",
  "Wien|2028-01-27|2028-01-30": "dracula-wien-2028-01-27-dates",
  "Graz|2028-01-21|2028-01-22": "dracula-graz-dates",
  "Innsbruck|2027-12-10|2027-12-11": "dracula-innsbruck-dates",
};
function expectedOeticketUrl(stop: Parameters<typeof stopKey>[0]): string | undefined {
  const clickref = oeticketClickrefs[stopKey(stop)];
  if (!clickref) return undefined;
  const destination = `https://www.oeticket.com/artist/dracula-das-musical/?cityname=${stop.city}`;
  return `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent(destination)}&clickref=${clickref}`;
}
const retainedWithApprovedLinks = retainedOriginalStops.map(stop => ({
  ...stop, eventimUrl: expectedOeticketUrl(stop) ?? stop.eventimUrl,
}));

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
        .map(([key, child]) => [key, canonicalize(child)]),
    );
  }
  return value;
}

function stableHash(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(canonicalize(value)), "utf8").digest("hex");
}

function protectedFields<T extends { cities?: string[]; tourDates?: unknown[] }>(musical: T) {
  const { cities: _cities, tourDates: _tourDates, ...protectedData } = musical;
  return protectedData;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(`${AS_OF}T12:00:00+01:00`));
});
afterEach(() => vi.useRealTimers());

describe("Dracula – vollständiger ShowSlot-Abgleich vom 22.11.2026", () => {
  it("sichert beide tatsächlichen Ergebnisseiten: 12 + 6 = 18 Zeilen und 18 Städte", () => {
    expect(fixture.source.url).toBe("https://showslot.com/de/musicals-shows/dracula/tickets/");
    expect(fixture.source.musicalUuid).toBe("f496c3ca-cfa6-4c0e-a894-6c90b925d88e");
    expect(fixture.source.pages).toEqual([{ page: 1, count: 12 }, { page: 2, count: 6 }]);
    expect(fixture.source.total).toBe(18);
    expect(fixture.source.rows).toHaveLength(18);
    expect(new Set(fixture.source.rows.map(({ city }) => city)).size).toBe(18);
    expect(new Set(fixture.source.rows.map(({ id }) => id)).size).toBe(18);
    for (const page of fixture.source.pages) {
      const rows = fixture.source.rows.filter(({ sourcePage }) => sourcePage === page.page);
      expect(rows).toHaveLength(page.count);
      expect(rows.every(({ sourceUrl }) => sourceUrl === (
        page.page === 1 ? fixture.source.url : `${fixture.source.url}?seite=2`
      ))).toBe(true);
    }
    expect(new Set(fixture.source.rows.map(({ sourcePage }) => sourcePage))).toEqual(new Set([1, 2]));
  });

  it("schützt die neun Originalblöcke mit allen Feldern und Reihenfolge außer Wiens freigegebenem Tracking; entfernt genau vier alte Blöcke", () => {
    expect(original.tourDates).toHaveLength(13);
    expect(retainedOriginalStops).toHaveLength(9);
    const retained = historicalTourDates().filter((stop) => originalKeys.has(stopKey(stop)));
    expect(retained).toEqual(retainedWithApprovedLinks);
    for (const oldStop of retainedWithApprovedLinks) {
      expect(historicalTourDates().filter((stop) => stopKey(stop) === stopKey(oldStop)))
        .toEqual([oldStop]);
    }
    const expired = original.tourDates.filter(({ endDate }) => endDate < AS_OF);
    expect(expired.map(({ city }) => city)).toEqual(["Berlin", "Graz", "München", "Nürnberg"]);
    for (const oldStop of expired) {
      expect(dracula().tourDates!.some((stop) => stopKey(stop) === stopKey(oldStop))).toBe(false);
      // Dieselben Städte bleiben dank ihrer künftigen Gastspiele erhalten.
      expect(dracula().tourDates!.some((stop) => stop.city === oldStop.city && stop.endDate! >= AS_OF)).toBe(true);
      expect(dracula().cities).toContain(oldStop.city);
    }
  });

  it("behält exakt 12 ergänzte Gastspiele und nach gezielter April-Entfernung 20 eindeutige Blöcke in 18 Städten", () => {
    expect(fixture.additions).toHaveLength(12);
    expect(additions()).toHaveLength(12);
    expect(additions().map(projectStop).sort(byStop))
      .toEqual(fixture.additions.map(projectStop).sort(byStop));
    expect(dracula().tourDates).toHaveLength(20);
    expect(new Set(dracula().tourDates!.map(stopKey)).size).toBe(20);
    expect(new Set(dracula().tourDates!.map(({ city }) => city)).size).toBe(18);
    expect(new Set(dracula().tourDates!.map(({ city }) => city)))
      .toEqual(new Set(fixture.source.rows.map(({ city }) => city)));
    expect(additions().filter(({ city }) => original.cities.includes(city))).toHaveLength(7);
    expect(additions().filter(({ city }) => !original.cities.includes(city))).toHaveLength(5);
  });

  it("bewahrt historisch die vollständige bisherige Blockreihenfolge trotz Köln-Korrektur und April-Entfernung", () => {
    expect(historicalTourDates().map(projectStop)).toEqual([
      ...retainedOriginalStops.map(projectStop),
      ...fixture.additions.map(projectStop),
    ]);
  });

  it("erweitert nur cities um die fünf neuen Städte und erhält den bisherigen Stadtbestand", () => {
    expect(dracula().cities).toHaveLength(18);
    expect(new Set(dracula().cities).size).toBe(18);
    expect(dracula().cities!.filter((city) => original.cities.includes(city))).toEqual(original.cities);
    expect(new Set(dracula().cities!.filter((city) => !original.cities.includes(city))))
      .toEqual(new Set(fixture.newCities));
    expect(new Set(dracula().cities)).toEqual(new Set(fixture.source.rows.map(({ city }) => city)));
  });

  it.each(fixture.source.rows)("deckt Quellstadt $city von Seite $sourcePage mit den verifizierten Ausnahmen ab", (row) => {
    const cityStops = dracula().tourDates!.filter(({ city }) => city === row.city);
    const exception = fixture.coverageExceptions.find(({ city }) => city === row.city);
    if (exception) {
      // Die alte Quellfixture bleibt unverändert; Köln ist seit 21.12.2026
      // ausdrücklich auf den aktuell bestätigten Start 29.10. korrigiert.
      if (row.city === "Köln") {
        expect(cityStops.map(({ startDate, endDate }) => ({ startDate, endDate })))
          .toEqual([{ startDate: "2027-10-29", endDate: "2027-10-31" }]);
        return;
      }
      expect(cityStops.map(({ startDate, endDate }) => ({ startDate, endDate })))
        .toEqual(exception.ranges);
      if (exception.kind === "split") {
        expect(cityStops).toHaveLength(2);
        expect(cityStops[0].startDate).toBe(row.startDate);
        expect(cityStops[1].endDate).toBe(row.endDate);
        expect(cityStops[0].endDate! < cityStops[1].startDate).toBe(true);
      } else {
        expect(cityStops).toHaveLength(1);
        expect(cityStops[0].startDate <= row.startDate).toBe(true);
        expect(cityStops[0].endDate! >= row.endDate).toBe(true);
      }
    } else {
      expect(cityStops.filter(({ startDate, endDate }) =>
        startDate === row.startDate && endDate === row.endDate,
      )).toHaveLength(1);
    }
  });

  it.each(["Duisburg", "Wien"])("stellt %s nicht als durchgängigen Zweimonatsblock dar und bewahrt die spielfreie Lücke", (city) => {
    const row = fixture.source.rows.find((sourceRow) => sourceRow.city === city)!;
    const exception = fixture.coverageExceptions.find((entry) => entry.city === city)!;
    const cityStops = dracula().tourDates!.filter((stop) => stop.city === city);
    expect(cityStops.some(({ startDate, endDate }) => startDate === row.startDate && endDate === row.endDate))
      .toBe(false);
    const [first, second] = exception.ranges;
    for (const stop of cityStops) {
      expect(stop.startDate <= first.endDate && stop.endDate! >= second.startDate).toBe(false);
      expect(new Date(stop.endDate!).getTime() - new Date(stop.startDate).getTime())
        .toBeLessThan(31 * 24 * 60 * 60 * 1000);
    }
    expect(cityStops.some(({ startDate, endDate }) => startDate <= "2027-12-15" && endDate! >= "2027-12-15"))
      .toBe(false);
  });

  it("korrigiert nur Kölns Start auf den 29. Oktober 2027 und erhält Spielstätte, Ende und Ticketlink", () => {
    expect(dracula().tourDates!.filter(({ city }) => city === "Köln"))
      .toEqual(original.tourDates.filter(({ city }) => city === "Köln")
        .map((stop) => ({ ...stop, startDate: "2027-10-29" })));
  });

  it("entfernt exakt Innsbruck am 21.–23. April 2027, erhält Dezember bis auf freigegebenes Tracking und lässt keine unbestätigten Blöcke zurück", () => {
    expect(removedOriginalApril).toBeDefined();
    expect(dracula().tourDates!.some((stop) => stopKey(stop) === stopKey(removedOriginalApril))).toBe(false);
    expect(dracula().tourDates!.filter(({ confirmationPending }) => confirmationPending)).toEqual([]);
    expect(dracula().tourDates!.filter(({ city }) => city === "Innsbruck")).toEqual([{
      city: removedOriginalApril.city,
      venue: removedOriginalApril.venue,
      startDate: "2027-12-10",
      endDate: "2027-12-11",
      eventimUrl: expectedOeticketUrl({ city: "Innsbruck", startDate: "2027-12-10", endDate: "2027-12-11" }),
    }]);
    expect(dracula().tourDates!.map(projectStop)).toEqual([
      ...retainedOriginalStops.filter((stop) => stopKey(stop) !== stopKey(removedOriginalApril))
        .map((stop) => projectStop(stop.city === "Köln" ? { ...stop, startDate: "2027-10-29" } : stop)),
      ...fixture.additions.map(projectStop),
    ]);
  });

  it("schützt alle übrigen Dracula-Felder inklusive Preis, Awin-Hauptpfaden, Fotos, SEO, übrigen Texten, Kategorien und Trailer", () => {
    // Nutzerfreigabe 28.11.2026 02:16: nur Startseiten-Artwork ergänzt, alle übrigen Felder unverändert.
    const { homepageArtworkImage, homepageArtworkObjectPosition, ...currentProtected } = protectedFields(dracula()) as Record<string, unknown>;
    expect(homepageArtworkImage).toBe("https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/HCsqYSJSQxfUCgbR.webp");
    expect(homepageArtworkObjectPosition).toBe("right center");
    // Freigabe 21.12.2026: genau description/detailDescription informieren über
    // Borchert/Ammann/Strocchi (separat geprüft); keine weiteren Felder freigeben.
    expect({
      ...currentProtected,
      description: original.description,
      detailDescription: original.detailDescription,
    }).toEqual(protectedFields(original));
    expect(dracula().priceFrom).toBe("40,40");
  });

  it("schützt alle27 Shows gegen den veröffentlichten Stand7475bc5 mit ausschließlich den neuen URL-/Trailerfreigaben", () => {
    // Unabhängig aus git show7475bc5:data.ts erzeugt, NICHT aus dem neuen Working Tree.
    // Die historische25er-Tourfixture bleibt unverändert; die inzwischen veröffentlichten
    // Titanic-/Burlesque-Daten und übrigen neueren Inhalte sind nun ebenfalls geschützt.
    expect(catalogBaseline.commit).toBe("7475bc5a75c8f589452c95f84f07d46fc9a14c77");
    expect(musicals.map(({ id }) => id)).toEqual(catalogBaseline.musicalIds);
    const originals = catalogBaseline.tourUrlBaselines as Record<string, string>;
    expect(Object.keys(originals)).toHaveLength(11 + 13);
    expect(Object.keys(originals).filter(key => key.startsWith("titanic|"))).toHaveLength(13);
    expect(Object.keys(originals).filter(key => !key.startsWith("titanic|"))).toHaveLength(11);
    const normalized = musicals.map(musical => {
      const result = { ...musical };
      if (musical.id === "der-kleine-lord") {
        expect(musical.youtubeTrailerId).toBe("KgfpQnHH_Jg");
        if (catalogBaseline.lordTrailerId === null) delete result.youtubeTrailerId;
        else result.youtubeTrailerId = catalogBaseline.lordTrailerId;
      }
      if (musical.tourDates) result.tourDates = musical.tourDates.map(stop => {
        const originalUrl = originals[`${musical.id}|${stop.city}|${stop.startDate}`];
        return originalUrl ? { ...stop, eventimUrl: originalUrl } : stop;
      });
      return result;
    });
    expect(Object.fromEntries(normalized.map(musical => [musical.id, stableHash(musical)])))
      .toEqual(catalogBaseline.hashes);
  });

  it.each(fixture.newCities)("verwendet für %s eigenes Awin-Tracking und ein sauberes Eventim-Artist-City-Ziel", (city) => {
    const expected = fixture.additions.find((stop) => stop.city === city)!;
    const stop = additions().find((newStop) => newStop.city === city)!;
    expect(stop).toBeDefined();
    const affiliate = new URL(stop.eventimUrl);
    expect(affiliate.origin).toBe("https://www.awin1.com");
    expect(affiliate.pathname).toBe("/cread.php");
    expect(affiliate.searchParams.getAll("awinmid")).toEqual(["11388"]);
    expect(affiliate.searchParams.getAll("awinaffid")).toEqual(["2865727"]);
    expect(affiliate.searchParams.getAll("clickref")).toEqual([expected.clickref]);
    expect(affiliate.searchParams.getAll("ued")).toHaveLength(1);
    expect([...affiliate.searchParams.keys()].sort()).toEqual(["awinaffid", "awinmid", "clickref", "ued"]);
    const target = new URL(affiliate.searchParams.get("ued")!);
    expect(target.origin).toBe("https://www.eventim.de");
    expect(target.pathname).toBe("/artist/dracula-das-musical/");
    expect(target.hash).toBe("");
    expect([...target.searchParams]).toEqual([["cityname", expected.ticketCity]]);
    for (const url of [affiliate, target]) {
      expect([...url.searchParams.keys()].some((key) => /^(affiliate$|utm_)/i.test(key))).toBe(false);
      expect(url.href).not.toMatch(/SS_|J81|DUA|MXA/i);
    }
    expect(stop.oeticketUrl).toBeUndefined();
  });

  it.each(["Berlin", "Duisburg", "Graz", "Innsbruck", "München", "Nürnberg", "Wien"])("erhält für %s das vorhandene City-Ziel und ändert nur freigegebenes AT-Tracking", (city) => {
    const originalUrl = original.tourDates.find((stop) => stop.city === city)!.eventimUrl;
    const newStop = additions().find((stop) => stop.city === city)!;
    expect(newStop).toBeDefined();
    if (["Graz", "Innsbruck", "Wien"].includes(city)) {
      expect(newStop.eventimUrl).toBe(expectedOeticketUrl(newStop));
      const affiliate = new URL(newStop.eventimUrl);
      expect(Array.from(affiliate.searchParams)).toEqual([
        ["awinmid", "13859"], ["awinaffid", "2865727"],
        ["ued", `https://www.oeticket.com/artist/dracula-das-musical/?cityname=${city}`],
        ["clickref", oeticketClickrefs[stopKey(newStop)]],
      ]);
      const target = new URL(affiliate.searchParams.get("ued")!);
      expect(target.origin + target.pathname).toBe("https://www.oeticket.com/artist/dracula-das-musical/");
      expect(Array.from(target.searchParams)).toEqual([["cityname", city]]);
      expect(newStop.eventimUrl).not.toMatch(/P96|J28|utm_|J81|E40/);
    } else {
      expect(newStop.eventimUrl).toBe(originalUrl);
      if (city === "München") expect(newStop.eventimUrl).toBe("https://www.deutsches-theater.de/dracula/");
    }
  });

  it.each(["Berlin", "Hamburg", "Leipzig", ...fixture.newCities.filter((city) => !["Hamburg", "Leipzig"].includes(city))])(
    "findet Dracula über den cities-basierten Helper und als aktive Produktion in %s",
    (city) => {
      // getMusicalsByCity durchsucht cities/city, nicht tourDates: cities muss daher ebenfalls ergänzt sein.
      expect(getMusicalsByCity(city).filter(({ id }) => id === "dracula")).toHaveLength(1);
      expect(getActiveMusicalsByCity(city).filter(({ id }) => id === "dracula")).toHaveLength(1);
    },
  );

  it("übernimmt die fünf neuen Städte in die echte dynamische Initialisierung des Stadtfilters", () => {
    // Die nicht exportierte Initialisierung isoliert ausführen statt die Filterlogik im Test zu kopieren.
    // Ausschließlich lokaler Projektcode; keine Browser-, Netzwerk- oder Affiliate-Aufrufe.
    const filterSource = readFileSync(new URL("../components/MusicalFilters.tsx", import.meta.url), "utf8");
    const initializer = filterSource.match(/const allFilterCities = \(\(\) => \{([\s\S]*?)\}\)\(\);/);
    expect(initializer).not.toBeNull();
    const body = initializer![1].replace("new Set<string>()", "new Set()");
    const buildCities = (catalog: typeof musicals): string[] => runInNewContext(
      `(() => {${body}})()`,
      { musicals: catalog, ACTIVE_MUSICAL_IDS },
      { timeout: 1_000 },
    );
    const allCities = buildCities(musicals);
    const draculaCities = buildCities([dracula()]);
    expect(draculaCities).toEqual([...dracula().cities!].sort((a, b) => a.localeCompare(b, "de")));
    for (const city of fixture.newCities) {
      expect(allCities.filter((candidate) => candidate === city)).toEqual([city]);
      expect(draculaCities).toContain(city);
    }
  });
});
