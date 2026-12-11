import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMusicalBySlug } from "@/lib/data";
import { HOME_SHOW_SLIDE_DURATION_MS } from "@/lib/home-show-carousel";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const carouselSource = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const selector = '.musical-detail-page[data-testid="home-show-carousel"] .musical-detail-hero img[data-photo-musical-id="dreihaselnuesse"]';
const scopedRule = css.slice(css.indexOf("/* Aschenbrödel:"), css.indexOf("/* Wide desktops:"));

function cssRuleFor(selectorText: string): string {
  const start = scopedRule.indexOf(selectorText);
  expect(start, `CSS selector not found: ${selectorText}`).toBeGreaterThanOrEqual(0);
  return scopedRule.slice(start, scopedRule.indexOf("}", start) + 1);
}

describe("Aschenbrödel-Foto im Home-Show-Carousel auf allen Breiten", () => {
  it("setzt object-fit: cover ohne Mediaquery auf mobilen und Desktop-Breiten", () => {
    const rule = cssRuleFor(selector);
    expect(scopedRule).not.toContain("@media");
    expect(rule).toMatch(/object-fit:\s*cover\s*!important/);
    expect(rule).not.toMatch(/height|object-position|filter|margin|padding|box-shadow/);
  });

  it("beschränkt die Regel auf das Aschenbrödel-Foto im Home-Carousel statt andere Shows oder Detailseiten", () => {
    const rule = cssRuleFor(selector);
    expect(scopedRule.match(/\{/g)).toHaveLength(1);
    expect(rule.slice(0, rule.indexOf("{")).trim()).toBe(selector);
    expect(scopedRule).not.toContain('.musical-detail-page[data-musical-id="dreihaselnuesse"] .musical-detail-hero img');
    expect(scopedRule).not.toContain('data-testid="musical-detail-page"');
    expect(scopedRule).not.toContain('data-photo-musical-id="koenig-der-loewen"');
    expect(scopedRule).not.toContain('data-photo-musical-id="weihnachten-mit-bibi-tina"');
  });

  it("behält den Daten-Fit contain und den unveränderten Detailseiten-Fit bei", () => {
    expect(getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")?.heroImageFit).toBe("contain");
    expect(css).not.toContain('.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="dreihaselnuesse"] .musical-detail-hero img {\n      object-fit');
  });

  it("identifiziert aktives und Übergangsbild separat und behält den 5000-ms-Dwell", () => {
    expect(carouselSource).toContain('data-photo-musical-id={musical.id}');
    expect(carouselSource).toContain('data-photo-musical-id={loadedPhoto.key.split(":")[0]}');
    expect(carouselSource.match(/data-photo-musical-id=/g)).toHaveLength(2);
    expect(css).toContain('data-photo-musical-id="dreihaselnuesse"');
    expect(HOME_SHOW_SLIDE_DURATION_MS).toBe(5000);
  });
});
