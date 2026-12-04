import { describe, expect, it, vi } from "vitest";
import { createGoogleSheetPriceSource, parseCsv, parseGoogleSheetPriceCsv } from "./googleSheetPriceSource";
import { musicals } from "../client/src/lib/data";
import { applyPriceSaleOverrides } from "../client/src/lib/price-sale-overrides";

const header = "musical_id,Preis ab,Sale aktiv,Sale-Text,Sale-Hinweis,Gültig ab,Gültig bis,Ticketlink,Notiz";
const validRow = 'eiskoenigin,"39,99 €",Ja,"BIS 40 %","Ausgewählte Vorstellungen",14.09.2026,21.09.2026,https://example.test/tickets,"redaktionell privat"';

function response(csv: string, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => csv,
  };
}

describe("Google-Sheets-Preisquelle", () => {
  it("parst Google-CSV sicher mit Anführungszeichen und bewahrt nur freigegebene Website-Felder", () => {
    const overrides = parseGoogleSheetPriceCsv(`${header}\n${validRow}`);

    expect(overrides).toEqual([
      {
        musicalId: "eiskoenigin",
        priceFrom: "39,99",
        saleEnabled: true,
        saleLabel: "SALE",
        saleDiscount: "BIS 40 %",
        saleNote: "Ausgewählte Vorstellungen",
        saleStartsAt: "2026-09-14",
        saleEndsAt: "2026-09-21",
      },
    ]);
    expect(JSON.stringify(overrides)).not.toContain("redaktionell privat");
    expect(parseCsv('a,"b,c"\n1,2')).toEqual([["a", "b,c"], ["1", "2"]]);
  });

  it("rekonstruiert unquotierte deutsche Dezimalpreise aus dem veröffentlichten Google-Export", () => {
    const unquotedPriceRow = "mj-musical,56,99,Ja,BIS 20 %,,,30.09.2026,https://www.awin1.com/awclick.php?gid=123,";

    expect(parseGoogleSheetPriceCsv(`${header}\n${unquotedPriceRow}`)).toEqual([
      {
        musicalId: "mj-musical",
        priceFrom: "56,99",
        saleEnabled: true,
        saleLabel: "SALE",
        saleDiscount: "BIS 20 %",
        saleNote: null,
        saleStartsAt: null,
        saleEndsAt: "2026-09-30",
      },
    ]);
  });

  it("ignoriert unbekannte oder ungültige Preise, behält aber valide Preise bei unvollständigen Sales", () => {
    const csv = [
      header,
      "unbekannt,19,99,Nein,,,,,,",
      "mj-musical,ungültig,Nein,,,,,,",
      "tarzan,66,99,Ja,,,,,,",
      "koenig-der-loewen,63,99,Ja,BIS 15 %,Hinweis,21.09.2026,14.09.2026,,",
      "mj-musical,35,Nein,SHOULD NOT LEAK,Private note,,,,",
    ].join("\n");

    expect(parseGoogleSheetPriceCsv(csv)).toEqual([
      {
        musicalId: "tarzan",
        priceFrom: "66,99",
        saleEnabled: false,
        saleLabel: null,
        saleDiscount: null,
        saleNote: null,
        saleStartsAt: null,
        saleEndsAt: null,
      },
      {
        musicalId: "koenig-der-loewen",
        priceFrom: "63,99",
        saleEnabled: false,
        saleLabel: null,
        saleDiscount: null,
        saleNote: null,
        saleStartsAt: null,
        saleEndsAt: null,
      },
      {
        musicalId: "mj-musical",
        priceFrom: "35",
        saleEnabled: false,
        saleLabel: null,
        saleDiscount: null,
        saleNote: null,
        saleStartsAt: null,
        saleEndsAt: null,
      },
    ]);
  });

  it("ignoriert Ticketlinks aus der öffentlichen Exportspalte vollständig", () => {
    const csv = [
      header,
      "mj-musical,56,99,Nein,,,,,https://visit.stage-entertainment.de/click?p=394206&a=3492604&g=26149402,",
      "tarzan,66,99,Nein,,,,,javascript:alert(1),",
      "eiskoenigin,39,99,Nein,,,,,https://untrusted.example/tickets,",
    ].join("\n");

    const overrides = parseGoogleSheetPriceCsv(csv);

    expect(overrides).toHaveLength(3);
    expect(JSON.stringify(overrides)).not.toContain("visit.stage-entertainment.de");
    expect(JSON.stringify(overrides)).not.toContain("untrusted.example");
    expect(JSON.stringify(overrides)).not.toContain("javascript:alert");
  });

  it("übernimmt den aktiven TINA-Datensatz ausschließlich als Preis- und Salewert", () => {
    const overrides = parseGoogleSheetPriceCsv(`${header}\ntina-das-musical,53,99,Nein,,,,,https://untrusted.example/tickets,`);

    expect(overrides).toEqual([
      {
        musicalId: "tina-das-musical",
        priceFrom: "53,99",
        saleEnabled: false,
        saleLabel: null,
        saleDiscount: null,
        saleNote: null,
        saleStartsAt: null,
        saleEndsAt: null,
      },
    ]);
    expect(JSON.stringify(overrides)).not.toContain("untrusted.example");
  });

  it.each(["weihnachten-mit-bibi-tina", "WBT", "wbt"])("kanonisiert den freigegebenen WBT-Preisdatensatz %s ohne Ticketlinks zu übernehmen", (sourceId) => {
    // Synthetischer Testpreis, keine redaktionelle Preisfreigabe oder Sheetänderung.
    const csv = `${header}\n${sourceId},"42,42",Ja,BIS 30 %,BLACK FRIDAY,,30.11.2026,https://untrusted.example/wbt,`;
    expect(parseGoogleSheetPriceCsv(csv)).toEqual([{
      musicalId: "weihnachten-mit-bibi-tina",
      priceFrom: "42,42",
      saleEnabled: true,
      saleLabel: "SALE",
      saleDiscount: "BIS 30 %",
      saleNote: "BLACK FRIDAY",
      saleStartsAt: null,
      saleEndsAt: "2026-11-30",
    }]);
    expect(JSON.stringify(parseGoogleSheetPriceCsv(csv))).not.toContain("untrusted.example");
  });

  it("überschreibt bei WBT-Kürzel und kanonischer ID nur denselben Datensatz, nicht bestehende ID-Zuordnungen", () => {
    const csv = [
      header,
      'weihnachten-mit-bibi-tina,"41,41",Nein,,,,,,',
      'WBT,"42,42",Nein,,,,,,',
      'fackjugoehte,"40,40",Nein,,,,,,',
      'fack-ju-goehte,"40,40",Nein,,,,,,',
      'der-kleine-lord,"40,40",Nein,,,,,,',
    ].join("\n");
    expect(parseGoogleSheetPriceCsv(csv).map(({ musicalId, priceFrom }) => ({ musicalId, priceFrom }))).toEqual([
      { musicalId: "weihnachten-mit-bibi-tina", priceFrom: "42,42" },
      { musicalId: "fackjugoehte", priceFrom: "40,40" },
      { musicalId: "der-kleine-lord", priceFrom: "40,40" },
    ]);
  });

  it("importiert die kanonische DKL-ID direkt und ignoriert auch dort Ticketspalten strikt", () => {
    // Historischer Berichtspreis vom 01.12.2026 als Fixture, kein Livepreisauftrag.
    const csv = `${header}\nder-kleine-lord,"59,99",Nein,,,,,javascript:alert(1),private DKL-Notiz`;

    expect(parseGoogleSheetPriceCsv(csv)).toEqual([{
      musicalId: "der-kleine-lord",
      priceFrom: "59,99",
      saleEnabled: false,
      saleLabel: null,
      saleDiscount: null,
      saleNote: null,
      saleStartsAt: null,
      saleEndsAt: null,
    }]);
  });

  it("reicht eine spätere DKL-Preisänderung vom Test-CSV durch die Preisquelle bis in den vollständigen Datensatz weiter", async () => {
    // Rein synthetische Testpreise; weder Sheet noch Katalog werden geändert.
    let currentTime = 1_000;
    const csvForPrice = (price: string) => `${header}\nder-kleine-lord,"${price}",Nein,,,,,https://untrusted.example/dkl,private`;
    const fetcher = vi.fn()
      .mockResolvedValueOnce(response(csvForPrice("42,42")))
      .mockResolvedValueOnce(response(csvForPrice("43,43")));
    const source = createGoogleSheetPriceSource({
      url: "https://docs.google.com/spreadsheets/d/e/test-fixture/pub?output=csv",
      fetcher,
      now: () => currentTime,
      cacheTtlMs: 1,
    });
    const editorial = musicals.find((musical) => musical.id === "der-kleine-lord")!;
    expect(editorial).toBeDefined();
    const before = structuredClone(editorial);

    const firstOverrides = await source.listOverrides();
    const [first] = applyPriceSaleOverrides([editorial], firstOverrides);
    currentTime += 2;
    const nextOverrides = await source.listOverrides();
    const [next] = applyPriceSaleOverrides([editorial], nextOverrides);

    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(firstOverrides).toHaveLength(1);
    expect(nextOverrides).toHaveLength(1);
    expect(first.priceFrom).toBe("42,42");
    expect(next.priceFrom).toBe("43,43");
    expect(next.id).toBe("der-kleine-lord");
    expect(next.description).toContain("43,43 €");
    expect(next.seoDescription).toContain("43,43 €");
    expect(next.showFacts?.find((fact) => fact.label === "Tickets ab")?.value).toContain("43,43 €");
    expect(next.faqItems?.find((item) => item.question.includes("Preis"))?.answer).toContain("43,43 €");
    expect(next.sale).toBeUndefined();
    for (const field of ["eventimUrl", "ticketCtaUrl", "keyvisualLink", "tourDates"] as const) {
      expect(next[field]).toEqual(editorial[field]);
    }
    expect(JSON.stringify(nextOverrides)).not.toContain("untrusted.example");
    expect(JSON.stringify(nextOverrides)).not.toContain("private");
    expect(editorial).toEqual(before);
  });

  it("erfindet keinen WBT-Einstiegspreis, wenn der Sheetpreis fehlt oder nicht valide ist", () => {
    const csv = [
      header,
      "WBT,,Ja,BIS 30 %,BLACK FRIDAY,,30.11.2026,,",
      "weihnachten-mit-bibi-tina,später,Nein,,,,,,",
    ].join("\n");
    expect(parseGoogleSheetPriceCsv(csv)).toEqual([]);
  });

  it("verwendet den Cache innerhalb des Intervalls und bei einem späteren Quellfehler den Letztstand", async () => {
    let currentTime = 1_000;
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(response(`${header}\n${validRow}`))
      .mockResolvedValueOnce(response("nicht verfügbar", 401));
    const source = createGoogleSheetPriceSource({
      url: "https://docs.google.com/spreadsheets/d/e/public-export/pub?output=csv",
      fetcher,
      now: () => currentTime,
      cacheTtlMs: 600,
    });

    const first = await source.listOverrides();
    currentTime += 300;
    const cached = await source.listOverrides();
    currentTime += 600;
    const fallback = await source.listOverrides();

    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(cached).toEqual(first);
    expect(fallback).toEqual(first);
  });

  it("verwirft einen vollständigen ungültigen Abruf statt einen zuvor sicheren Stand zu überschreiben", async () => {
    let currentTime = 1_000;
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(response(`${header}\n${validRow}`))
      .mockResolvedValueOnce(response(`${header}\nunbekannt,39,99,Nein,,,,,,`));
    const source = createGoogleSheetPriceSource({
      url: "https://docs.google.com/spreadsheets/d/e/public-export/pub?output=csv",
      fetcher,
      now: () => currentTime,
      cacheTtlMs: 1,
    });

    const first = await source.listOverrides();
    currentTime += 2;
    expect(await source.listOverrides()).toEqual(first);
  });
});
