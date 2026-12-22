import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Route, Router } from "wouter";
import { ConsentProvider } from "@/contexts/ConsentContext";
import {
  NEWS_ARTICLES,
  getNewsArticles,
  getNewsMusicals,
  getNewsUrl,
  type NewsArticle,
} from "@/lib/news";
import NewsArticlePage from "./NewsArticle";

// The article page, router, news data and related-news cards remain real.
// Shared page chrome is unrelated to this layout and needs app-wide providers.
vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

const articles = getNewsArticles();
let fixture: NewsArticle | undefined;

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => {
  if (fixture) {
    NEWS_ARTICLES.splice(NEWS_ARTICLES.indexOf(fixture), 1);
    fixture = undefined;
  }
  vi.unstubAllGlobals();
});

const escape = (text: string) => renderToStaticMarkup(<>{text}</>);

function renderArticle(article: NewsArticle) {
  const html = renderToStaticMarkup(
    <ConsentProvider>
      <Router ssrPath={getNewsUrl(article)}>
        <Route path="/news/:slug"><NewsArticlePage /></Route>
      </Router>
    </ConsentProvider>,
  );
  const mainArticle = html.match(/<article\b[^>]*data-testid="news-article"[\s\S]*?<\/article>/)?.[0];
  expect(mainArticle).toBeDefined();
  return { html, mainArticle: mainArticle! };
}

describe("Newsartikel im Editorial-Layout", () => {
  it.each(articles)("behält bei $slug Bild, Text, Quellen und interne Ticketpfade", (article) => {
    const { html, mainArticle } = renderArticle(article);
    expect(mainArticle).toContain("max-w-5xl");
    expect(mainArticle.match(/news-editorial-copy mx-auto max-w-3xl/g)).toHaveLength(2);
    expect(mainArticle).toContain(escape(article.title));
    expect(mainArticle).toContain(escape(article.teaser));
    for (const paragraph of article.body) expect(mainArticle).toContain(escape(paragraph));

    const image = mainArticle.match(/<img\b[^>]*>/)?.[0];
    expect(image).toContain(`src="${escape(article.image)}"`);
    expect(image).toContain(`alt="${escape(article.imageAlt)}"`);
    expect(image).toContain('class="news-editorial-image"');
    expect(image).toContain(`object-position:${article.imagePosition ?? "center"}`);
    expect(mainArticle).not.toMatch(/<time\b|lucide-calendar|aktualisiert am/i);
    const visibleArticleText = mainArticle.replace(/<[^>]*>/g, "");
    expect(visibleArticleText).not.toContain(article.publishedAt);
    if (article.updatedAt) expect(visibleArticleText).not.toContain(article.updatedAt);

    if (article.sourceName) {
      const source = mainArticle.match(/<p\b[^>]*>\s*Quelle:[\s\S]*?<\/p>/)?.[0];
      expect(source).toContain(escape(article.sourceName));
      expect(source).not.toContain("<a");
    }
    const ctas = Array.from(mainArticle.matchAll(/<aside\b[^>]*data-testid="news-ticket-cta"[\s\S]*?<\/aside>/g));
    const shows = getNewsMusicals(article);
    expect(ctas).toHaveLength(shows.length);
    shows.forEach((show, index) => {
      expect(ctas[index][0]).toContain(`href="/musical/${show.slug}"`);
      expect(ctas[index][0]).toContain("Termine &amp; Tickets");
    });
    expect(mainArticle).toContain('href="/news"');
    expect(html).toContain('data-testid="news-more-section"');
    for (const other of articles.filter((item) => item.slug !== article.slug).slice(0, 3)) {
      expect(html).toContain(`href="${getNewsUrl(other)}"`);
    }
  });

  it("zeigt einen optionalen Credit als Text unter dem Foto und übernimmt den Bildfokus", () => {
    const creditedArticle: NewsArticle = {
      ...articles[0],
      slug: "editorial-credit-test",
      imageCredit: "Foto: Bühne & Ensemble",
      imagePosition: "38% 24%",
    };
    fixture = creditedArticle;
    NEWS_ARTICLES.unshift(fixture);
    const { mainArticle } = renderArticle(fixture);
    const figure = mainArticle.match(/<figure\b[\s\S]*?<\/figure>/)?.[0];
    expect(figure).toMatch(/<img\b[^>]*object-position:38% 24%[^>]*\/>[\s\S]*<figcaption\b/);
    const caption = figure?.match(/<figcaption\b[\s\S]*?<\/figcaption>/)?.[0];
    expect(caption).toContain("Foto: Bühne &amp; Ensemble");
    expect(caption).not.toContain("<a");
  });

  it("rendert ohne Credit keine leere Bildunterschrift und fokussiert mittig", () => {
    const uncreditedArticle: NewsArticle = {
      ...articles[0],
      slug: "editorial-no-credit-test",
      imageCredit: undefined,
      imagePosition: undefined,
    };
    fixture = uncreditedArticle;
    NEWS_ARTICLES.unshift(fixture);
    const { mainArticle } = renderArticle(fixture);
    expect(mainArticle.match(/<figure\b[\s\S]*?<\/figure>/)?.[0]).not.toContain("<figcaption");
    expect(mainArticle).toContain("object-position:center");
  });

  it("begrenzt das mobile Foto und zeigt es ab Desktop unverzerrt in 16:9 ohne Rahmen oder Overlay", () => {
    const css = readFileSync(new URL("./NewsArticle.editorial.css", import.meta.url), "utf8");
    const selectors = Array.from(css.matchAll(/^[\t ]*([^@{}\s][^{}\n]*)\s*\{/gm), (match) => match[1].trim());
    expect(selectors.length).toBeGreaterThan(0);
    expect(selectors.every((selector) => selector.startsWith(".news-editorial-"))).toBe(true);
    expect(css).toMatch(/height:\s*clamp\(/);
    expect(css).toMatch(/max-height:\s*55svh/);
    expect(css).toMatch(/border-radius:\s*24px/);
    expect(css).toMatch(/object-fit:\s*cover/);
    expect(css).toMatch(/@media\s*\(min-width:\s*768px\)[\s\S]*height:\s*auto;[\s\S]*max-height:\s*none;[\s\S]*aspect-ratio:\s*16\s*\/\s*9/);
    expect(css).not.toMatch(/(?:^|[;{])\s*(?:border|filter|background|box-shadow|transform)\s*:/m);
    expect(css).not.toMatch(/::before|::after/);
    for (const article of articles) {
      const { mainArticle } = renderArticle(article);
      const figure = mainArticle.match(/<figure\b[\s\S]*?<\/figure>/)?.[0];
      expect(figure).not.toMatch(/\bborder(?:\s|-)|<h[1-6]\b|<div\b|<span\b/);
    }
  });
});
