import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const prerenderSource = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");
const homeFallback = prerenderSource.split("function createHomeContent(): string {")[1]
  .split("function applyHomeStaticFallback")[0];

describe("Startseiten-Hero: kompakter Test vom 07.12.2026", () => {
  it("entfernt nur den sichtbaren Teaser und seine Schlusszeile, nicht Headline oder Zahlen", () => {
    expect(homeSource).not.toContain("HOME_HERO_TEASER");
    expect(homeSource).not.toContain("Licht aus, Magie an!");
    expect(homeSource).toContain("Dein Portal für");
    expect(homeSource).toContain("Musical-Erlebnisse");
    expect(homeSource).toContain("{managedMusicals.length} Musicals");
    expect(homeSource).toContain("Städte</span>");
  });

  it("belässt das bestehende NoJS-SEO-HTML unverändert", () => {
    expect(homeFallback).toContain("<h1>Musicals 2026/2027: Termine, Städte und Tickets</h1>");
    expect(homeFallback).toContain("We Love Musicals bietet aktuelle Musicals und Shows");
    expect(homeFallback).toContain("<h2>Top Musical-Empfehlungen</h2>");
    expect(homeFallback).toContain("<h2>Musical-Städte</h2>");
    expect(homeFallback).not.toContain("Dein nächster großer Musical-Moment");
  });
});
