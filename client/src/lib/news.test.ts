import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getActiveMusicals, musicals } from "./data";
import {
  filterNews,
  getLatestNews,
  getNewsArticles,
  getNewsArticleSchema,
  getNewsBySlug,
  getNewsFilterOptions,
  getNewsForMusical,
  NEWS_ARTICLES,
  type NewsArticle,
} from "./news";
import { createSitemapXml } from "../../../scripts/generate-sitemap";
import { buildSitemap } from "../../../server/sitemap";

const sample = (slug: string, publishedAt: string, musicalIds: string[], cities: string[] = []): NewsArticle => ({
  slug, title: slug, teaser: "t", body: ["b"], publishedAt, musicalIds, cities, image: "x.webp", imageAlt: "x",
});

describe("News-Datenbestand", () => {
  it("hat eindeutige, sprechende Slugs, ISO-Daten und gültige Show-IDs", () => {
    const slugs = NEWS_ARTICLES.map((article) => article.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const activeIds = new Set(getActiveMusicals().map((musical) => musical.id));
    for (const article of NEWS_ARTICLES) {
      expect(article.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(article.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.title.length).toBeGreaterThan(5);
      expect(article.body.length).toBeGreaterThan(0);
      if (article.image.startsWith("/images/news/")) {
        expect(article.image).toMatch(/^\/images\/news\/[a-z0-9-]+\.webp$/);
        expect(existsSync(`client/public${article.image}`)).toBe(true);
      } else {
        expect(article.image).toMatch(/^https:\/\//);
      }
      for (const id of article.musicalIds) expect(activeIds.has(id), `${article.slug}: ${id}`).toBe(true);
      expect(article.musicalIds).not.toContain("tarzan");
    }
  });

  it("sortiert nach Datum absteigend und liefert die drei neuesten", () => {
    const catalog = [sample("a", "2026-01-01", []), sample("b", "2026-03-01", []), sample("c", "2026-02-01", []), sample("d", "2025-12-01", [])];
    expect(getNewsArticles(catalog).map((item) => item.slug)).toEqual(["b", "c", "a", "d"]);
    expect(getLatestNews(3, catalog).map((item) => item.slug)).toEqual(["b", "c", "a"]);
    expect(getNewsBySlug("c", catalog)?.slug).toBe("c");
    expect(getNewsBySlug("nope", catalog)).toBeUndefined();
  });

  it("tauscht Dracula-Star-Cast und Burlesque zentral, ohne andere Meldungen oder Datumsfelder zu verändern", () => {
    const before = JSON.stringify(NEWS_ARTICLES);
    const ordered = getNewsArticles();
    expect(ordered.map(({ slug }) => slug)).toEqual([
      "dracula-star-cast-borchert-ammann-strocchi-2027-2028",
      "burlesque-musical-tour-2028",
      "zurueck-in-die-zukunft-musical-stuttgart-2027",
      "der-kleine-lord-musical-tournee-2027-2028",
      "dracula-musical-tour-2027-2028-termine",
    ]);
    expect(getLatestNews(3)).toEqual(ordered.slice(0, 3));
    expect(ordered[0].publishedAt).toBe("2026-12-21");
    expect(ordered[1].publishedAt).toBe("2026-12-22");
    expect(getNewsArticleSchema(ordered[0]).datePublished).toBe("2026-12-21");
    expect(JSON.stringify(NEWS_ARTICLES)).toBe(before);
  });

  it("lässt spätere neue Meldungen vor dem getauschten Paar und mutiert auch fremde Kataloge nicht", () => {
    const catalog = [sample("neue-meldung", "2027-01-01", []), ...NEWS_ARTICLES];
    const before = [...catalog];
    expect(getNewsArticles(catalog).slice(0, 3).map(({ slug }) => slug)).toEqual([
      "neue-meldung", "dracula-star-cast-borchert-ammann-strocchi-2027-2028", "burlesque-musical-tour-2028",
    ]);
    expect(catalog).toEqual(before);
  });

  it.each(["dracula-star-cast-borchert-ammann-strocchi-2027-2028", "burlesque-musical-tour-2028", "unbekannt"])("erfindet ohne beide Tauschpartner keine Meldung: %s", (slug) => {
    const catalog = NEWS_ARTICLES.filter(article => article.slug === slug);
    expect(getNewsArticles(catalog)).toEqual(catalog);
    expect(getLatestNews(3, catalog)).toEqual(catalog);
  });

  it("zeigt Show-News und fällt sonst auf die neuesten allgemeinen News zurück", () => {
    const catalog = [sample("x", "2026-01-01", ["dracula"]), sample("y", "2026-02-01", ["ziz"])];
    expect(getNewsForMusical("dracula", 3, catalog)).toEqual([catalog[0]]);
    // Nutzerwunsch 28.11.2026: keine fremden News als Ersatz, Bereich entfällt.
    expect(getNewsForMusical("mj", 3, catalog)).toEqual([]);
    expect(getNewsForMusical("mj", 3, [])).toEqual([]);
  });

  it("filtert nach Show und Stadt", () => {
    const catalog = [sample("x", "2026-01-01", ["dracula"], ["Hamburg"]), sample("y", "2026-02-01", ["ziz"], ["Stuttgart", "Hamburg"])];
    expect(filterNews(catalog, { city: "Hamburg" }).length).toBe(2);
    expect(filterNews(catalog, { musicalId: "ziz", city: "Hamburg" }).map((item) => item.slug)).toEqual(["y"]);
    expect(filterNews(catalog, { musicalId: "dracula", city: "Stuttgart" })).toEqual([]);
    const options = getNewsFilterOptions();
    expect(options.cities).toEqual([...options.cities].sort((a, b) => a.localeCompare(b, "de")));
  });

  it("erzeugt NewsArticle-Schema mit Datum, Show und Herausgeber", () => {
    const article = NEWS_ARTICLES[0];
    const schema = getNewsArticleSchema(article) as Record<string, any>;
    expect(schema["@type"]).toBe("NewsArticle");
    expect(schema.datePublished).toBe(article.publishedAt);
    expect(schema.mainEntityOfPage).toBe(`https://welovemusicals.com/news/${article.slug}`);
    expect(schema.publisher.name).toBe("We Love Musicals");
    const show = musicals.find((musical) => musical.id === article.musicalIds[0])!;
    expect(schema.about[0].url).toBe(`https://welovemusicals.com/musical/${show.slug}`);
  });

  it("nimmt /news und alle Meldungen in beide Sitemaps auf", () => {
    for (const xml of [createSitemapXml(), buildSitemap("https://welovemusicals.com")]) {
      expect(xml).toContain("<loc>https://welovemusicals.com/news</loc>");
      for (const article of NEWS_ARTICLES) expect(xml).toContain(`<loc>https://welovemusicals.com/news/${article.slug}</loc>`);
    }
  });
});

describe("News-Einbindung", () => {
  const read = (path: string) => readFileSync(path, "utf8");
  it("registriert /news und /news/:slug als Routen", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain('<Route path={"/news"} component={NewsList} />');
    expect(app).toContain('<Route path={"/news/:slug"} component={NewsArticlePage} />');
  });
  it("zeigt News auf allen Detailseiten nach den Tickets und vor Quotes, die Galerie liegt früher", () => {
    const detail = read("client/src/pages/MusicalDetail.tsx");
    const tickets = detail.indexOf('data-visual-surface="tickets"');
    const news = detail.indexOf('testId="musical-news-section"');
    const quotes = detail.indexOf("<MusicalQuotes");
    const gallery = detail.indexOf("<MusicalGallery");
    expect(tickets).toBeGreaterThan(0);
    expect(news).toBeGreaterThan(tickets);
    expect(news).toBeLessThan(quotes);
    expect(gallery).toBeLessThan(tickets);
    expect(detail).toContain("Neuigkeiten zu ${musical.title}");
    expect(detail).toContain("if (showNews.length === 0) return null;");
    expect(detail).not.toContain("isFallback");
  });
  it("zeigt die drei neuesten Meldungen als Ticker nach dem Hero und vor dem Featured-Block", () => {
    const home = read("client/src/pages/Home.tsx");
    const hero = home.indexOf("<HomeShowCarousel");
    const tops = home.indexOf('id="musicals"');
    const ticker = home.indexOf("<NewsTicker");
    expect(home).toContain('<NewsTicker articles={getLatestNews(3)} />');
    expect(hero).toBeGreaterThanOrEqual(0);
    expect(ticker).toBeGreaterThan(hero);
    expect(tops).toBeGreaterThan(ticker);
    expect(home).toContain('id="musicals" className="pt-12 pb-16 md:pt-14 md:pb-24 scroll-mt-24"');
  });
  it("lässt Links ohne Anker im Header normal navigieren", () => {
    const header = read("client/src/components/Header.tsx");
    expect(header).toContain('if (!href.includes("#")) return;');
  });
  it("zeigt alle News ohne Show-/Städtefilter und verlinkt Quellen nicht", () => {
    const list = read("client/src/pages/NewsList.tsx");
    expect(list).not.toContain('data-testid="news-filter-show"');
    expect(list).not.toContain("news-filter-city");
    expect(list).not.toContain('data-testid="news-filters"');
    expect(list).not.toContain("Filter zurücksetzen");
    expect(list).toContain('{articles.map((article) => (');
    const article = read("client/src/pages/NewsArticle.tsx");
    expect(article).not.toContain("sourceUrl");
    expect(read("client/src/lib/news.ts")).not.toMatch(/sourceUrl:/);
    expect(read("scripts/prerender-seo-routes.ts")).not.toContain("sourceUrl");
  });
  it("zeigt das vorhandene Newsheaderfoto groß wie die Musicalheader und ohne Streckung", () => {
    const list = read("client/src/pages/NewsList.tsx");
    expect(list).toContain('data-testid="news-list-hero"');
    expect(list).toContain('h-[60vh] min-h-[26rem]');
    expect(list).toContain('md:h-[70vh] md:min-h-[32rem]');
    expect(list).toContain('xl:h-[clamp(44rem,46vw,60rem)] xl:max-h-[calc(100svh-5rem-1px)]');
    expect(list).toContain('src={NEWS_LIST_IMAGE} alt="" aria-hidden="true" className="h-full w-full object-cover"');
    expect(list).toContain('{NEWS_LIST_SEO.heading}');
    expect(list).not.toContain('relative h-48 overflow-hidden md:h-64');
  });
  it("zeigt das Newsheaderfoto ohne Abdunklung und mit weniger Abstand zum Inhalt", () => {
    const list = read("client/src/pages/NewsList.tsx");
    const hero = list.slice(list.indexOf('data-testid="news-list-hero"'), list.indexOf('data-testid="news-list-content"'));
    expect(hero).not.toContain("bg-gradient");
    expect(hero).not.toContain("from-black");
    expect(hero).not.toContain("shadow");
    expect(list).toContain('data-testid="news-list-content" className="container pt-6 pb-10 md:pt-8 md:pb-14"');
  });
  it("verbindet den emotionalen News-Einstieg mit Tourterminen ohne den gestrichenen Zusatz", () => {
    const list = read("client/src/pages/NewsList.tsx");
    expect(list).toContain("Neue Shows, große Premieren und Bühnenmomente, die dein Herz berühren – dazu aktuelle Tourtermine. Entdecke, was die Musicalwelt bewegt.");
    expect(list).not.toContain("und wichtige Spielplanänderungen");
    expect(list).toContain('title: withSeoTitleHeart(NEWS_LIST_SEO.title)');
    expect(list).toContain('description: NEWS_LIST_SEO.description');
  });
});
