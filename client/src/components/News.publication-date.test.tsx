import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Router } from "wouter";
import NewsTeaserSection, { NewsCard } from "./NewsTeaserSection";
import { getNewsArticles, getNewsArticleSchema, getNewsMusicals, getNewsUrl } from "../lib/news";

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const articles = getNewsArticles();
const dateMarkup = /<time\b|lucide-calendar|aktualisiert am/i;
const render = (children: React.ReactNode) => renderToStaticMarkup(<Router ssrPath="/news">{children}</Router>);

describe("News ohne sichtbares Veröffentlichungsdatum", () => {
  it.each(articles)("zeigt $slug ohne Datumszeile und behält Inhalt, Showlabels und Link", article => {
    const markup = render(<NewsCard article={article} headingLevel="h2" />);
    expect(markup).not.toMatch(dateMarkup);
    expect(markup).not.toContain(article.publishedAt);
    expect(markup).toContain(`href="${getNewsUrl(article)}"`);
    expect(markup).toContain(article.title.replace(/&/g, "&amp;"));
    for (const show of getNewsMusicals(article)) expect(markup).toContain(show.title.replace(/&/g, "&amp;"));
    expect(markup).toContain("Weiterlesen");
  });

  it("verwendet datumsfreie Karten im gemeinsamen Musicaldetail- und Weitere-News-Bereich", () => {
    const markup = render(<NewsTeaserSection articles={articles} heading="News zur Show" testId="musical-news-section" />);
    expect(markup).not.toMatch(dateMarkup);
    expect(markup).toContain('data-testid="musical-news-section"');
    expect(markup).toContain('href="/news"');
    expect((markup.match(/data-testid="news-card"/g) ?? [])).toHaveLength(articles.length);
  });

  it("entfernt nur redaktionelle Datumsanzeige im Newsartikel und vorgerenderten HTML", () => {
    const articleSource = readFileSync(new URL("../pages/NewsArticle.tsx", import.meta.url), "utf8");
    const prerenderSource = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");
    expect(articleSource).not.toMatch(/<time\b|CalendarDays|formatNewsDate|aktualisiert am/);
    expect(prerenderSource).not.toMatch(/<time\b|formatNewsDate/);
    expect(prerenderSource).toContain("getNewsArticleSchema(article)");
    expect(articleSource).toContain("Termine & Tickets");
    expect(articleSource).toContain("article.body.map");
  });

  it("behält veröffentlichte und aktualisierte ISO-Daten für SEO und Sortierung", () => {
    const dates = articles.map(article => article.publishedAt);
    expect(articles.slice(0, 2).map(article => article.slug)).toEqual([
      "dracula-star-cast-borchert-ammann-strocchi-2027-2028", "burlesque-musical-tour-2028",
    ]);
    expect(dates.slice(0, 2)).toEqual(["2026-12-21", "2026-12-22"]);
    expect(dates.slice(2)).toEqual([...dates.slice(2)].sort().reverse());
    for (const article of articles) {
      const schema = getNewsArticleSchema(article);
      expect(schema.datePublished).toBe(article.publishedAt);
      expect(schema.dateModified).toBe(article.updatedAt ?? article.publishedAt);
    }
  });
});
