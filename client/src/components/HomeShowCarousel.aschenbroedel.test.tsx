import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getMusicalBySlug, type Musical } from "@/lib/data";
import { getHomeShowPhoto } from "@/lib/home-show-carousel";
import HomeShowCarousel from "./HomeShowCarousel";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

const musical = getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")!;
const preferredCities = ["Berlin", "Wien", "Hamburg", "München"];
const renderShow = (show: Musical) => renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
const escaped = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const text = (markup: string) => markup.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

function locationsIn(markup: string): string {
  const match = markup.match(/<div\b[^>]*data-testid="home-show-locations"[^>]*>([\s\S]*?)<\/div>/);
  expect(match, "Ortszeile des aktiven Home-Headers").not.toBeNull();
  return match![1];
}

function spanText(markup: string, testId: string): string {
  const match = markup.match(new RegExp(`<span\\b[^>]*data-testid="${testId}"[^>]*>([\\s\\S]*?)<\\/span>`));
  expect(match, testId).not.toBeNull();
  return text(match![1]);
}

function freezeDeep(value: unknown): void {
  if (typeof value !== "object" || value === null) return;
  Object.values(value).forEach(freezeDeep);
  Object.freeze(value);
}

describe("HomeShowCarousel: kompakte Aschenbrödel-Ortszeile per SSR", () => {
  it("zeigt auf Mobil und Desktop nur die vier größten Städte und 71 weitere statt der alten 13er-Liste", () => {
    const markup = renderShow(musical);
    const locations = locationsIn(markup);

    expect(spanText(locations, "hero-featured-cities")).toBe("Berlin, Wien, Hamburg, München");
    expect(spanText(locations, "hero-city-count")).toBe("und 71 weitere Städte");
    expect(locations).not.toContain("gesamt");
    expect(locations).not.toMatch(/·\s*75/);
    expect(markup.match(/data-testid="home-show-locations"/g)).toHaveLength(1);
    expect(locations.match(/data-testid="aschenbroedel-hero-cities"/g)).toHaveLength(1);
    expect(locations.match(/data-testid="hero-featured-cities"/g)).toHaveLength(1);
    expect(locations.match(/data-testid="hero-city-count"/g)).toHaveLength(1);
    expect(locations).not.toMatch(/(?:^|[\s"])(?:[\w-]+:)*hidden(?:[\s"]|$)/);
    for (const city of musical.headerCities!.filter((city) => !preferredCities.includes(city))) {
      expect(text(locations), `Kein alter zusätzlicher Header-Ort: ${city}`).not.toContain(city);
    }
    expect(locations).not.toContain("weitere Tourneestädte");
  });

  it("verwendet vorrangig die Tourtermine und zählt wiederholte Städte nur einmal", () => {
    const cities = ["München", "Köln", "Berlin", "Wien", "Berlin", "Hamburg", "Köln", "Dresden", "Wien"];
    const show: Musical = {
      ...musical,
      cities: ["Bonn", "Graz"],
      headerCities: ["Bonn"],
      tourDates: cities.map((city) => ({ ...musical.tourDates![0], city })),
    };
    const locations = locationsIn(renderShow(show));

    expect(spanText(locations, "hero-featured-cities")).toBe("Berlin, Wien, Hamburg, München");
    expect(spanText(locations, "hero-city-count")).toBe("und 2 weitere Städte");
    expect(text(locations)).not.toMatch(/Bonn|Graz|9 Städte|75 Städte/);
  });

  it("fällt bei fehlenden oder leeren Tourterminen auf cities zurück und ignoriert headerCities", () => {
    for (const tourDates of [undefined, []]) {
      const show: Musical = {
        ...musical,
        tourDates,
        cities: ["Bonn", "Hamburg", "Wien", "Berlin", "München", "Bonn"],
        headerCities: ["Dresden", "Leipzig"],
      };
      const locations = locationsIn(renderShow(show));

      expect(spanText(locations, "hero-featured-cities")).toBe("Berlin, Wien, Hamburg, München");
      expect(spanText(locations, "hero-city-count")).toBe("und 1 weitere Stadt");
      expect(text(locations)).not.toMatch(/Dresden|Leipzig|75 Städte/);
    }
  });

  it("behält bei ein bis vier Städten den Count-Span mit leerem Inhalt ohne Resttext bei", () => {
    for (const cities of [["Berlin"], ["Berlin", "Wien"], ["Berlin", "Wien", "Hamburg"], preferredCities]) {
      const locations = locationsIn(renderShow({ ...musical, tourDates: [], cities }));

      expect(spanText(locations, "hero-featured-cities")).toBe(cities.join(", "));
      expect(spanText(locations, "hero-city-count")).toBe("");
      expect(text(locations)).not.toMatch(/weitere|gesamt|·\s*75/);
    }
  });

  it("verändert weder eingefrorene Tourdaten und Städte noch die Katalogdaten beim Rendern", () => {
    const catalogueBefore = JSON.stringify(musical);
    const show = structuredClone(musical);
    show.tourDates!.reverse();
    show.cities!.reverse();
    const before = JSON.stringify(show);
    freezeDeep(show);

    renderShow(show);
    renderShow({ ...show, tourDates: [] });

    expect(JSON.stringify(show)).toBe(before);
    expect(JSON.stringify(musical)).toBe(catalogueBefore);
    expect(show.tourDates).toHaveLength(88);
    expect(show.cities).toHaveLength(75);
    expect(show.headerCities).toHaveLength(13);
  });

  it("behält das originale Hero-Foto samt Bildidentität, Alternativtext und internem Detailseitenlink", () => {
    const markup = renderShow(musical);
    const photo = getHomeShowPhoto(musical);
    const image = markup.match(/<img\b[^>]*data-testid="home-show-image"[^>]*>/)?.[0] ?? "";
    const link = markup.match(/<a\b[^>]*data-testid="home-show-link"[^>]*>/)?.[0] ?? "";

    expect(photo.src).toBe("https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/TAzrjVqsSpuESozs.webp");
    expect(image).toContain(`src="${escaped(photo.src)}"`);
    expect(image).toContain(`alt="${escaped(photo.alt)}"`);
    expect(image).toContain('data-photo-musical-id="dreihaselnuesse"');
    expect(image).toContain("object-fit:contain");
    expect(image).toContain('loading="eager"');
    expect(image).toContain('fetchPriority="high"');
    expect(link).toContain('href="/musical/drei-haselnuesse-fuer-aschenbroedel"');
    expect(markup.match(/<img\b/g)).toHaveLength(1);
    expect(markup.match(/<a\b/g)).toHaveLength(1);
    expect(markup).not.toContain(escaped(musical.homepageArtworkImage!));
  });

  it("belässt WBT bei beiden Städten samt Venues, Foto und Link ohne Aschenbrödel-Kurzfassung", () => {
    const wbt = getMusicalBySlug("weihnachten-mit-bibi-tina")!;
    const before = JSON.stringify(wbt);
    const markup = renderShow(wbt);
    const photo = getHomeShowPhoto(wbt);

    expect(text(locationsIn(markup))).toBe("Berlin (Stage Theater des Westens) &amp; Hamburg (Stage Operettenhaus)");
    expect(markup).not.toContain('data-testid="aschenbroedel-hero-cities"');
    expect(markup).not.toContain('data-testid="hero-city-count"');
    expect(markup).not.toContain("Städte gesamt");
    expect(markup).toContain(`src="${escaped(photo.src)}"`);
    expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
    expect(markup).toContain(`href="/musical/${wbt.slug}"`);
    expect(markup).toContain('data-photo-musical-id="weihnachten-mit-bibi-tina"');
    expect(JSON.stringify(wbt)).toBe(before);
  });
});
