import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { describe, expect, it } from "vitest";

const home = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./Home.first-screen.css", import.meta.url), "utf8");
const stylesheet = parse(css);

function rules(selector: string) {
  const matches: Record<string, string>[] = [];
  stylesheet.walkRules(selector, rule => {
    const values: Record<string, string> = {};
    rule.walkDecls(declaration => { values[declaration.prop] = declaration.value; });
    matches.push(values);
  });
  return matches;
}

describe("Mobiler erster Bildschirm: Bild, Ticker und gut lesbarer Scrollhinweis", () => {
  it("belässt Slider und Top-3-Ticker vor den unveränderten Top-Empfehlungen", () => {
    const wrapper = home.indexOf('data-testid="home-first-screen"');
    const slider = home.indexOf("<HomeShowCarousel");
    const ticker = home.indexOf("<NewsTicker articles={getLatestNews(3)} />");
    const scroll = home.indexOf('data-testid="home-musicals-scroll"');
    const shows = home.indexOf('id="musicals"');
    expect([wrapper, slider, ticker, scroll, shows]).toEqual([wrapper, slider, ticker, scroll, shows].sort((a, b) => a - b));
    expect(home).toContain('href="#top-musicals" aria-label="Musicals entdecken"');
    expect(home).toContain("<span>MUSICALS ENTDECKEN</span>");
    expect(home).toContain('id="top-musicals" className="flex items-center gap-4 mb-3 scroll-mt-24"');
    expect(home.match(/data-testid="home-musicals-scroll"[\s\S]*?<\/a>/)?.[0]).not.toContain("ChevronDown");
    expect(home).toContain('id="musicals" className="pt-12 pb-16 md:pt-14 md:pb-24 scroll-mt-24"');
  });

  it("verwendet eine stabile Mobilhöhe bei wechselnden Browserleisten ohne JavaScript-Viewportkorrektur oder doppelte Headerreserve", () => {
    expect(rules(".home-first-screen")[1]).toMatchObject({ display: "flex", height: "100svh" });
    expect(rules('.home-first-screen > [data-testid="home-show-carousel"]')[0]).toMatchObject({ flex: "1 1 0", "min-height": "0" });
    expect(rules('.home-first-screen > [data-testid="home-show-carousel"] .musical-detail-hero')[0]).toEqual({ height: "calc(100% - 81px)", "min-height": "0" });
    expect(css).not.toContain("100dvh");
    expect(css.indexOf("height: 100svh;")).toBeGreaterThan(css.indexOf("height: 100vh;"));
    expect(css).not.toMatch(/!important/);
    expect(home).not.toMatch(/visualViewport|innerHeight/);
    expect(rules(".home-first-screen__scroll")[1]["min-height"]).toBe("calc(112px + env(safe-area-inset-bottom, 0px))");
  });

  it("hält den Button mit zusätzlicher Safe-Area-Luft vom unteren Browserrand fern", () => {
    expect(rules(".home-first-screen__scroll")[1]).toMatchObject({ "font-size": "16px", "font-weight": "600", gap: "4px", "padding-top": "8px", "padding-bottom": "calc(32px + env(safe-area-inset-bottom, 0px))", "letter-spacing": "0.08em" });
  });

  it("zeigt einen transparenten Goldrahmen mit runden Enden und ausreichendem Textabstand", () => {
    expect(rules(".home-first-screen__scroll > span")[0]).toMatchObject({
      "min-height": "44px", padding: "8px 18px", border: "1px solid var(--color-gold)",
      "border-radius": "9999px", background: "transparent",
    });
    expect(rules(".home-first-screen__scroll:focus-visible > span")[0]).toMatchObject({ outline: "2px solid var(--color-gold)" });
  });

  it("hält Highlights mit dem mobilen Puffer fern und hebt den Button ohne relative Randverschiebung an", () => {
    expect(rules(".home-first-screen")[1]).toMatchObject({ height: "100svh", "margin-bottom": "32px" });
    expect(rules(".home-first-screen__scroll")[1]).toMatchObject({ position: "relative", top: "0" });
    expect(rules(".home-first-screen")[0]).not.toHaveProperty("margin-bottom");
    expect(rules(".home-first-screen__scroll")[0]).not.toHaveProperty("top");
  });

  it("kürzt Home- und Detailfotos oben identisch, ohne Scroll-Zoom oder einen geänderten Farbverlauf", () => {
    const selector = '.home-first-screen > [data-testid="home-show-carousel"] .musical-detail-hero img,\n  [data-testid="musical-detail-page"]:not([data-musical-id="titanic"]) > .musical-detail-hero > .absolute > img';
    expect(rules(selector)[0]).toEqual({ top: "-16px", height: "calc(100% + 16px)" });
    expect(rules('[data-testid="musical-detail-page"]:not([data-musical-id="titanic"]) > .musical-detail-hero > .absolute > img')[0]).toEqual({ position: "relative" });
    expect(css).not.toMatch(/transform:|scale\(|object-position:|background: linear-gradient/);
  });

  it("erzeugt auf Desktop keine neue Box und grenzt alle neuen Höhenregeln strikt auf Mobil ein", () => {
    expect(rules(".home-first-screen")[0]).toEqual({ display: "contents" });
    expect(rules(".home-first-screen__scroll")[0]).toEqual({ display: "none" });
    stylesheet.walkRules(rule => {
      if (rule.parent?.type === "atrule") {
        expect(rule.parent.name).toBe("media");
        expect(rule.parent.params).toBe("(max-width: 767px)");
      }
    });
  });
});
