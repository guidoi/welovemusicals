import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NewsArticle } from "@/lib/news";
import NewsTicker from "./NewsTicker";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

// Vitest nutzt hier den klassischen JSX-Transform statt des Vite-React-Plugins.
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const article = (number: number): NewsArticle => ({
  slug: `ticker-meldung-${number}`,
  title: `Musical-Schlagzeile ${number}`,
  teaser: `Dieser Teaser ${number} gehört nicht in den Ticker.`,
  body: [`Dieser Artikeltext ${number} gehört nur auf die Newsseite.`],
  publishedAt: "2026-12-11",
  musicalIds: [],
  cities: ["Hamburg"],
  image: `https://example.com/ticker-bild-${number}.webp`,
  imageAlt: `Testbild ${number}`,
});

const articles = [article(1), article(2), article(3), article(4), article(5)];
const anchors = (markup: string) => markup.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
const headlineLinks = (markup: string) => anchors(markup).filter((link) => !link.includes("Alle News"));
const classesOf = (tag: string) => tag.match(/class="([^"]*)"/)?.[1] ?? "";

// Tailwind 11 = 2.75rem (44px); auch explizite oder größere Touch-Ziele sind zulässig.
const touchTargetClass = /(?:^|\s)(?:min-h|h)-(?:11|12|14|16|\[(?:44|48|56|64)px\])(?=\s|$)/;

describe("NewsTicker SSR", () => {
  it("rendert bei leerer Artikelliste nichts", () => {
    expect(renderToStaticMarkup(<NewsTicker articles={[]} />)).toBe("");
  });

  it("begrenzt auch eine längere Artikelliste auf die ersten drei Meldungen", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles} />);
    for (const item of articles.slice(0, 3)) expect(markup).toContain(item.title);
    for (const item of articles.slice(3)) expect(markup).not.toContain(item.title);
    expect(markup.match(/<li\b/g)).toHaveLength(3);
    expect(headlineLinks(markup)).toHaveLength(3);
  });

  it("zeigt eine beschriftete Navigation mit drei Schlagzeilen und responsiven Alle-News-Links zur Newsseite", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles.slice(0, 3)} />);
    expect(markup).toMatch(/<nav\b[^>]*aria-label="Backstage-Ticker"/);
    expect(markup).toContain('data-testid="home-news-ticker"');
    expect(markup).toContain("Backstage-Ticker");
    const links = anchors(markup);
    const allNews = links.filter((link) => link.includes("Alle News"));
    expect(allNews).toHaveLength(2);
    expect(allNews.some((link) => /\binline-flex\b.*\blg:hidden\b/.test(classesOf(link)))).toBe(true);
    expect(allNews.some((link) => /(?:^|\s)hidden\s+lg:inline-flex\b/.test(classesOf(link)))).toBe(true);
    const headlines = headlineLinks(markup);
    expect(headlines).toHaveLength(3);
    headlines.forEach((link, index) => {
      expect(link).toContain(articles[index].title);
      expect(link).toContain('href="/news"');
    });
    expect(links.every((link) => link.includes('href="/news"'))).toBe(true);
    expect(markup).not.toContain('href="/news/');
  });

  it("bleibt text-only ohne Fotos, Teaser, Artikeltexte oder große Überschrift", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles.slice(0, 3)} />);
    expect(markup).not.toMatch(/<(?:img|picture|h[1-6])\b/);
    for (const item of articles) {
      expect(markup).not.toContain(item.image);
      expect(markup).not.toContain(item.imageAlt);
      expect(markup).not.toContain(item.teaser);
      for (const paragraph of item.body) expect(markup).not.toContain(paragraph);
    }
  });

  it("bietet mobil horizontales Scroll-Snapping, drei gleichbreite Desktop-Einträge und mindestens 44px hohe Links", () => {
    const markup = renderToStaticMarkup(<NewsTicker articles={articles.slice(0, 3)} />);
    const list = markup.match(/<(?:ol|ul)\b[^>]*>/)?.[0] ?? "";
    const listClasses = classesOf(list);
    expect(listClasses.split(/\s+/)).toContain("overflow-x-auto");
    expect(listClasses.split(/\s+/)).toContain("snap-x");
    const items = markup.match(/<li\b[^>]*>/g) ?? [];
    expect(items).toHaveLength(3);
    for (const item of items) {
      const itemClasses = classesOf(item);
      expect(itemClasses.split(/\s+/)).toContain("snap-start");
      expect(itemClasses.split(/\s+/)).toContain("w-[75vw]");
      expect(itemClasses.split(/\s+/)).toContain("lg:w-0");
      expect(itemClasses.split(/\s+/)).toContain("lg:flex-1");
    }
    expect(markup).toContain("lg:flex-nowrap");
    for (const link of anchors(markup)) expect(classesOf(link)).toMatch(touchTargetClass);
  });
});

describe("NewsTicker ohne automatische Lauf- oder Wechselanimation", () => {
  it("verwendet das explizite Top-3-Limit ohne Timer, Animationskomponenten oder Laufschrift", () => {
    const source = readFileSync(new URL("./NewsTicker.tsx", import.meta.url), "utf8");
    expect(source).toMatch(/articles\.slice\(\s*0\s*,\s*3\s*\)/);
    expect(source).not.toMatch(/\b(?:setInterval|setTimeout|requestAnimationFrame|useEffect|AnimatePresence)\b/);
    expect(source).not.toMatch(/motion\.|<marquee\b|animate-(?:marquee|scroll|ticker)/);
  });
});
