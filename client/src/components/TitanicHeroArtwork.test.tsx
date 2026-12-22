import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getMusicalBySlug } from "@/lib/data";
import TitanicHeroArtwork from "./TitanicHeroArtwork";

describe("Titanic: rahmenloses Header-Artwork nach Mobilfreigabe22.12.2026", () => {
  it("bietet das echte Quadrat nur mobil und das bestehende Querformat ab768px an", () => {
    const show = getMusicalBySlug("titanic")!;
    const before = JSON.stringify(show);
    const html = renderToStaticMarkup(<TitanicHeroArtwork desktopImage={show.heroImage!} mobileImage={show.homepageArtworkImage!} alt={show.heroImageAlt!} />);
    expect(html).toContain(`<source media="(max-width: 767px)" srcSet="${show.homepageArtworkImage}"`);
    expect(html).toContain(`src="${show.heroImage}"`);
    expect(html).toContain("titanic-keyvisual-square.webp");
    expect(html).toContain("titanic-keyvisual-landscape.webp");
    expect(html).toContain(`alt="${show.heroImageAlt}"`);
    expect(html).toContain('class="w-full h-full object-contain object-top"');
    expect(html).toContain('style="object-fit:contain"');
    expect(html).not.toMatch(/object-cover|rounded|border|shadow|scale-|filter|loading="lazy"/);
    expect(JSON.stringify(show)).toBe(before);
  });

  it("hält das native Bild als Fallback und vermeidet eine JS-basierte Geräteabfrage", () => {
    const html = renderToStaticMarkup(<TitanicHeroArtwork desktopImage="landscape.webp" mobileImage="square.webp" alt="TITANIC" />);
    expect(html.match(/<img\b/g)).toHaveLength(1);
    expect(html.match(/<source\b/g)).toHaveLength(1);
    expect(html).toContain('decoding="async"');
    expect(html).toContain('sizes="100vw"');
    expect(html).not.toMatch(/<a\b|iframe|script/);
  });

  it("begrenzt die responsive Bildauswahl auf Titanic und erhält Headerhöhe, Verlauf und andere Showbilder", () => {
    const source = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(source).toContain('{musical.id === "titanic" ? (');
    expect(source).toContain("mobileImage={musical.homepageArtworkImage || musical.heroImage || musical.image}");
    expect(source).toContain('className="w-full h-full object-cover object-top"');
    expect(source).toContain('style={musical.id === "dreihaselnuesse" ? { objectFit: "cover" } : musical.heroImageFit ? { objectFit: musical.heroImageFit } : undefined}');
    expect(source).toContain('<HomeHeroHeightReference />');
    expect(source).toContain('data-testid="musical-hero-overlay"');
    expect(source).toContain('data-visual-surface="hero" className="musical-detail-hero relative mt-[calc(5rem+1px)] md:mt-[calc(5rem+1px)] min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden"');
  });
});
