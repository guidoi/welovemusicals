import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HOME_HERO_ALT, HOME_HERO_IMAGE, HOME_HERO_TEASER } from "./home-hero";

const homeSource = readFileSync(new URL("../pages/Home.tsx", import.meta.url), "utf8");
const heroSource = homeSource.split("{/* ===== HERO SECTION ===== */}")[1]
  .split("{/* ===== FEATURED MUSICALS ===== */}")[0];

describe("Startseiten-Hero vom 10.12.2026", () => {
  it("bewahrt frühere Bild- und Beschreibungskonstanten ohne die Google-Metadaten zu ersetzen", () => {
    expect(HOME_HERO_IMAGE).toContain("KDL_HH_Prio1_Rafiki_");
    expect(HOME_HERO_ALT).toContain("Rafiki");
    expect(HOME_HERO_TEASER).toContain("Musicals und Shows");
    expect(homeSource).toContain('import { HOME_HERO_TEASER }');
  });

  it("verwendet die Top-Shows als verlinkte Bildheaders statt generischer Headline und Zahlen", () => {
    expect(heroSource).toContain("<HomeShowCarousel");
    expect(heroSource).toContain("musicals={featured}");
    expect(heroSource).not.toContain("Musicals, die dein");
    expect(heroSource).not.toContain("Musicals</span>");
    expect(heroSource).not.toContain("Städte</span>");
    expect(heroSource).not.toContain("<HeroAnchorNavigation");
  });

  it("platziert die sechs Erlebniswelten unter der Top-Beschreibung und lässt sie zum ersten Ergebnis führen", () => {
    expect(homeSource.match(/<ExperienceSliderNavigation\b/g)).toHaveLength(1);
    expect(homeSource).toContain("onNavigate={handleHeroNavigation}");
    expect(heroSource).toContain("onExperienceNavigate=");
    expect(homeSource).toContain("getExperienceResultsScrollOptions");
    expect(homeSource).toContain("const anchor = firstResultRef.current;");
  });
});
