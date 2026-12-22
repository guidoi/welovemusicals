import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ACTIVE_MUSICAL_IDS, FEATURED_MUSICAL_IDS, getActiveMusicalsByCity, getAdditionalMusicals, getMusicalBySlug } from "./data";
import { getCityCardProgram } from "./city-card-program";
import { getHomeShowPhoto } from "./home-show-carousel";
import { getMusicalEventSchemas } from "./event-schema";
import { getNewsBySlug } from "./news";
import { getMusicalVisualThemeForeground } from "./musical-visual-theme";
import { getAwinShowCampaign } from "@/components/AwinShowCampaignBanner";
import TourDates from "@/components/TourDates";
import MusicalGallery from "@/components/MusicalGallery";
import { getSafeAffiliateTicketLink } from "./affiliate-link-safety";

const show = getMusicalBySlug("burlesque")!;
const blocks = [
  ["Berlin", "BlueMax Theater", "2028-09-08", "2028-10-01"],
  ["München", "Deutsches Theater", "2028-10-04", "2028-10-15"],
  ["Wien", "MuseumsQuartier Halle E", "2028-10-27", "2028-10-29"],
  ["Duisburg", "Theater am Marientor", "2028-11-03", "2028-11-05"],
  ["Bremen", "Metropol Theater", "2028-11-23", "2028-11-25"],
  ["Frankfurt", "myticket Jahrhunderthalle", "2028-12-01", "2028-12-03"],
];

const germanTicketTargets = [
  ["Berlin", "berlin"],
  ["Bremen", "bremen"],
  ["Duisburg", "duisburg"],
  ["Frankfurt", "frankfurt"],
] as const;
const getGermanTicketUrl = (citySlug: string) =>
  `https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&ued=${encodeURIComponent(`https://www.eventim.de/artist/burlesque-das-musical/?cityname=${citySlug}`)}&clickref=burlesque-${citySlug}-dates`;
const viennaDestination = "https://www.oeticket.com/noapp/event/burlesque-das-musical-museumsquartier-wien-22402374/";
const viennaTicketUrl = `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent(viennaDestination)}&clickref=burlesque-wien-dates`;

