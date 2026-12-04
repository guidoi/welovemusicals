import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { musicals, type Musical } from "./data";
import { applyPriceSaleOverrides, type PriceSaleOverride } from "./price-sale-overrides";
import { getMusicalSeo } from "./musical-seo";
import { getMusicalFaqSchema } from "./faq-schema";
import { getMusicalEventSchemas } from "./event-schema";
import { getTravelcircusOffer } from "./travelcircus-offers";
import { parseGoogleSheetPriceCsv } from "../../../server/googleSheetPriceSource";
import { applySeoTemplate, createMusicalPages } from "../../../scripts/prerender-seo-routes";

// Historical report values from 01.12.2026, explicitly test fixtures only.
// These are not current public prices, a live-price approval or a catalog update.
const historicalCases = [
  {
    id: "wir-sind-am-leben", oldPrice: "30,49", sheetPrice: "29,99",
    description: "WIR SIND AM LEBEN – Das Berlin Musical. Tickets ab 30,49 €.",
    seoTitle: "WIR SIND AM LEBEN – Das Berlin Musical | Tickets ab 30,49 €",
    seoDescription: "WIR SIND AM LEBEN – Familie, Freiheit und die 90er in Berlin.",
    answer: "Tickets sind ab 30,49 € erhältlich.",
  },
  {
    id: "salon-rosie", oldPrice: "68,49", sheetPrice: "65,99",
    description: "SALON ROSIE – Zwei Frauen an der Kippe. Tickets ab 68,49 €.",
    seoTitle: "SALON ROSIE – Das Musical Berlin 2026 | Tickets ab 68,49 €",
    seoDescription: "SALON ROSIE mit Steffi Irmen und Kathi Damerow in Berlin.",
    answer: "Tickets sind ab 68,49 € erhältlich.",
  },
  {
    id: "eiskoenigin", oldPrice: "39,99", sheetPrice: "59,99",
    description: "Disneys DIE EISKÖNIGIN – Das Musical im Stage Apollo Theater Stuttgart. Tickets ab 39,99 €.",
    seoTitle: "Disneys Die Eiskönigin Musical Stuttgart 2026/2027 | Tickets & Infos",
    seoDescription: "Disneys DIE EISKÖNIGIN – Das Musical im Stage Apollo Theater Stuttgart. Tickets ab 39,99 €.",
    answer: "Tickets sind ab 39,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum.",
  },
  {
    id: "ziz", oldPrice: "44,79", sheetPrice: "44,99",
    description: "ZURÜCK IN DIE ZUKUNFT – Das Musical im Stage Operettenhaus Hamburg. Tickets ab 44,79 €.",
    seoTitle: "ZURÜCK IN DIE ZUKUNFT – Das Musical Hamburg 2026 | Tickets & Infos",
    seoDescription: "ZURÜCK IN DIE ZUKUNFT – Das Musical im Stage Operettenhaus Hamburg. Tickets ab 44,79 €.",
    answer: "Tickets sind ab 44,79 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum.",
  },
  {
    id: "moulinrouge", oldPrice: "59,90", sheetPrice: "59,99",
    description: "MOULIN ROUGE! – Liebe, Leidenschaft und 75 unvergessliche Songs in Hamburg.",
    seoTitle: "Moulin Rouge! Das Musical Tickets – Hamburg & Köln | We Love Musicals",
    seoDescription: "Moulin Rouge! Das Musical. Tickets ab 59,99 € über ATG Tickets!",
    answer: "Tickets sind ab 59,90 EUR erhältlich.",
  },
];

const csvHeader = "musical_id,Preis ab,Sale aktiv,Sale-Text,Sale-Hinweis,Gültig ab,Gültig bis,Ticketlink";
const historicalOverrides = parseGoogleSheetPriceCsv([
  csvHeader,
  ...historicalCases.map(({ id, sheetPrice }) => `${id},"${sheetPrice}",Nein,,,,,https://untrusted.example/ignored`),
].join("\n"));

function historicalMusical(testCase: typeof historicalCases[number]): Musical {
  const editorial = musicals.find((musical) => musical.id === testCase.id);
  if (!editorial) throw new Error(`Missing catalog fixture ${testCase.id}`);
  return {
    ...structuredClone(editorial),
    priceFrom: testCase.oldPrice,
    description: testCase.description,
    seoTitle: testCase.seoTitle,
    seoDescription: testCase.seoDescription,
    showFacts: [{ label: "Tickets ab", value: `${testCase.oldPrice} €` }],
    faqItems: [
      { question: "Wie viel kosten die Tickets?", answer: testCase.answer },
      { question: "In welcher Sprache?", answer: "Auf Deutsch." },
    ],
  };
}

