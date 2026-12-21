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

const show = getMusicalBySlug("burlesque")!;
const blocks = [
  ["Berlin", "BlueMax Theater", "2028-09-08", "2028-10-01"],
  ["München", "Deutsches Theater", "2028-10-04", "2028-10-15"],
  ["Wien", "MuseumsQuartier Halle E", "2028-10-27", "2028-10-29"],
  ["Duisburg", "Theater am Marientor", "2028-11-03", "2028-11-05"],
  ["Bremen", "Metropol Theater", "2028-11-23", "2028-11-25"],
  ["Frankfurt", "myticket Jahrhunderthalle", "2028-12-01", "2028-12-03"],
];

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
    expect(munich.confirmationPending).not.toBe(true);
    expect(munich.priceFrom).toBeUndefined();
    expect(getCityCardProgram(show, "München")[0].label).toContain("Vorverkauf ab Frühjahr 2027");
    const html = renderToStaticMarkup(<TourDates tourDates={[munich]} musicalId="burlesque" hideCityFilter />);
    expect(html).toContain("04.10.2028 – 15.10.2028");
    expect(html).toContain("Vorverkauf ab Frühjahr 2027");
    expect(html).not.toContain('rel="noopener sponsored"');
    expect(html).not.toContain(">Tickets sichern</a>");
  });

  it("verwendet den gelieferten Textlink einschließlich aller unveränderten Partnerkennungen", () => {
    const urls = [show.eventimUrl, show.keyvisualLink, show.awinHeroUrl, show.awinStickyUrl, show.awinBoxUrl, ...show.tourDates!.map(date => date.eventimUrl)];
    for (const value of urls) {
      const url = new URL(value!);
      expect(url.origin + url.pathname).toBe("https://www.awin1.com/awclick.php");
      expect(Object.fromEntries(Array.from(url.searchParams).filter(([key]) => key !== "clickref"))).toEqual({ gid: "492097", mid: "11388", awinaffid: "2865727", linkid: "3694861" });
      expect(url.searchParams.get("clickref")).toMatch(/^burlesque-/);
    }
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
