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
const renderShow = (show: Musical) => renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
const escaped = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const text = (markup: string) => markup.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

function expectNoLocationSubline(markup: string, title: string): void {
  expect(markup).not.toContain('data-testid="home-show-locations"');
  expect(markup).not.toContain('data-testid="aschenbroedel-hero-cities"');
  expect(markup).not.toContain('data-testid="hero-featured-cities"');
  expect(markup).not.toContain('data-testid="hero-city-count"');
  expect(markup).not.toContain("lucide-map-pin");
  const slideCopy = markup.match(/<div\b[^>]*aria-roledescription="Folie"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  expect(slideCopy, "Aktiver Home-Slide behält ausschließlich seinen Titel").toBeDefined();
  expect(text(slideCopy!)).toBe(escaped(title));
}

function freezeDeep(value: unknown): void {
  if (typeof value !== "object" || value === null) return;
  Object.values(value).forEach(freezeDeep);
  Object.freeze(value);
}

describe("HomeShowCarousel: Aschenbrödel ohne Ortsunterzeile per SSR", () => {
  it("zeigt auf Mobil und Desktop nur den Titel statt der vier Städte, weiterer Städte oder der alten 13er-Liste", () => {
    const markup = renderShow(musical);

    expectNoLocationSubline(markup, musical.title);
    expect(markup).not.toContain("Berlin, Wien, Hamburg, München");
    expect(markup).not.toContain("und 71 weitere Städte");
    expect(markup).not.toContain("weitere Tourneestädte");
    for (const city of musical.headerCities!) {
      expect(text(markup), `Kein alter zusätzlicher Header-Ort: ${city}`).not.toContain(city);
    }
  });

  it("rendert auch bei mehrfach vorkommenden Tourstädten keine Städteauswahl oder Zählung", () => {
    const cities = ["München", "Köln", "Berlin", "Wien", "Berlin", "Hamburg", "Köln", "Dresden", "Wien"];
    const show: Musical = {
      ...musical,
      cities: ["Bonn", "Graz"],
      headerCities: ["Bonn"],
      tourDates: cities.map((city) => ({ ...musical.tourDates![0], city })),
    };
    const markup = renderShow(show);

    expectNoLocationSubline(markup, show.title);
    expect(text(markup)).not.toMatch(/Berlin|Wien|Hamburg|München|Köln|Dresden|Bonn|Graz|weitere Städte|9 Städte|75 Städte/);
  });

  it("zeigt auch bei fehlenden oder leeren Tourterminen weder cities noch headerCities", () => {
    for (const tourDates of [undefined, []]) {
      const show: Musical = {
        ...musical,
        tourDates,
        cities: ["Bonn", "Hamburg", "Wien", "Berlin", "München", "Bonn"],
        headerCities: ["Dresden", "Leipzig"],
      };
      const markup = renderShow(show);

      expectNoLocationSubline(markup, show.title);
      expect(text(markup)).not.toMatch(/Bonn|Hamburg|Wien|Berlin|München|Dresden|Leipzig|75 Städte/);
    }
  });

  it("rendert bei ein bis vier Städten weder Ortszeile noch leeren Count-Span", () => {
    for (const cities of [["Berlin"], ["Berlin", "Wien"], ["Berlin", "Wien", "Hamburg"], ["Berlin", "Wien", "Hamburg", "München"]]) {
      const markup = renderShow({ ...musical, tourDates: [], cities });

      expectNoLocationSubline(markup, musical.title);
      expect(text(markup)).not.toMatch(/Berlin|Wien|Hamburg|München|weitere|gesamt|·\s*75/);
    }
  });

  it("verändert weder eingefrorene Tourdaten und Städte noch die Katalogdaten beim Rendern", () => {
    const catalogueBefore = JSON.stringify(musical);
    const show = structuredClone(musical);
    show.tourDates!.reverse();
    show.cities!.reverse();
    const before = JSON.stringify(show);
    freezeDeep(show);

    expectNoLocationSubline(renderShow(show), show.title);
    expectNoLocationSubline(renderShow({ ...show, tourDates: [] }), show.title);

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
    expectNoLocationSubline(markup, musical.title);
  });

  it("bewahrt bei WBT Foto, Titel, Link und Daten, zeigt aber keine Städte oder Venues", () => {
    const wbt = getMusicalBySlug("weihnachten-mit-bibi-tina")!;
    const before = JSON.stringify(wbt);
    const markup = renderShow(wbt);
    const photo = getHomeShowPhoto(wbt);

    expectNoLocationSubline(markup, wbt.title);
    expect(markup).not.toContain("Berlin (Stage Theater des Westens)");
    expect(markup).not.toContain("Hamburg (Stage Operettenhaus)");
    expect(markup).not.toContain("Städte gesamt");
    expect(markup).toContain(`src="${escaped(photo.src)}"`);
    expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
    expect(markup).toContain(`href="/musical/${wbt.slug}"`);
    expect(markup).toContain('data-photo-musical-id="weihnachten-mit-bibi-tina"');
    expect(JSON.stringify(wbt)).toBe(before);
  });
});
