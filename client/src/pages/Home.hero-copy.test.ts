import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { HOME_HERO_TEASER } from "../lib/home-hero";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const prerenderSource = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");
const homeFallback = prerenderSource.split("function createHomeContent(): string {")[1]
  .split("function applyHomeStaticFallback")[0];

describe("Startseiten-Hero und Beschreibung vom 10.12.2026", () => {
  it("zeigt Showheaders statt generischer Headline und Zahlen", () => {
    const hero = homeSource.split("{/* ===== HERO SECTION ===== */}")[1]
      .split("{/* ===== FEATURED MUSICALS ===== */}")[0];
    expect(hero).toContain("<HomeShowCarousel");
    expect(hero).toContain("musicals={featured}");
    expect(hero).not.toContain("HOME_HERO_TEASER");
    expect(homeSource).not.toContain("Musicals, die dein");
    expect(homeSource).not.toContain("{managedMusicals.length} Musicals");
    expect(homeSource).not.toContain("return s.size;");
  });

  it("behält die Top-H2 und stellt den ursprünglichen Beschreibungstext vor die Slider-Navigation", () => {
    const topSource = homeSource.split("{/* ===== FEATURED MUSICALS ===== */}")[1]
      .split("{/* ===== PORTAL OVERVIEW ===== */}")[0];
    expect(topSource).toMatch(/<h2\b[^>]*>\s*Top Musical-Empfehlungen\s*<\/h2>/);
    expect(topSource.match(/<h2\b/g)).toHaveLength(1);
    expect(topSource).toContain("{HOME_HERO_TEASER}");
    expect(topSource).toContain("Licht aus, Magie an!");
    expect(HOME_HERO_TEASER).toBe("Entdecke die besten Musicals und Shows – ob legendäre Dauerbrenner in den großen Metropolen, spektakuläre Tourneen direkt in deiner Nähe bis hin zum ersten Musical-Erlebnis für die kleinsten Fans.");
    expect(topSource.indexOf("{HOME_HERO_TEASER}")).toBeLessThan(topSource.indexOf("<ExperienceSliderNavigation"));
    expect(topSource.indexOf("<ExperienceSliderNavigation")).toBeLessThan(topSource.indexOf("featured.map"));
    expect(topSource).not.toContain("Entdecke die schönsten Musicals und finde dein nächstes Highlight");
  });

  it("belässt das bestehende NoJS-SEO-HTML unverändert", () => {
    expect(homeFallback).toContain("<h1>Musicals 2026/2027: Termine, Städte und Tickets</h1>");
    expect(homeFallback).toContain("We Love Musicals bietet aktuelle Musicals und Shows");
    expect(homeFallback).toContain("<h2>Top Musical-Empfehlungen</h2>");
    expect(homeFallback).toContain("<h2>Musical-Städte</h2>");
    expect(homeFallback).not.toContain("Dein nächster großer Musical-Moment");
  });
});
