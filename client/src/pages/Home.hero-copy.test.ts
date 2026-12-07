import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const prerenderSource = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");
const homeFallback = prerenderSource.split("function createHomeContent(): string {")[1]
  .split("function applyHomeStaticFallback")[0];

describe("Startseiten-Hero: kompakter Test vom 07.12.2026", () => {
  it("zeigt die freigegebene Headline ohne Teaser und behält die Zahlen", () => {
    expect(homeSource).not.toContain("HOME_HERO_TEASER");
    expect(homeSource).not.toContain("Licht aus, Magie an!");
    expect(homeSource).toMatch(/<h1\b[^>]*>\s*Musicals, die dein\{" "\}\s*<span className="gold-gradient">Herz berühren<\/span>\s*<\/h1>/);
    expect(homeSource).toContain("{managedMusicals.length} Musicals");
    expect(homeSource).toContain("Städte</span>");
  });

  it("behält die H2 und zeigt den Entdecken-Satz direkt darunter klein in Gold", () => {
    const topSource = homeSource.split("{/* ===== FEATURED MUSICALS ===== */}")[1]
      .split("{/* ===== PORTAL OVERVIEW ===== */}")[0];
    expect(topSource).toMatch(/<h2\b[^>]*>\s*Top Musical-Empfehlungen\s*<\/h2>\s*<p className="mb-10 text-sm leading-relaxed text-gold md:text-base">\s*Entdecke die schönsten Musicals und finde dein nächstes Highlight\s*<\/p>/);
    expect(topSource.match(/<h2\b/g)).toHaveLength(1);
    expect(topSource).not.toContain("Entdecke Musicals, die dein Herz berühren");
    expect(topSource.match(/<p\b/g)).toHaveLength(1);
  });

  it("belässt das bestehende NoJS-SEO-HTML unverändert", () => {
    expect(homeFallback).toContain("<h1>Musicals 2026/2027: Termine, Städte und Tickets</h1>");
    expect(homeFallback).toContain("We Love Musicals bietet aktuelle Musicals und Shows");
    expect(homeFallback).toContain("<h2>Top Musical-Empfehlungen</h2>");
    expect(homeFallback).toContain("<h2>Musical-Städte</h2>");
    expect(homeFallback).not.toContain("Dein nächster großer Musical-Moment");
  });
});
