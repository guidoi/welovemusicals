import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const home = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const mobile = css.match(/\/\* KDL mobil:[\s\S]*?(?=\n\s*@media \(min-width: 768px\))/)?.[0] ?? "";
const selector = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="koenig-der-loewen"] .musical-hero-overlay';
const normalize = (value: string) => value.replace(/\s+/g, " ").trim();

describe("Nutzer 11.12.2026: dezenter KDL-Mobilfade und einheitlicher H1-Zeilenabstand", () => {
  it("gilt ausschließlich unter 768px auf dem KDL-Detailheader, nie auf Home oder andere Shows", () => {
    expect(mobile).toContain("@media (max-width: 767px)");
    expect(mobile).toContain(`${selector} {`);
    expect(mobile.match(/data-musical-id=/g)).toHaveLength(1);
    expect(mobile.match(/data-testid=/g)).toHaveLength(1);
    expect(mobile).not.toContain("home-show-carousel");
    expect(mobile).not.toContain("min-width:");
  });

  it("beginnt später, erreicht kein deckendes Gelb und bewahrt den weichen grauen Abschluss", () => {
    const body = mobile.match(/\.musical-hero-overlay\s*\{([^{}]*)\}/)?.[1] ?? "";
    expect(normalize(body)).toBe("background: linear-gradient( 180deg, transparent 35%, color-mix(in srgb, var(--musical-color) 20%, transparent) 55%, color-mix(in srgb, var(--musical-color) 65%, transparent) 78%, color-mix(in srgb, var(--musical-color) 85%, transparent) calc(100% - var(--hero-content-fade-space)), var(--background) 100% );");
    expect(body).not.toMatch(/\)\s*\d+%,\s*var\(--musical-color\)/);
    expect(body).not.toMatch(/filter|opacity|url\(|height|padding|margin|color\s*:/);
  });

  it("behält Schriftgrößen, Titeltexte und Detail-H1 bei und übernimmt leading-tight in Home", () => {
    const detailH1 = detail.match(/<motion\.h1[\s\S]*?<\/motion\.h1>/)?.[0] ?? "";
    const homeH1 = home.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? "";
    expect(detailH1).toContain("text-3xl md:text-5xl");
    expect(homeH1).toContain("text-3xl md:text-[clamp(3.5rem,5.2vw,6.5rem)]");
    for (const heading of [detailH1, homeH1]) {
      expect(heading).toContain("mb-2 leading-tight");
      expect(heading).toContain("{musical.title}");
      expect(heading).not.toContain("leading-[1.05]");
    }
    expect(mobile).not.toMatch(/h1|line-height|font-size|text-shadow/);
  });

  it("setzt ausschließlich die KDL-Detail-H1 weiß, ohne zusätzliche Schatten oder Fotoabdunklung", () => {
    const headingSelector = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="koenig-der-loewen"] .musical-detail-hero h1';
    expect(css).toContain(`${headingSelector} {\n    color: #FFFFFF;\n  }`);
    expect(css.split(`${headingSelector} {`)).toHaveLength(2);
    const body = css.split(`${headingSelector} {`)[1].split("}")[0];
    expect(body).not.toMatch(/text-shadow|background|filter|font-size|line-height/);
  });
});
