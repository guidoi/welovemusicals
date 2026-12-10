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

  it("übernimmt die Farblogik und Overlayklassen der Detailseiten statt neuer Bildfilter", () => {
    expect(carousel).toContain("getMusicalVisualThemeStyle");
    expect(carousel).toContain("musical-detail-page");
    expect(carousel).toContain("musical-detail-hero");
    expect(carousel).toContain("musical-hero-overlay");
    // White KDL title is explicitly requested; only that heading gets a legibility shadow.
    const heading = carousel.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? "";
    expect(heading).toContain('musical.id === "koenig-der-loewen" ? { color: "#FFFFFF", textShadow:');
    expect(carousel.replace(heading, "")).not.toContain("textShadow:");
    expect(carousel).not.toContain("drop-shadow(");
  });

  it("zeigt nur Showinformationen im Hero und die frühere Beschreibung unter Top", () => {
    expect(carousel).not.toContain("Musicals, die dein Herz berühren");
    expect(carousel).not.toContain("HOME_HERO_TEASER");
    expect(source).toContain('data-testid="home-discovery-description"');
    expect(source).toContain("{HOME_HERO_TEASER}");
    expect(source).not.toContain("{managedMusicals.length} Musicals");
  });
});
