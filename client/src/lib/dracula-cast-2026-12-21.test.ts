import { describe, expect, it } from "vitest";
import { getCityCardProgram } from "./city-card-program";
import { musicals } from "./data";
import { getMusicalEventItemList, getMusicalEventSchemas } from "./event-schema";
import { parseInstagramUrl } from "./instagram";
import {
  getLatestNews,
  getNewsArticles,
  getNewsArticleSchema,
  getNewsBySlug,
  getNewsForMusical,
  NEWS_ARTICLES,
} from "./news";
import tourFixture from "./__fixtures__/dracula-tour-2026-12-21.json";
import originalFixture from "./__fixtures__/dracula-tour-source-2026-11-22.json";

const TODAY = "2026-12-21";
const CAST = ["Thomas Borchert", "Jan Ammann", "Filippo Strocchi"];
const CAST_NEWS_SLUG = "dracula-star-cast-borchert-ammann-strocchi-2027-2028";
const dracula = musicals.find(({ id }) => id === "dracula")!;
const byDateAndCity = (first: { startDate: string; city: string }, second: { startDate: string; city: string }) =>
  first.startDate.localeCompare(second.startDate) || first.city.localeCompare(second.city, "de");

// Nur die vier am22.12. freigegebenen Oeticket-URLs für diesen historischen
// Quellenvergleich zurückführen. Die neuen exakten Ziele schützt oeticket-affiliate.test.
function withHistoricalOeticketUrl<T extends { city: string; startDate: string; eventimUrl: string }>(stop: T): T {
  if (!["Wien|2027-11-23", "Wien|2028-01-27", "Graz|2028-01-21", "Innsbruck|2027-12-10"].includes(`${stop.city}|${stop.startDate}`)) return stop;
  const original = tourFixture.confirmedTourDates.find(date => date.city === stop.city && date.startDate === stop.startDate)!;
  return { ...stop, eventimUrl: original.eventimUrl };
}

function expectAlternatingCast(text: string) {
  for (const name of CAST) expect(text).toContain(name);
  expect(text).toContain("2027/2028");
  expect(text).toMatch(/abwechselnd|wechsel[nt]/i);
}

