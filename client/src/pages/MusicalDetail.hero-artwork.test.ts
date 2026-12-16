import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./MusicalDetail.hero-artwork.css", import.meta.url), "utf8");
const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const rules: Array<{ selector: string; values: Record<string, string> }> = [];
parse(css).walkRules(rule => {
  const values: Record<string, string> = {};
  rule.walkDecls(declaration => { values[declaration.prop] = declaration.value; });
  rules.push({ selector: rule.selector, values });
});

describe("Artwork-Farben nur in Eiskönigin- und Aschenbrödel-Detailheadern", () => {
  it("verwendet klares Eisblau und warmes Artwork-Rot nur innerhalb der Detail-Fotoflächen", () => {
    expect(rules).toEqual([
      { selector: '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="eiskoenigin"] .musical-detail-hero', values: { "--musical-hero-color": "#1178CA", "--musical-hero-deep": "#0758A8" } },
      { selector: '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="dreihaselnuesse"] .musical-detail-hero', values: { "--musical-hero-color": "#BE2543", "--musical-hero-deep": "#8F1634" } },
    ]);
    expect(detail).toContain('import "./MusicalDetail.hero-artwork.css";');
  });

  it("behält Foto, Abmessungen, weichen Verlauf und neutrale Content-Unterkante bei", () => {
    expect(css).not.toMatch(/\b(?:height|width|padding|margin|filter|object-fit|object-position|background|animation|transition)\s*:/);
    expect(css).not.toContain("--musical-color:");
    expect(css).not.toContain("--musical-color-deep:");
    expect(css).not.toContain("!important");
    expect(detail).toContain('<div data-testid="musical-hero-overlay" className="absolute inset-0 musical-hero-overlay" />');
  });
});
