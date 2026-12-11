import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMusicalBySlug, type MusicalTourDate } from "@/lib/data";
import fixture from "@/lib/__fixtures__/aschenbroedel-showslot-tour-2026-2028.json";
import AschenbroedelHeroCities from "./AschenbroedelHeroCities";

// Vitest verwendet hier den klassischen JSX-Transform, auch für die Komponente.
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const musical = getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")!;
const preferredCities = ["Berlin", "Wien", "Hamburg", "München"] as const;
const renderCities = (cities: readonly string[]) =>
  renderToStaticMarkup(<AschenbroedelHeroCities cities={cities} />);

function spanContent(markup: string, testId: string): string {
  const match = markup.match(new RegExp(`<span\\b[^>]*data-testid="${testId}"[^>]*>([\\s\\S]*?)<\\/span>`));
  expect(match, `Span ${testId}`).not.toBeNull();
  return match![1].replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

const featured = (markup: string) => spanContent(markup, "hero-featured-cities");
const count = (markup: string) => spanContent(markup, "hero-city-count");
const stopKey = (date: MusicalTourDate) => `${date.city}|${date.startDate}|${date.endDate ?? date.startDate}`;
const sortedStops = (dates: MusicalTourDate[]) => [...dates].sort((a, b) => stopKey(a).localeCompare(stopKey(b)));

// Dieselbe eingecheckte Originalquelle wie bei den bestehenden Tourdatentests;
// der autorisierte Bereinigungsstichtag bleibt unabhängig vom heutigen Datum.
const expectedStops = [
  ...fixture.retainedFutureStops
    .filter((date) => (date.endDate ?? date.startDate) >= "2026-12-04")
    .map((date) => fixture.extensions.find((extension) => stopKey(extension.before) === stopKey(date))?.after ?? date),
  ...fixture.newStops,
];

describe("AschenbroedelHeroCities SSR", () => {
  it("zeigt aus den aktuellen 75 Tourstädten nur Berlin, Wien, Hamburg und München sowie 71 weitere", () => {
    const cities = musical.tourDates!.map((date) => date.city);
    const markup = renderCities(cities);

    expect(new Set(cities).size).toBe(75);
    expect(featured(markup)).toBe("Berlin, Wien, Hamburg, München");
    expect(featured(markup).split(", ")).toHaveLength(4);
    expect(count(markup)).toBe("und 71 weitere Städte · 75 Städte gesamt");
    for (const city of ["Aachen", "Bochum", "Köln", "Zwickau"]) {
      expect(featured(markup)).not.toContain(city);
    }
  });

  it("rendert die Stadtauswahl und die Zählung als zwei kompakte, getrennte Zeilen", () => {
    const markup = renderCities(preferredCities);

    expect(markup.match(/data-testid="aschenbroedel-hero-cities"/g)).toHaveLength(1);
    expect(markup.match(/<span\b/g)).toHaveLength(3);
    for (const testId of ["hero-featured-cities", "hero-city-count"]) {
      const tag = markup.match(new RegExp(`<span\\b[^>]*data-testid="${testId}"[^>]*>`))![0];
      const classes = tag.match(/class="([^"]*)"/)![1].split(/\s+/);
      expect(classes).toContain("block");
      expect(classes).toContain("whitespace-nowrap");
    }
    expect(markup.indexOf('data-testid="hero-featured-cities"')).toBeLessThan(
      markup.indexOf('data-testid="hero-city-count"'),
    );
    expect(markup).not.toMatch(/<(?:img|picture|h[1-6]|ul|li)\b/);
  });

  it("zählt Duplikate weder in der Auswahl noch in Rest und Gesamt und verändert keine readonly-Eingabe", () => {
    const cities = Object.freeze([
      "München", "Köln", "Berlin", "Wien", "Berlin", "Hamburg", "Köln", "Dresden", "Wien",
    ]);
    const before = [...cities];
    const markup = renderCities(cities);

    expect(featured(markup)).toBe("Berlin, Wien, Hamburg, München");
    expect(count(markup)).toBe("und 2 weitere Städte · 6 Städte gesamt");
    expect(cities).toEqual(before);
  });

  it("nimmt nur vorhandene bevorzugte Städte und füllt die Auswahl aus der veränderten Liste bis vier auf", () => {
    const markup = renderCities(["Köln", "Hamburg", "Dresden", "Wien", "Leipzig", "Bonn"]);

    expect(featured(markup)).toBe("Wien, Hamburg, Köln, Dresden");
    expect(count(markup)).toBe("und 2 weitere Städte · 6 Städte gesamt");
    expect(featured(markup)).not.toContain("Berlin");
    expect(featured(markup)).not.toContain("München");
    expect(featured(markup)).not.toContain("Leipzig");
  });

  it("funktioniert auch ohne eine der vier bevorzugten Städte und begrenzt eine beliebige Tour auf vier Namen", () => {
    const markup = renderCities(["Bonn", "Graz", "Linz", "Kiel", "Trier", "Jena", "Graz"]);

    expect(featured(markup)).toBe("Bonn, Graz, Linz, Kiel");
    expect(count(markup)).toBe("und 2 weitere Städte · 6 Städte gesamt");
    for (const city of preferredCities) expect(featured(markup)).not.toContain(city);
    expect(featured(markup)).not.toContain("Trier");
    expect(featured(markup)).not.toContain("Jena");
  });

  it("berechnet Rest und Gesamt bei jeder geänderten Liste neu, verwendet die Einzahl und erzeugt keine negativen Zahlen", () => {
    const cases = [
      { cities: ["Wien", "Berlin"], names: "Berlin, Wien", label: "2 Städte gesamt" },
      { cities: ["Kiel", "Hamburg", "Wien"], names: "Wien, Hamburg, Kiel", label: "3 Städte gesamt" },
      { cities: [...preferredCities], names: "Berlin, Wien, Hamburg, München", label: "4 Städte gesamt" },
      { cities: [...preferredCities, "Köln"], names: "Berlin, Wien, Hamburg, München", label: "und 1 weitere Stadt · 5 Städte gesamt" },
      { cities: [...preferredCities, "Köln", "Bonn", "Graz"], names: "Berlin, Wien, Hamburg, München", label: "und 3 weitere Städte · 7 Städte gesamt" },
    ];

    for (const { cities, names, label } of cases) {
      const markup = renderCities(cities);
      expect(featured(markup), cities.join(", ")).toBe(names);
      expect(count(markup), cities.join(", ")).toBe(label);
      expect(count(markup)).not.toMatch(/-\d|\b0 weitere|\b71\b|\b75\b/);
      expect(featured(markup).split(", ").length).toBeLessThanOrEqual(4);
    }
  });

  it("zeigt für eine leere Liste null Städte ohne erfundene Namen oder negative Restzahl", () => {
    const markup = renderCities([]);

    expect(featured(markup)).toBe("");
    expect(count(markup)).toBe("0 Städte gesamt");
    expect(count(markup)).not.toMatch(/weitere|\bund\b|-\d/);
  });

  it("zeigt eine einzelne, auch doppelt angelieferte Stadt mit korrekter Einzahl ohne Resttext", () => {
    for (const cities of [["Berlin"], ["Bonn", "Bonn"]]) {
      const markup = renderCities(cities);
      expect(featured(markup)).toBe(cities[0]);
      expect(count(markup)).toBe("1 Stadt gesamt");
      expect(count(markup)).not.toMatch(/Städte|weitere|\bund\b|-\d/);
    }
  });

  it("belässt alle 88 Originaltourblöcke samt Links, die 75 Katalogstädte und die 13 bisherigen headerCities unverändert", () => {
    const before = JSON.stringify(musical);
    renderCities(musical.tourDates!.map((date) => date.city));
    renderCities(musical.cities!);

    expect(musical.tourDates).toHaveLength(88);
    expect(sortedStops(musical.tourDates!)).toEqual(sortedStops(expectedStops));
    const expectedCities = Array.from(new Set(expectedStops.map((date) => date.city))).sort();
    expect(expectedCities).toHaveLength(75);
    expect(musical.cities).toHaveLength(75);
    expect([...musical.cities!].sort()).toEqual(expectedCities);
    expect(musical.headerCities).toHaveLength(13);
    expect(musical.headerCities).toEqual([
      "Berlin", "Bochum", "Bremen", "Dresden", "Duisburg", "Frankfurt am Main", "Hamburg",
      "Köln", "Leipzig", "München", "Nürnberg", "Stuttgart", "Wien",
    ]);
    expect(JSON.stringify(musical)).toBe(before);
  });

  it("belässt Galerie-Foto-URLs, Original-Herofoto und Startseitenartwork sowie bestehende Metadaten unverändert", () => {
    renderCities(musical.tourDates!.map((date) => date.city));
    const imageBase = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/";

    expect(musical.gallery?.map((image) => image.url)).toEqual([
      "xgHqUeNghtKePKpU.webp", "ZflbRrqpSkFTjpnc.webp", "nndXjFPYlRLxWKHZ.webp",
      "OtLmROANfQTaBbMX.webp", "vyUxRVDHGuEvXMoz.webp", "YPVcdoTLXMCGALWM.webp",
      "WqOQVEvOhdohxRKB.webp", "oOLIwdURArPoQFSR.webp", "irKjTfgfIFTekfSU.webp",
    ].map((filename) => `${imageBase}${filename}`));
    expect(musical.galleryPreserveAspectRatio).toBe(true);
    expect(musical.heroImage).toBe(`${imageBase}TAzrjVqsSpuESozs.webp`);
    expect(musical.heroImageFit).toBe("contain");
    expect(musical.homepageArtworkImage).toBe(`${imageBase}QJUhzIabHKwxzxBR.webp`);
    expect(musical.image).toBe(`${imageBase}YuwJUWWcbmSXZUHi.webp`);
    expect(musical.seoTitle).toBe("Drei Haselnüsse für Aschenbrödel 2026–2028 – Tickets");
    expect(musical.seoDescription).toBe("Drei Haselnüsse für Aschenbrödel – Das Musical von 2026 bis 2028: aktuell 75 Städte in Deutschland und Österreich. Tickets ab 40,49 € sichern.");
  });
});