describe("Dracula – autorisierte Cast- und Touraktualisierung vom 21.12.2026", () => {
  it("nennt alle drei Titelstars ausdrücklich im Kurztext und in der langen Beschreibung", () => {
    expectAlternatingCast(dracula.description);
    expectAlternatingCast(dracula.detailDescription!);
    expect(dracula.description).not.toBe(originalFixture.baseline.dracula.description);
    expect(dracula.detailDescription).not.toBe(originalFixture.baseline.dracula.detailDescription);
    expect(dracula.detailDescription).toMatch(/ausgewählten (?:Terminen|Vorstellungen)/i);
    // Die alte Zwischenüberschrift darf bleiben; die Besetzungsinfo muss im Text stehen.
    expect(dracula.detailHeadline).toBe(originalFixture.baseline.dracula.detailHeadline);
  });

  it("gleicht exakt 20 bestätigte Blöcke samt unveränderten Spielstätten und Ticketlinks mit der neuen Quellfixture ab", () => {
    expect(tourFixture.asOf).toBe(TODAY);
    expect(tourFixture.sources.showslotTickets).toBe("https://showslot.com/de/musicals-shows/dracula/tickets/");
    expect(tourFixture.sources.showslotApiPages).toHaveLength(2);
    expect(tourFixture.confirmedTourDates).toHaveLength(20);
    expect(new Set(tourFixture.confirmedTourDates.map(({ city }) => city)).size).toBe(18);
    for (const [index, url] of tourFixture.sources.showslotApiPages.entries()) {
      const source = new URL(url);
      expect(source.origin).toBe("https://showslot.com");
      expect(source.pathname).toBe("/api/musical-events/");
      expect(source.searchParams.get("seite")).toBe(String(index + 1));
      expect(source.searchParams.get("musicalUuids")).toBe("f496c3ca-cfa6-4c0e-a894-6c90b925d88e");
    }
    const confirmed = dracula.tourDates!.filter(({ confirmationPending }) => !confirmationPending);
    expect(confirmed).toHaveLength(20);
    expect(confirmed.map(withHistoricalOeticketUrl).sort(byDateAndCity))
      .toEqual([...tourFixture.confirmedTourDates].sort(byDateAndCity));
    expect(dracula.tourDates).toHaveLength(20);
    expect(new Set(dracula.tourDates!.map(({ city }) => city)).size).toBe(18);
  });

  it("entfernt nur Innsbrucks unbestätigten Aprilblock und zeigt genau das unveränderte Dezembergastspiel im Stadtprogramm", () => {
    const confirmedDecember = tourFixture.confirmedTourDates.find(({ city }) => city === "Innsbruck")!;
    expect(dracula.tourDates!.filter(({ confirmationPending }) => confirmationPending)).toEqual([]);
    expect(dracula.tourDates!.filter(({ city }) => city === "Innsbruck").map(withHistoricalOeticketUrl)).toEqual([confirmedDecember]);
    const program = getCityCardProgram(dracula, "Innsbruck", TODAY);
    expect(program).toEqual([
      { venue: confirmedDecember.venue, startDate: "2027-12-10", endDate: "2027-12-11", label: "10.12.2027 – 11.12.2027" },
    ]);
    expect(JSON.stringify(program)).not.toMatch(/2027-04|21\.04\.2027|23\.04\.2027|aktuell nicht bestätigt/);
  });

  it("liefert genau die 20 bestätigten Gastspiele als MusicEvent und ItemList, ohne April-Innsbruck oder Einzelcast", () => {
    const options = { today: TODAY, priceFrom: dracula.priceFrom };
    const events = getMusicalEventSchemas(dracula, options);
    expect(events).toHaveLength(20);
    for (const stop of tourFixture.confirmedTourDates) {
      expect(events).toContainEqual(expect.objectContaining({
        "@type": "MusicEvent",
        startDate: stop.startDate,
        endDate: stop.endDate,
        location: expect.objectContaining({
          name: stop.venue,
          address: expect.objectContaining({ addressLocality: stop.city }),
        }),
        performer: { "@type": "PerformingGroup", name: dracula.title },
        offers: expect.objectContaining({
          price: "40.40",
          url: "https://welovemusicals.com/musical/dracula",
        }),
      }));
    }
    expect(events.some(({ startDate }) => startDate === "2027-04-21")).toBe(false);
    expect(JSON.stringify(events)).not.toMatch(/awin1\.com|oeticket\.com|confirmationPending/);
    const list = getMusicalEventItemList(dracula, options);
    expect(list).toMatchObject({
      "@type": "ItemList",
      numberOfItems: 20,
      itemListElement: events.map((event, index) => ({ "@type": "ListItem", position: index + 1, item: event })),
    });
  });

  it("schließt confirmationPending generell aus, nicht nur per hartcodiertem Innsbruckdatum", () => {
    const base = tourFixture.confirmedTourDates[0];
    const musical = {
      ...dracula,
      tourDates: [
        { ...base, city: "Bestätigt", confirmationPending: false },
        { ...base, city: "Unbestätigt", startDate: "2027-10-01", confirmationPending: true },
        { ...base, city: "Vergangen", startDate: "2025-01-01", endDate: "2025-01-02" },
      ],
    };
    const events = getMusicalEventSchemas(musical, { today: TODAY });
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ location: { address: { addressLocality: "Bestätigt" } } });
    expect(getMusicalEventItemList({ ...musical, tourDates: [musical.tourDates[1]] }, { today: TODAY }))
      .toBeUndefined();
  });

  it("ordnet keinen Tourblock einem einzelnen Darsteller zu", () => {
    for (const stop of dracula.tourDates!) {
      expect(Object.keys(stop).sort()).toEqual(["city", "venue", "startDate", "endDate", "eventimUrl"].sort());
      for (const name of CAST) expect(JSON.stringify(stop)).not.toContain(name);
    }
  });
});

