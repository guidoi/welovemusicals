import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./HomeHeroHeightReference.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./HomeHeroHeightReference.css", import.meta.url), "utf8");
const detail = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");

describe("Detailheader mit tatsächlicher Startsliderhöhe", () => {
  it("nutzt dieselben News und denselben Hinweis auch bei direktem Detailaufruf", () => {
    expect(source).toContain('<NewsTicker articles={getLatestNews(3)} />');
    expect(source).toContain('className="home-first-screen__scroll"');
    expect(source).toContain('<span>MUSICALS ENTDECKEN</span>');
    expect(source).toContain('aria-hidden="true" inert');
    expect(detail).toContain("<HomeHeroHeightReference />");
  });

  it("reagiert auf veränderte Foto-Resthöhe statt feste Tickerhöhe vorauszusetzen", () => {
    expect(source).toContain("new ResizeObserver(update)");
    expect(source).toContain("observer.observe(photo)");
    expect(source).toContain("observer.disconnect()");
    expect(source).toContain('detail.style.setProperty("--home-reference-hero-height", `${height}px`)');
    expect(source).toContain('detail.style.removeProperty("--home-reference-hero-height")');
    expect(css).toContain("height: var(--home-reference-hero-height,");
    expect(css).toContain("min-height: 0;");
    expect(css).toContain("calc(100svh - 237px - env(safe-area-inset-bottom, 0px))");
    expect(css).not.toContain("100dvh");
  });

  it("gleicht Tablets an und erhält lange Titel, Ortszeilen und alle Fotos", () => {
    expect(css).toContain("(min-width: 768px) and (max-width: 1279px)");
    expect(css).toContain("height: 70vh;");
    expect(css).toContain("min-height: 32rem;");
    expect(css).toContain("max-height: 100%;");
    expect(css).toContain("overflow-y: auto;");
    expect(css).not.toMatch(/object-fit|object-position|background:|line-clamp/);
    expect(source).not.toMatch(/fetch\(|sessionStorage|localStorage|setTimeout/);
  });
});
