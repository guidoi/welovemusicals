import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const carousel = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");

describe("Show-Fotos und Farbverläufe im Startseiten-Slider", () => {
  it("verwendet den Showheader statt des bisherigen einzelnen Rafiki-Motivs", () => {
    expect(source).toContain("<HomeShowCarousel");
    expect(source).not.toContain("src={HOME_HERO_IMAGE}");
    expect(carousel).toContain("heroImage");
    expect(carousel).toContain("heroImageFit");
    expect(carousel).toContain("object-top");
    expect(carousel).not.toMatch(/brightness-|saturate-|contrast-/);
  });

  it("behält die Showvariablen, zeigt Fotos jedoch ohne die flächigen Detailseitenverläufe", () => {
    expect(carousel).toContain("getMusicalVisualThemeStyle");
    expect(carousel).toContain("musical-detail-page");
    expect(carousel).toContain("musical-detail-hero");
    expect(carousel).toContain("musical-hero-overlay");
    // Nur Text bekommt Lesbarkeitsschatten; das Foto wird weder gefiltert noch abgedunkelt.
    const heading = carousel.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? "";
    expect(heading).toContain('style={{ color: "#FFFFFF", ...(useTextShadow ? { textShadow:');
    expect(carousel).toContain('const useTextShadow = musical?.id !== "koenig-der-loewen" && musical?.id !== "der-kleine-lord";');
    const locations = carousel.match(/<div data-testid="home-show-locations"[\s\S]*?<\/div>/)?.[0] ?? "";
    expect(locations).toContain("style={useTextShadow ?");
    expect(carousel.replace(heading, "").replace(locations, "")).not.toContain("textShadow:");
    expect(carousel).not.toContain("drop-shadow(");
  });

  it("zeigt Fotos bis zur klaren Unterkante ohne überdeckenden Verlauf, nur im Startslider", () => {
    const overlay = carousel.match(/<div data-testid="musical-hero-overlay"[^\n]+/)?.[0] ?? "";
    expect(overlay).toContain('style={{ background: "none" }}');
    expect(carousel).not.toContain("home-show-text-scrim");
    expect(overlay).not.toContain("gradient");
    expect(overlay).not.toMatch(/--musical-color|--musical-hero-deep|rgba\(/);
  });

  it("zeigt nur Showinformationen im Hero und die frühere Beschreibung unter Top", () => {
    expect(carousel).not.toContain("Musicals, die dein Herz berühren");
    expect(carousel).not.toContain("HOME_HERO_TEASER");
    expect(source).toContain('data-testid="home-discovery-description"');
    expect(source).toContain("{HOME_HERO_TEASER}");
    expect(source).not.toContain("{managedMusicals.length} Musicals");
  });
});