describe("Dracula – neue Star-Cast-News", () => {
  it("erhält die echten Veröffentlichungsdaten und stellt die Cast-Meldung auf ausdrücklichen Nutzerwunsch vor Burlesque", () => {
    const article = getNewsBySlug(CAST_NEWS_SLUG);
    expect(article).toBeDefined();
    expect(NEWS_ARTICLES.filter(({ slug }) => slug === CAST_NEWS_SLUG)).toHaveLength(1);
    expect(article).toMatchObject({ slug: CAST_NEWS_SLUG, publishedAt: TODAY, musicalIds: ["dracula"] });
    expect(getNewsArticles().slice(0, 2).map(({ slug }) => slug)).toEqual([CAST_NEWS_SLUG, "burlesque-musical-tour-2028"]);
    expect(getLatestNews(3)).toHaveLength(3);
    expect(getLatestNews(3).slice(0, 2).map(({ slug }) => slug)).toEqual([CAST_NEWS_SLUG, "burlesque-musical-tour-2028"]);
    expect(getNewsForMusical("dracula")[0]?.slug).toBe(CAST_NEWS_SLUG);
    for (const musical of musicals.filter(({ id }) => id !== "dracula")) {
      expect(getNewsForMusical(musical.id).some(({ slug }) => slug === CAST_NEWS_SLUG)).toBe(false);
    }
    expect(getNewsArticleSchema(article!)).toMatchObject({
      datePublished: TODAY,
      mainEntityOfPage: `https://welovemusicals.com/news/${CAST_NEWS_SLUG}`,
      about: [{ "@type": "CreativeWork", name: dracula.title, url: "https://welovemusicals.com/musical/dracula" }],
    });
  });

  it("nennt alle drei Stars, ihre wechselnde Besetzung an ausgewählten Terminen und keine feste Terminzuordnung", () => {
    const article = getNewsBySlug(CAST_NEWS_SLUG)!;
    expect(article).toBeDefined();
    expectAlternatingCast(article.teaser);
    const body = article.body.join("\n\n");
    expectAlternatingCast(body);
    expect(body).toMatch(/ausgewählten (?:Terminen|Vorstellungen)/i);
    // Keine datierte Einzelcast-Liste; die Tourdaten bleiben an der Show verankert.
    expect(body).not.toMatch(/\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\.\d{1,2}\.\d{4}\b/);
    expect(body).not.toMatch(/(?:Borchert|Ammann|Strocchi)\s+(?:spielt|singt|ist zu sehen)\s+(?:am|vom|in\s+(?:Berlin|München|Köln|Wien))/i);
  });

  it("bettet ausschließlich das freigegebene Instagram-Reel DhN9zThBxl6 ein", () => {
    const article = getNewsBySlug(CAST_NEWS_SLUG)!;
    expect(article?.instagram?.url).toBeDefined();
    expect(parseInstagramUrl(article.instagram!.url)).toEqual({
      kind: "reel",
      shortcode: "DhN9zThBxl6",
      url: "https://www.instagram.com/reel/DhN9zThBxl6/",
      embedUrl: "https://www.instagram.com/reel/DhN9zThBxl6/embed/",
    });
  });

  it("behält die drei bisherigen Meldungen mit ihren stabilen URLs, Überschriften, Veröffentlichungen und Showzuordnungen", () => {
    expect(NEWS_ARTICLES.filter(({ slug }) => slug !== CAST_NEWS_SLUG && slug !== "burlesque-musical-tour-2028")
      .map(({ slug, title, publishedAt, musicalIds }) => ({ slug, title, publishedAt, musicalIds })))
      .toEqual([
        { slug: "zurueck-in-die-zukunft-musical-stuttgart-2027", title: "ZURÜCK IN DIE ZUKUNFT kommt 2027 nach Stuttgart", publishedAt: "2026-11-28", musicalIds: ["ziz"] },
        { slug: "der-kleine-lord-musical-tournee-2027-2028", title: "DER KLEINE LORD geht 2027/2028 auf Tour", publishedAt: "2026-11-28", musicalIds: ["der-kleine-lord"] },
        { slug: "dracula-musical-tour-2027-2028-termine", title: "DRACULA – Das Musical: Auch 2027/2028 auf Tour", publishedAt: "2026-11-28", musicalIds: ["dracula"] },
      ]);
  });
});