const historicalMusicals = historicalCases.map(historicalMusical);
const replaceCurrency = (text: string, price: string) => text.replace(/\d+(?:,\d{1,2})?\s?(?:€|EUR)/g, `${price} €`);
const fixtureShell = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function override(musicalId: string, fields: Partial<PriceSaleOverride> = {}): PriceSaleOverride {
  return {
    musicalId, priceFrom: "42,42", saleEnabled: false, saleLabel: null,
    saleDiscount: null, saleNote: null, saleStartsAt: null, saleEndsAt: null,
    ...fields,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-01T12:00:00Z"));
  // Every tested path is local. Unexpected external requests must fail the test.
  vi.stubGlobal("fetch", vi.fn(() => { throw new Error("Unexpected network request in price regression"); }));
});
afterEach(() => {
  expect(globalThis.fetch).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("shared price/sale preparation – historical D1–D5 regression fixtures", () => {
  it.each(historicalCases)("prepares $id without changing the source or unrelated fields", (testCase) => {
    const source = historicalMusical(testCase);
    const original = structuredClone(source);
    const [prepared] = applyPriceSaleOverrides([source], historicalOverrides);
    const expectedPrice = `${testCase.sheetPrice} €`;

    expect(prepared.priceFrom).toBe(testCase.sheetPrice);
    expect(prepared.description).toBe(replaceCurrency(source.description, testCase.sheetPrice));
    expect(prepared.seoTitle).toBe(replaceCurrency(source.seoTitle!, testCase.sheetPrice));
    expect(prepared.seoDescription).toBe(replaceCurrency(source.seoDescription!, testCase.sheetPrice));
    expect(prepared.showFacts![0].value).toBe(expectedPrice);
    expect(prepared.faqItems![0].answer).toBe(replaceCurrency(testCase.answer, testCase.sheetPrice));
    expect(prepared.faqItems![1]).toEqual(source.faqItems![1]);
    expect(JSON.stringify(getMusicalSeo(prepared))).not.toContain(testCase.oldPrice);
    expect(JSON.stringify(getMusicalFaqSchema(prepared))).toContain(expectedPrice);
    expect(JSON.stringify(getMusicalFaqSchema(prepared))).not.toContain(testCase.oldPrice);
    for (const event of getMusicalEventSchemas(prepared, { priceFrom: prepared.priceFrom })) {
      expect(event.description).toBe(prepared.description);
      expect(event.offers).toMatchObject({ price: testCase.sheetPrice.replace(",", "."), priceCurrency: "EUR" });
    }
    for (const field of ["eventimUrl", "ticketCtaUrl", "keyvisualLink", "awinHeroUrl", "awinStickyUrl", "awinBoxUrl", "tourDates", "detailDescription", "storyText"] as const) {
      expect(prepared[field]).toEqual(source[field]);
    }
    expect(source).toEqual(original);
  });

  it("keeps the public PricingContext exports compatible with the pure helper", async () => {
    const context = await import("../contexts/PricingContext");
    expect(context.applyPriceSaleOverrides).toBe(applyPriceSaleOverrides);
  });

  it("returns unoverridden records unchanged and does not invent prices or sales", () => {
    const source = historicalMusicals[0];
    expect(applyPriceSaleOverrides([source], [override("unknown")])[0]).toBe(source);
    expect(applyPriceSaleOverrides([source], [])[0]).toBe(source);
    expect(applyPriceSaleOverrides([], historicalOverrides)).toEqual([]);
  });

  it("preserves replacement scope, currency syntax and editorial package/detail fields", () => {
    const source: Musical = {
      ...historicalMusicals[0],
      description: "Ab 30,49 € / 30,49EUR / 30,49 Euro / 30,49 eur; 2026 und 30%.",
      seoTitle: undefined, seoDescription: undefined,
      detailDescription: "Ticket und Hotel ab 119,00 €.",
      storyText: "Historischer Text: 30,49 €.",
      showFacts: [
        { label: "TICKETS AB", value: "Noch nicht bekannt" },
        { label: "Hotelpaket", value: "119,00 €" },
      ],
      faqItems: [{ question: "Preis?", answer: "Ab 30,49 Euro." }],
    };
    const [prepared] = applyPriceSaleOverrides([source], [override(source.id, { priceFrom: " 29,99 " })]);
    expect(prepared.description).toBe("Ab 29,99 € / 29,99 € / 30,49 Euro / 30,49 eur; 2026 und 30%.");
    expect(prepared.seoTitle).toBeUndefined();
    expect(prepared.seoDescription).toBeUndefined();
    expect(prepared.detailDescription).toBe(source.detailDescription);
    expect(prepared.storyText).toBe(source.storyText);
    expect(prepared.showFacts).toEqual(source.showFacts);
    expect(prepared.faqItems).toEqual(source.faqItems);
  });

  it("preserves sale defaults, trimming, date conversion and last-override-wins behavior", () => {
    const source = historicalMusicals[0];
    const [prepared] = applyPriceSaleOverrides([source], [
      override(source.id),
      override(source.id, {
        priceFrom: " 43,43 ", saleEnabled: true, saleLabel: " ", saleDiscount: " BIS 30% ",
        saleNote: " Hinweis ", saleStartsAt: new Date("2026-11-01T12:00:00Z"), saleEndsAt: "not-a-date",
      }),
    ]);
    expect(prepared.priceFrom).toBe("43,43");
    expect(prepared.sale).toEqual({ label: "SALE", discount: "BIS 30%", note: "Hinweis", validFrom: "2026-11-01", validUntil: undefined });
    expect(applyPriceSaleOverrides([source], [override(source.id, { saleEnabled: true, saleDiscount: " " })])[0].sale).toBeUndefined();
  });
});

describe("real prerender path – SEO + schema + no-JS from the same complete record", () => {
  it.each(historicalCases)("renders all price-bearing output consistently for $id", (testCase) => {
    const source = historicalMusical(testCase);
    const original = structuredClone(source);
    const [prepared] = applyPriceSaleOverrides([source], historicalOverrides);
    const [page] = createMusicalPages([source], historicalOverrides);
    const seo = getMusicalSeo(prepared);
    const html = applySeoTemplate(fixtureShell, page);
    const schemaText = html.match(/<script id="site-schema"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    expect(schemaText).toBeDefined();
    const schema = JSON.parse(schemaText!);
    const graph = schema["@graph"] as Array<Record<string, unknown>>;

    // Both head metadata and its social mirrors must use the prepared SEO.
    expect(html).toContain(`<title>${escapeHtml(seo.title)}</title>`);
    expect(html).toContain(`<meta name="description" content="${escapeHtml(seo.description)}" />`);
    for (const property of ["og:title", "twitter:title"]) {
      expect(html).toContain(`<meta property="${property}" content="${escapeHtml(seo.title)}" />`);
    }
    for (const property of ["og:description", "twitter:description"]) {
      expect(html).toContain(`<meta property="${property}" content="${escapeHtml(seo.description)}" />`);
    }
    expect(graph.find((entry) => entry["@type"] === "WebPage")).toMatchObject({
      name: seo.title, description: seo.description,
      mainEntity: { "@type": "CreativeWork", description: seo.description },
    });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")).toEqual(getMusicalFaqSchema(prepared));
    const events = graph.filter((entry) => entry["@type"] === "MusicEvent");
    expect(events.length).toBeGreaterThan(0);
    expect(events).toEqual(getMusicalEventSchemas(prepared, { priceFrom: prepared.priceFrom }));
    for (const event of events) {
      expect(event.description).toBe(prepared.description);
      expect(event.offers).toMatchObject({ price: testCase.sheetPrice.replace(",", "."), priceCurrency: "EUR", url: seo.canonicalUrl });
    }

    const noJs = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1];
    expect(noJs).toContain(`<strong>Tickets ab:</strong> ${testCase.sheetPrice} €`);
    expect(noJs).toContain(escapeHtml(prepared.description));
    expect(noJs).toContain(escapeHtml(prepared.faqItems![0].answer));
    expect(html).not.toContain(testCase.oldPrice);
    expect(html).not.toContain("untrusted.example");
    // The separately authorized package and affiliate URL stay intact in real no-JS HTML.
    const hotelOffer = getTravelcircusOffer(source.id);
    if (hotelOffer) {
      expect(noJs).toContain(`${hotelOffer.priceFrom} €`);
      expect(noJs).toContain(`ab ${hotelOffer.originalPrice} €`);
      expect(noJs).toContain(escapeHtml(hotelOffer.affiliateUrl));
    }
    expect(source).toEqual(original);
  });

  it("preserves the editorial fallback with empty/missing sheet overrides", () => {
    const source = historicalMusicals[0];
    const [page] = createMusicalPages([source], []);
    expect(page.title).toBe(getMusicalSeo(source).title);
    expect(page.description).toBe(getMusicalSeo(source).description);
    expect(page.contentHtml).toContain(`<strong>Tickets ab:</strong> ${source.priceFrom} €`);
    expect(JSON.stringify(page.schema)).toContain(source.priceFrom);
    const [withoutPrice] = createMusicalPages([{ ...source, priceFrom: undefined }], []);
    expect(withoutPrice.contentHtml).not.toContain("<strong>Tickets ab:</strong>");
    expect(JSON.stringify(withoutPrice.schema)).not.toContain('"@type":"Offer"');
  });

  it("passes the CSV override collection into the same tested page path in the production CLI", () => {
    const script = readFileSync(new URL("../../../scripts/prerender-seo-routes.ts", import.meta.url), "utf8");
    expect(script).toContain("...createMusicalPages(activeMusicals, priceOverrides)");
    expect(script).not.toContain("pricesByMusicalId");
  });
});
