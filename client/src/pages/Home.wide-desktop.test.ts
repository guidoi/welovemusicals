import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const wide = css.slice(css.indexOf("/* Wide desktops:"), css.indexOf(".musical-tone-section {", css.indexOf("/* Wide desktops:")));

describe("Erkennbare Fotoheader in breiten Desktopfenstern", () => {
  it("begrenzt die neue Bildhöhe auf große Desktops und die sichtbare Browserhöhe", () => {
    expect(wide).toContain("@media (min-width: 1280px)");
    expect(wide).toContain("height: clamp(44rem, 46vw, 60rem) !important");
    expect(wide).toContain("min-height: 70vh !important");
    expect(wide).toContain("max-height: calc(100svh - 5rem - 1px) !important");
  });

  it("zentriert breite Motive und verwendet denselben Rafiki-Ausschnitt auf Start- und Detailseite", () => {
    expect(wide).toContain("object-position: center center !important");
    expect(wide).not.toContain(':not([data-testid="home-show-carousel"])');
    expect(wide).not.toContain("object-position: center 15% !important");
    expect(wide).toContain('.musical-detail-page[data-musical-id="koenig-der-loewen"] .musical-detail-hero img');
    expect(wide).toContain("object-position: center 60% !important");
    expect(wide).toContain("object-position: right top !important");
    expect(wide).not.toContain("object-fit:");
  });

  it("zeigt Eiskönigins Köpfe oben und Bibis Ensemble unten, identisch in beiden Headern ab Tabletbreite", () => {
    const homeDesktop = wide.slice(wide.indexOf("@media (min-width: 768px)"), wide.indexOf("@media (min-width: 1280px)"));
    expect(homeDesktop).toContain('.musical-detail-page[data-musical-id="eiskoenigin"]');
    expect(homeDesktop).toContain("object-position: center top !important");
    expect(homeDesktop).toContain('.musical-detail-page[data-musical-id="weihnachten-mit-bibi-tina"]');
    expect(homeDesktop).toContain("object-position: center bottom !important");
    expect(homeDesktop).not.toContain('data-testid="home-show-carousel"');
    expect(homeDesktop).not.toContain("object-fit:");
    expect(homeDesktop).not.toContain("height:");
  });

  it("zeigt mehr unverdecktes Motiv und erhält die farbige und graue Unterkante", () => {
    expect(wide.match(/transparent 45%/g)).toHaveLength(3);
    expect(wide).toContain("var(--musical-hero-deep) 15%, transparent) 58%");
    expect(wide).toContain("var(--musical-color) 15%, transparent) 60%");
    expect(wide).toContain("var(--musical-color) 15%, transparent) 70%");
    expect(wide).toContain("var(--musical-color) 92%");
    expect(wide).toContain("var(--background) 100%");
    expect(wide).not.toMatch(/brightness|saturate|contrast|filter:/);
  });
});
