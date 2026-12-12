import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const city = readFileSync(new URL("./CityDetail.tsx", import.meta.url), "utf8");
const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const prerender = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");

describe("Stadtseiten – Übersicht vor Teasern und weißer Zurückpfeil", () => {
  it("verkürzt nur den äußeren Abstand zur Übersicht und erhält innere Box- und Rasterabstände", () => {
    expect(city).toContain('className="relative z-10 container pb-6 pt-32"');
    expect(city).toContain('id="programm" className="pt-6 pb-12 md:pt-8 md:pb-16 scroll-mt-24"');
    expect(city).toContain('className="mb-8 rounded-sm border border-gold/20 bg-card/50 p-5 md:p-6"');
    expect(city).toContain('className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"');
  });

  it("verwendet dieselbe Übersichtauswahl in React und statischem Stadtseiten-HTML", () => {
    expect(city).toContain("getCityProgramOverview(city.name, cityMusicals)");
    expect(prerender).toContain("getCityProgramOverview(city.name, cityMusicals)");
    expect(city).not.toContain("getUpcomingCityProgram");
    expect(prerender).not.toContain("getUpcomingCityProgram");
    expect(city).toContain("{entry.label} · {entry.venue}");
    expect(prerender).toContain("escapeHtml(entry.label)");
    expect(prerender).toContain("getCityCardProgram(musical, city.name)");
    expect(prerender).toContain('<ul aria-label="Spieltermine in ${escapeHtml(city.name)}">');
  });

  it("zeigt den zusätzlichen Kasten ausschließlich vor den Show-Teasern", () => {
    expect(city).toContain("{cityProgram.length > 0 && (");
    expect(city.indexOf('data-testid="city-program-overview"')).toBeLessThan(city.indexOf("{cityMusicals.length > 0 ? ("));
    expect((city.match(/data-testid="city-program-overview"/g) ?? []).length).toBe(1);
    expect(prerender).toContain('${programContent}<section><h2>Aktuelle Musicals in');
    expect(city).toContain("locationCity={city.name}");
  });

  it("verwendet exakt denselben weißen transparenten Zurückbutton wie die Musical-Detailseite", () => {
    const pattern = /className="([^"]+)"\s+aria-label="Zurück zur Übersicht"/;
    const cityClasses = city.match(pattern)?.[1];
    const detailClasses = detail.match(pattern)?.[1];
    expect(cityClasses).toBeDefined();
    expect(cityClasses).toBe(detailClasses);
    expect(cityClasses).toContain("border-white/45 bg-transparent text-white");
    expect(cityClasses).not.toMatch(/shadow|backdrop|bg-black/);
    expect(city).toContain('<ChevronLeft className="h-6 w-6 md:h-8 md:w-8" aria-hidden="true" />');
    expect(city).toContain('data-testid="city-back-control"');
    expect(city).toContain('href="/"');
  });
});
