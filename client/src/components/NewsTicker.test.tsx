import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLatestNews, getNewsUrl, type NewsArticle } from "@/lib/news";
import NewsTicker from "./NewsTicker";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const article = (number: number): NewsArticle => ({
  slug: `ticker-meldung-${number}`,
  title: `Musical-Schlagzeile ${number}`,
  teaser: `Dieser Teaser ${number} gehört nicht in den Ticker.`,
  body: [`Dieser Artikeltext ${number} gehört nur auf die Newsseite.`],
  publishedAt: "2026-12-11",
  musicalIds: [], cities: ["Hamburg"],
  image: `https://example.com/ticker-bild-${number}.webp`, imageAlt: `Testbild ${number}`,
});
const articles = [article(1), article(2), article(3), article(4), article(5)];
const anchors = (markup: string) => markup.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];

 describe("NewsTicker – endlose Top-3-Laufschrift", () => {
  it("rendert ohne Meldungen nichts", () => {
    expect(renderToStaticMarkup(<NewsTicker articles={[]} />)).toBe("");
  });

  it("zeigt nur die ersten drei Meldungen mit einer identischen Wiederholung", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles} />);
    for (const item of articles.slice(0, 3)) {
      expect(markup.split(item.title)).toHaveLength(3);
    }
    for (const item of articles.slice(3)) expect(markup).not.toContain(item.title);
    expect(anchors(markup)).toHaveLength(6);
    const separators = markup.match(/<svg\b[^>]*class="[^"]*news-marquee__separator[^"]*"[^>]*>/g) ?? [];
    expect(separators).toHaveLength(6);
    for (const separator of separators) {
      expect(separator).toContain("lucide-heart");
      expect(separator).toContain('fill="none"');
      expect(separator).toContain('stroke="currentColor"');
      expect(separator).toContain('stroke-width="1.8"');
      expect(separator).toContain('aria-hidden="true"');
    }
    expect(markup).not.toContain("✦");
    expect(markup).not.toContain("news-marquee__star");
  });

  it("verlinkt jede Schlagzeile einschließlich Wiederholung intern auf ihren Artikel", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles} />);
    anchors(markup).forEach((link, index) => {
      const item = articles[index % 3];
      expect(link).toContain(item.title);
      expect(link).toContain(`href="${getNewsUrl(item)}"`);
      expect(link).not.toContain("target=");
    });
  });

  it("versteckt nur die Wiederholung vor assistiver Technik und Tab-Navigation", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles} />);
    expect(markup).toMatch(/<nav\b[^>]*aria-label="Musical-News"/);
    expect(markup).toContain('data-testid="home-news-ticker"');
    expect(markup).toMatch(/class="news-marquee__group" aria-hidden="true"/);
    anchors(markup).forEach((link, index) => {
      if (index >= 3) expect(link).toContain('tabindex="-1"');
      else expect(link).not.toContain("tabindex=");
    });
    // Die sichtbare Wiederholung muss weiterhin mit Maus/Touch anklickbar bleiben.
    expect(markup).not.toContain("inert");
    expect(markup).not.toContain("aria-live");
  });

  it("läuft ohne Pausentaste und bleibt text-only", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles} />);
    expect(markup).not.toContain("<button");
    expect(markup).not.toContain("news-marquee__toggle");
    expect(markup).not.toContain("data-paused");
    expect(markup).not.toContain("lucide-pause");
    expect(markup).not.toContain("lucide-play");
    expect(markup).not.toMatch(/<(?:img|picture|h[1-6])\b/);
    for (const item of articles) {
      expect(markup).not.toContain(item.image);
      expect(markup).not.toContain(item.teaser);
      for (const text of item.body) expect(markup).not.toContain(text);
    }
  });

  it("nutzt die bestehenden aktuellen Top-News ohne neue Texte oder veränderte Reihenfolge", () => {
    const headlines = getLatestNews(3);
    const markup = renderToStaticMarkup(<NewsTicker articles={headlines} />);
    expect(anchors(markup).slice(0, 3).map((link) => headlines.find((item) => link.includes(item.title))?.slug))
      .toEqual(headlines.map((item) => item.slug));
  });

  it("bleibt auch mit nur einer oder zwei Meldungen funktionsfähig", () => {
    for (const count of [1, 2]) {
      const markup = renderToStaticMarkup(<NewsTicker articles={articles.slice(0, count)} />);
      expect(anchors(markup)).toHaveLength(count * 2);
      expect(markup).not.toContain("undefined");
    }
  });

  it("läuft auch bei Hover weiter und erhält Tastaturmodus und reduzierte Bewegung", () => {
    const source = readFileSync(new URL("./NewsTicker.tsx", import.meta.url), "utf8");
    const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
    expect(source).toMatch(/articles\.slice\(0, 3\)/);
    expect(source).not.toMatch(/\b(?:setInterval|setTimeout|requestAnimationFrame)\b|<marquee\b/);
    expect(css).toContain("@keyframes home-news-marquee");
    expect(css).toContain("transform: translateX(-50%)");
    expect(css).not.toContain('.news-marquee[data-paused="true"] .news-marquee__track');
    expect(css).not.toContain(".news-marquee__viewport:hover .news-marquee__track");
    expect(css).not.toContain("news-marquee__toggle");
    expect(css).toContain(".news-marquee__track:has(.news-marquee__link:focus-visible)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(css).toContain("min-height: 44px;");
  });
});