describe("BURLESQUE – neue Show vom 21.12.2026", () => {
  it("aktiviert die neue Show einmalig als dreizehnten Top ohne alphabetischen Rest-Doppelgänger", () => {
    expect(show).toBeDefined();
    expect(ACTIVE_MUSICAL_IDS.filter(id => id === "burlesque")).toHaveLength(1);
    expect(FEATURED_MUSICAL_IDS.at(-1)).toBe("burlesque");
    expect(FEATURED_MUSICAL_IDS).toHaveLength(13);
    expect(show.featured).toBe(true);
    expect(getAdditionalMusicals().map(item => item.id)).not.toContain("burlesque");
    expect(ACTIVE_MUSICAL_IDS).not.toContain("tarzan");
  });

  it("übernimmt genau die sechs mit Pressemitteilung und ShowSlot abgeglichenen Gastspiele", () => {
    expect(show.tourDates?.map(date => [date.city, date.venue, date.startDate, date.endDate])).toEqual(blocks);
    expect(show.cities).toEqual(blocks.map(([city]) => city));
    expect(show.tags).toHaveLength(3);
  });

  it("verwendet dieselben lokalen Termine auf Stadt- und Detailseiten und erhält Stage zuerst", () => {
    for (const [city, venue, startDate, endDate] of blocks) {
      const program = getCityCardProgram(show, city, "2026-12-22");
      expect(program).toHaveLength(1);
      expect(program[0]).toMatchObject({ venue, startDate, endDate });
      const localShows = getActiveMusicalsByCity(city);
      expect(localShows).toContainEqual(show);
      const firstOther = localShows.findIndex(item => item.provider !== "Stage Entertainment");
      if (firstOther >= 0) expect(localShows.slice(firstOther).every(item => item.provider !== "Stage Entertainment")).toBe(true);
    }
  });

  it("behält München bestätigt, zeigt den angekündigten Vorverkauf und behauptet keine Buchbarkeit", () => {
    const munich = show.tourDates!.find(date => date.city === "München")!;
    expect(munich.bookingAvailable).toBe(false);
    expect(munich.eventimUrl).toBe("https://www.awin1.com/awclick.php?gid=492097&mid=11388&awinaffid=2865727&linkid=3694861&clickref=burlesque-muenchen-dates");
    expect(munich.confirmationPending).not.toBe(true);
    expect(munich.priceFrom).toBeUndefined();
    expect(getCityCardProgram(show, "München")[0].label).toContain("Vorverkauf ab Frühjahr 2027");
    const html = renderToStaticMarkup(<TourDates tourDates={[munich]} musicalId="burlesque" hideCityFilter />);
    expect(html).toContain("04.10.2028 – 15.10.2028");
    expect(html).toContain("Vorverkauf ab Frühjahr 2027");
    expect(html).not.toContain('rel="noopener sponsored"');
    expect(html).not.toContain(">Tickets sichern</a>");
  });

  it.each([
    ["eventimUrl", "burlesque-ticket"],
    ["keyvisualLink", "burlesque-keyvisual"],
    ["awinHeroUrl", "burlesque-hero"],
    ["awinStickyUrl", "burlesque-sticky"],
    ["awinBoxUrl", "burlesque-box"],
  ] as const)("erhält den allgemeinen Textlink %s mit exakten Partnerkennungen und Placement", (field, clickref) => {
    const value = show[field]!;
    expect(value).toBe(`https://www.awin1.com/awclick.php?gid=492097&mid=11388&awinaffid=2865727&linkid=3694861&clickref=${clickref}`);
    const url = new URL(value);
    expect(url.origin + url.pathname).toBe("https://www.awin1.com/awclick.php");
    expect(Array.from(url.searchParams)).toEqual([
      ["gid", "492097"], ["mid", "11388"], ["awinaffid", "2865727"], ["linkid", "3694861"], ["clickref", clickref],
    ]);
    expect(getSafeAffiliateTicketLink(value)).toEqual({ url: value, usedFallback: false });
  });

  it.each(germanTicketTargets)("verwendet für %s ausschließlich das eigene AWIN-Ziel mit passendem cityname", (city, citySlug) => {
    const date = show.tourDates!.find(date => date.city === city)!;
    expect(date.bookingAvailable).not.toBe(false);
    expect(date.eventimUrl).toBe(getGermanTicketUrl(citySlug));
    const url = new URL(date.eventimUrl);
    const destination = `https://www.eventim.de/artist/burlesque-das-musical/?cityname=${citySlug}`;
    expect(url.origin + url.pathname).toBe("https://www.awin1.com/cread.php");
    // Exakte Parameterlisten schließen doppelte/fremde Affiliate- und UTM-Kennungen aus.
    expect(Array.from(url.searchParams)).toEqual([
      ["awinmid", "11388"], ["awinaffid", "2865727"], ["ued", destination], ["clickref", `burlesque-${citySlug}-dates`],
    ]);
    const target = new URL(url.searchParams.get("ued")!);
    expect(target.origin + target.pathname).toBe("https://www.eventim.de/artist/burlesque-das-musical/");
    expect(Array.from(target.searchParams)).toEqual([["cityname", citySlug]]);
    expect(url.hash).toBe("");
    expect(target.hash).toBe("");
    expect(getSafeAffiliateTicketLink(date.eventimUrl)).toEqual({ url: date.eventimUrl, usedFallback: false });
  });

  it("verwendet für Wien das freigegebene Oeticket-Awin-Programm und das unveränderte saubere Eventziel", () => {
    const vienna = show.tourDates!.find(date => date.city === "Wien")!;
    expect(vienna.bookingAvailable).not.toBe(false);
    expect(vienna.eventimUrl).toBe(viennaTicketUrl);
    const url = new URL(vienna.eventimUrl);
    expect(Array.from(url.searchParams)).toEqual([
      ["awinmid", "13859"], ["awinaffid", "2865727"], ["ued", viennaDestination], ["clickref", "burlesque-wien-dates"],
    ]);
    expect(new URL(url.searchParams.get("ued")!).search).toBe("");
    expect(url.hash).toBe("");
    expect(getSafeAffiliateTicketLink(vienna.eventimUrl)).toEqual({ url: viennaTicketUrl, usedFallback: false });
  });

  it.each([
    ...germanTicketTargets.map(([city, slug]) => [city, getGermanTicketUrl(slug)] as const),
    ["Wien", viennaTicketUrl] as const,
  ])("rendert für %s im echten TourDates-SSR unverändert genau das freigegebene Ticketziel", (city, expectedUrl) => {
    const [, venue, startDate, endDate] = blocks.find(([blockCity]) => blockCity === city)!;
    const html = renderToStaticMarkup(
      <TourDates tourDates={show.tourDates!} musicalId="burlesque" selectedCity={city}
        onTicketClick={() => { throw new Error("SSR darf keinen Ticketklick auslösen"); }} />,
    );
    expect(Array.from(html.matchAll(/data-tour-city="([^"]+)"/g), match => match[1])).toEqual([city]);
    expect(html).toContain(venue);
    expect(html).toContain(`${startDate.split("-").reverse().join(".")} – ${endDate.split("-").reverse().join(".")}`);
    const ticketAnchors = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>Tickets sichern<\/a>/g));
    expect(ticketAnchors).toHaveLength(1);
    expect(ticketAnchors[0][1]).toBe(expectedUrl.replaceAll("&", "&amp;"));
    expect(ticketAnchors[0][0]).toContain('target="_blank"');
    expect(ticketAnchors[0][0]).toContain('rel="noopener sponsored"');
  });

  it("übernimmt beide nativen Originalbanner mit exakten Click- und Impression-URLs", () => {
    const campaign = getAwinShowCampaign("burlesque")!;
    expect(campaign.partner).toBe("eventim");
    for (const [format, id, width, height] of [["wide", "3742375", 728, 90], ["square", "4643443", 300, 250]] as const) {
      const creative = campaign.creatives[format];
      expect(creative).toMatchObject({ creativeId: id, width, height });
      expect(creative.clickUrl).toBe(`https://www.awin1.com/cread.php?s=${id}&v=11388&q=492097&r=2865727`);
      expect(creative.impressionUrl).toBe(`https://www.awin1.com/cshow.php?s=${id}&v=11388&q=492097&r=2865727`);
      expect(readFileSync(`client/public${creative.imageUrl}`).length).toBe(id === "3742375" ? 24853 : 32208);
    }
  });

  it("führt elf UK-Fotos in gelieferter Reihenfolge und denselben Fotoheader auf Home und Detail", () => {
    expect(show.gallery).toHaveLength(11);
    expect(show.gallery!.map(image => Number(image.url.match(/top(\d+)\.webp$/)?.[1]))).toEqual([1, 2, 4, 5, 7, 8, 11, 12, 13, 16, 18]);
    for (const image of show.gallery!) {
      expect(image.alt).toContain("UK-Tour 2026");
      expect(new URL(image.url).search).toBe("");
    }
    expect(getHomeShowPhoto(show)).toEqual({ src: show.heroImage, alt: show.heroImageAlt });
    expect(show.heroImage).toBe(show.gallery![0].url);
    expect(show.keyvisualLandscape).toBe(true);
    expect(show.keyvisual).toContain("keyvisual-landscape.webp");
  });

  it("kennzeichnet die abgebildete UK-Produktion sichtbar und nicht nur im Alttext", () => {
    const html = renderToStaticMarkup(<MusicalGallery images={show.gallery!} notice={show.galleryNotice} />);
    expect(html).toContain("Fotos der UK-Tour 2026");
    expect(html).toContain("Neuproduktion 2028 werden von den gezeigten Aufnahmen abweichen");
    expect(html.indexOf("Fotos der UK-Tour 2026")).toBeLessThan(html.indexOf('data-testid="gallery-rail"'));
    expect(getMusicalVisualThemeForeground("burlesque")).toBe("#FFFFFF");
  });

  it("weist im Schema Berlins höheren Einstiegspreis aus und erzeugt kein kaufbares Münchner Angebot", () => {
    const events = getMusicalEventSchemas(show, { today: "2026-12-22", priceFrom: show.priceFrom }) as any[];
    expect(events).toHaveLength(6);
    const byCity = (city: string) => events.find(event => event.location.address.addressLocality === city);
    expect(byCity("Berlin").offers.price).toBe("59.99");
    expect(byCity("München")).not.toHaveProperty("offers");
    for (const city of ["Wien", "Duisburg", "Bremen", "Frankfurt"]) expect(byCity(city).offers.price).toBe("39.99");
  });

  it.each([
    ...germanTicketTargets.map(([city, slug]) => [city, getGermanTicketUrl(slug)] as const),
    ["Wien", viennaTicketUrl] as const,
  ])("erhält für %s trotz direktem Ticketziel die bestehende interne Schema-URL", (city, expectedUrl) => {
    const date = show.tourDates!.find(date => date.city === city)!;
    const events = getMusicalEventSchemas(show, { today: "2026-12-22", priceFrom: show.priceFrom }) as any[];
    const event = events.find(event => event.location.address.addressLocality === city)!;
    expect(date.eventimUrl).toBe(expectedUrl);
    expect(event.offers.url).toBe("https://welovemusicals.com/musical/burlesque");
    expect(event.mainEntityOfPage).toEqual({ "@id": "https://welovemusicals.com/musical/burlesque" });
  });

  it("verknüpft die neue News mit Show und UK-Szenenfoto ohne Christina-Auftritt zu versprechen", () => {
    const article = getNewsBySlug("burlesque-musical-tour-2028")!;
    expect(article.musicalIds).toEqual(["burlesque"]);
    expect(article.cities).toEqual(show.cities);
    expect(article.image).toBe(show.heroImage);
    expect(article.imageCredit).toContain("UK-Tour 2026");
    expect(article.body.join(" ")).toContain("Executive Producerin");
    expect(article.body.join(" ")).toContain("nicht als Darstellerin angekündigt");
    expect(article.body.join(" ")).toContain("Frühjahr 2027");
    expect(article.sourceName).toBe("ShowSlot · Pressemitteilung und Tourinformationen");
  });
});
