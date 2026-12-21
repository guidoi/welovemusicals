import aschenbroedelUpdate from "./__fixtures__/aschenbroedel-showslot-update-2026-12-11.json";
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

  it("schützt historisch die neun aktuellen Originalblöcke mit allen Feldern, URLs und relativer Reihenfolge; entfernt genau vier alte Blöcke", () => {
    expect(original.tourDates).toHaveLength(13);
    expect(retainedOriginalStops).toHaveLength(9);
    const retained = historicalTourDates().filter((stop) => originalKeys.has(stopKey(stop)));
    expect(retained).toEqual(retainedOriginalStops);
    for (const oldStop of retainedOriginalStops) {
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

  it("entfernt exakt Innsbruck am 21.–23. April 2027, erhält Dezember vollständig und lässt keine unbestätigten Blöcke zurück", () => {
    expect(removedOriginalApril).toBeDefined();
    expect(dracula().tourDates!.some((stop) => stopKey(stop) === stopKey(removedOriginalApril))).toBe(false);
    expect(dracula().tourDates!.filter(({ confirmationPending }) => confirmationPending)).toEqual([]);
    expect(dracula().tourDates!.filter(({ city }) => city === "Innsbruck")).toEqual([{
      city: removedOriginalApril.city,
      venue: removedOriginalApril.venue,
      startDate: "2027-12-10",
      endDate: "2027-12-11",
      eventimUrl: removedOriginalApril.eventimUrl,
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

  it("schützt den übrigen Musicalbestand mit Original-Hashes und freigegebenen Inhaltsaktualisierungen", () => {
    expect(musicals.map(({ id }) => id)).toEqual(fixture.baseline.musicalIds);
    const otherMusicals = musicals.filter(({ id }) => id !== "dracula");
    expect(otherMusicals).toHaveLength(24);
    // Nutzer 11.12.2026 08:09: nur Aschenbrödels featured-Flag für Top-Platz 3 geändert.
    const aschenbroedel = otherMusicals.find(({ id }) => id === "dreihaselnuesse")!;
    const aschenbroedelOriginalTour = { ...aschenbroedel, cities: [...new Set(aschenbroedelUpdate.baselineStops.map(d => d.city))], tourDates: aschenbroedelUpdate.baselineStops };
    expect(stableHash({ ...aschenbroedelOriginalTour, featured: false })).toBe("fc0b1bf1a74bcb78c2f6bf5a7a9ddaa03b9d99e4ec4ff01674f767d8370b72e4");
    // Nutzer 11.12.2026 09:55: nur Phantom-Galerie 01–09 und Originalformat-Opt-in.
    // Alle übrigen Phantom-Felder gegen Baseline 5683d3dd zusätzlich schützen.
    // Bereits freigegeben am 11.12.21:29: heroImage/Alt identisch zum Startslider, separat im Phantom-Test exakt geprüft.
    const { gallery: _phantomGallery, galleryPreserveAspectRatio: _phantomPreserve, heroImage: _phantomHero, heroImageAlt: _phantomHeroAlt, ...phantomUnchanged } =
      otherMusicals.find(({ id }) => id === "phantom-der-oper")!;
    expect(stableHash(phantomUnchanged)).toBe("8e385f004645d5e751b6c18bce2b60600cf626034e3be442e093a3d1aef758e2");
    expect(Object.fromEntries(otherMusicals.map((musical) => [musical.id, stableHash(musical.id === "dreihaselnuesse" ? aschenbroedelOriginalTour : musical)])))
      .toEqual({
        ...fixture.baseline.otherHashes,
        // Nutzerfreigabe 04.12.2026: nur explizite Termin-/Redaktionskorrekturen;
        // acht betroffene Showhashes aktualisiert, alle übrigen Schutzwerte unverändert.
        "eiskoenigin": "d1d5b5dcbae727be310bd4abf419c1d6d5965dbe90011fa67637b7b03020362a",
        "ziz": "f0529de9a351ab2537929be574e5e71c6de1ca8df005e39f0287e60d70e6669c",
        "und-julia": "8b07a81c1059c3ea6664224d1c142476c6c778fe9566e423b2c4a793f028ec7e",
        // Nutzerfreigabe 10.12.2026: KDL-Detailheader Galerie-Foto 7 samt Bildnachweis, übrige Felder unverändert.
        // Nutzerfreigabe 11.12.2026 00:35: nur heroImage/heroImageAlt auf das neue Startslider-Rafiki-Motiv angleichen.
        // Nutzer 01:04–01:05: nur heroImage-URL desselben Rafiki-WebP direkt über CDN ausliefern.
        "koenig-der-loewen": "549753f90bb6aff5e9c2ef496d8567a45ee2e5e57c432de77e96b02eaf8422f6",
        // Nutzerfreigabe 25.11.2026: Moulin-Rouge-Spielort in Fakten/FAQ nur Hamburg,
        // ohne Zukunfts-/Premierenhinweis. Historische Quellfixture bleibt unverändert.
        // Nutzerfreigabe 28.11.2026 02:07/02:08: Startseiten-Artwork Moulin Rouge und Starlight Express.
        moulinrouge: "abb743e8aba108bceca3de64bf74a8acfe931dca153cb5b08cbd5e358233cec2",
        "starlight-express": "15b099eaa59f05ee3147bed7b5ef22afb7ef06728b30f71e06f1dd3cc9b34379",
        // Nutzerfreigabe 28.11.2026 02:16: Startseiten-Artwork Der kleine Lord.
        "der-kleine-lord": "c0558f890afc430b85b93502e4afdb2cb75774e56fae18bc7aeabfe776e90c2a",
        // Nutzerfreigabe 28.11.2026 02:19: Startseiten-Artwork.
        // Nutzer 11.12.2026 08:09: ausschließlich featured:true, übrige Felder oben gegen alten Hash geschützt.
        "dreihaselnuesse": "2013a1fef2ad7bc0616acabb437dbb4645d629a3b7e8e1acf9fce11fd3903dbb",
        // Nutzerfreigabe 28.11.2026 02:19: Startseiten-Artwork.
        "rapunzel": "8375f7e99a9f55188295c28eb91c06fe2e3d95e2b7d1fe632468cba8ebc9b082",
        // Nutzerfreigabe 28.11.2026 02:19: Startseiten-Artwork.
        "fackjugoehte": "56c51b028c3bc1a8a44fed9a5ae900a0acb80bf9f83c2784189e3a7ebe15f7e1",
        // Nutzerfreigabe 28.11.2026: nur featured-Flag (Phantom Top, Glöckner neben Dracula).
        "gloeckner-von-notre-dame": "afb38d7dbbb5e064b8fca6c19be18557dbbae637916b32b71425789de4509028",
        // Nutzerfreigabe 28.11.2026 02:04: Phantom-Artwork auf der Startseite.
        // Nutzer 11.12.2026 09:55: neun gelieferte Galeriefotos mit Credits und Originalformat-Opt-in;
        // 11.12.21:29: vorhandenes Foto08 auch im Detailheader; Baseline vor diesem Stadtauftrag bestätigt.
        "phantom-der-oper": "71589624141eb39ff6fe894886c96df0c93685e3223980d9c9fabad94aa894be",
      });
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

  it.each(["Berlin", "Duisburg", "Graz", "Innsbruck", "München", "Nürnberg", "Wien"])("verwendet für das neue Gastspiel in %s die vorhandene City-Ticket-URL exakt wieder", (city) => {
    const originalUrl = original.tourDates.find((stop) => stop.city === city)!.eventimUrl;
    const newStop = additions().find((stop) => stop.city === city)!;
    expect(newStop).toBeDefined();
    expect(newStop.eventimUrl).toBe(originalUrl);
    if (["Graz", "Innsbruck", "Wien"].includes(city)) {
      const target = new URL(newStop.eventimUrl);
      expect(target.origin).toBe("https://www.oeticket.com");
      expect(target.searchParams.get("affiliate")).toBe("P96");
      expect(target.searchParams.get("cityname")).toBe(city);
      expect(newStop.eventimUrl).not.toContain("awin1.com");
      expect(newStop.eventimUrl).not.toMatch(/J81|E40/);
    } else if (city === "München") {
      expect(newStop.eventimUrl).toBe("https://www.deutsches-theater.de/dracula/");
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
