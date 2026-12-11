import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMusicalBySlug } from "@/lib/data";
import { HOME_SHOW_SLIDE_DURATION_MS } from "@/lib/home-show-carousel";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const carouselSource = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const selector = '.musical-detail-page[data-testid="home-show-carousel"] .musical-detail-hero img[data-photo-musical-id="dreihaselnuesse"]';
const scopedRule = css.slice(css.indexOf("/* Aschenbrödel:"), css.indexOf("/* Wide desktops:"));
const desktopRule = scopedRule.slice(scopedRule.indexOf("@media (min-width: 768px)"));

function cssRuleFor(selectorText: string): string {
  const start = desktopRule.indexOf(selectorText);
  expect(start, `CSS selector not found: ${selectorText}`).toBeGreaterThanOrEqual(0);
  return desktopRule.slice(start, desktopRule.indexOf("}", start) + 1);
}

describe("Aschenbrödel-Foto im Home-Show-Carousel auf Desktop", () => {
  it("setzt ausschließlich ab 768px und nur im aktiven Home-Carousel object-fit: cover", () => {
    const rule = cssRuleFor(selector);
    expect(desktopRule.match(/@media \(min-width: 768px\)/g)).toHaveLength(1);
    expect(rule).toMatch(/object-fit:\s*cover\s*!important/);
    expect(rule).not.toMatch(/height|object-position|filter|margin|padding|box-shadow/);
  });

  it("verändert weder mobile Styles noch andere Shows oder Detailseiten", () => {
    expect(scopedRule).not.toContain("@media (max-width: 767px)");
    expect(scopedRule).not.toContain('.musical-detail-page[data-musical-id="dreihaselnuesse"] .musical-detail-hero img');
    expect(scopedRule).not.toContain('.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="dreihaselnuesse"]');
    expect(desktopRule).not.toContain("data-musical-id=\"koenig-der-loewen\" .musical-detail-hero img {\n      object-fit");
  });

  it("behält den Daten-Fit contain und den unveränderten Detailseiten-Fit cover", () => {
    expect(getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")?.heroImageFit).toBe("contain");
    expect(css).not.toContain('.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="dreihaselnuesse"] .musical-detail-hero img {\n      object-fit');
  });

  it("identifiziert aktives und Übergangsbild separat und behält den 5000-ms-Dwell", () => {
    expect(carouselSource).toContain('data-photo-musical-id={musical.id}');
    expect(carouselSource).toContain('data-photo-musical-id={loadedPhoto.key.split(\":\")[0]}');
    expect(css).toContain('data-photo-musical-id="dreihaselnuesse"');
    expect(HOME_SHOW_SLIDE_DURATION_MS).toBe(5000);
  });
});
