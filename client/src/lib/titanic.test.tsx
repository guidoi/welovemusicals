import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACTIVE_MUSICAL_IDS, FEATURED_MUSICAL_IDS, getActiveMusicalsByCity, getAdditionalMusicals, getMusicalBySlug } from "./data";
import { getCityCardProgram } from "./city-card-program";
import { getMusicalEventSchemas } from "./event-schema";
import { getMusicalInstagramPosts } from "./musical-instagram";
import { getNewsBySlug } from "./news";
import { getMusicalVisualThemeForeground } from "./musical-visual-theme";
import { getAwinShowCampaign } from "@/components/AwinShowCampaignBanner";

const show = () => getMusicalBySlug("titanic")!;
const blocks = [
  ["Berlin", "BlueMax Theater", "2028-01-14", "2028-02-06", "59,99"],
  ["Wien", "MuseumsQuartier Halle E", "2028-02-18", "2028-02-20", "39,99"],
  ["Frankfurt", "myticket Jahrhunderthalle", "2028-02-25", "2028-02-27", "39,99"],
  ["Köln", "Motorworld", "2028-03-03", "2028-03-05", "59,99"],
  ["Bremen", "Metropol Theater", "2028-03-10", "2028-03-12", "49,99"],
  ["Dresden", "MESSE DRESDEN, HALLE 1", "2028-03-14", "2028-03-15", "39,99"],
  ["Duisburg", "Theater am Marientor", "2028-03-17", "2028-03-19", "39,99"],
  ["Hannover", "Swiss Life Hall", "2028-03-26", "2028-03-27", "39,99"],
  ["Bochum", "RuhrCongress Bochum", "2028-04-04", "2028-04-05", "39,99"],
  ["Hamburg", "Sporthalle Hamburg", "2028-04-07", "2028-04-08", "39,99"],
  ["Düsseldorf", "Capitol Theater", "2028-04-15", "2028-04-17", "39,99"],
  ["Nürnberg", "Meistersingerhalle", "2028-04-21", "2028-04-23", "39,99"],
  ["Kiel", "MERKUR Ostseehalle", "2028-05-04", "2028-05-05", "39,99"],
];

describe("TITANIC – reguläre Show und ausdrücklich gelieferte Reels", () => {
  it("aktiviert Titanic genau einmal, ohne die dreizehn Tops oder den Startslider zu erweitern", () => {
    expect(show()).toBeDefined();
    expect(ACTIVE_MUSICAL_IDS.filter(id => id === "titanic")).toHaveLength(1);
    expect(show().featured).toBe(false);
    expect(FEATURED_MUSICAL_IDS).toHaveLength(13);
    expect(FEATURED_MUSICAL_IDS).not.toContain("titanic");
    expect(FEATURED_MUSICAL_IDS.at(-1)).toBe("burlesque");
    expect(ACTIVE_MUSICAL_IDS).not.toContain("tarzan");
  });

  it("führt Titanic einmal im alphabetisch sortierten weiteren Katalog", () => {
    const additional = getAdditionalMusicals();
    expect(additional.filter(item => item.id === "titanic")).toHaveLength(1);
    const names = additional.map(item => item.title);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "de")));
    expect(show().tags).toHaveLength(3);
  });

  it("übernimmt exakt die dreizehn vollständigen offiziellen Gastspielblöcke mit örtlichen Ab-Preisen", () => {
    expect(show().tourDates?.map(date => [date.city, date.venue, date.startDate, date.endDate, date.priceFrom])).toEqual(blocks);
    expect(show().cities).toEqual(blocks.map(([city]) => city));
    expect(show().tourDates!.every(date => !date.confirmationPending && date.bookingAvailable !== false)).toBe(true);
  });

  it("verwendet in jeder Stadt dieselben Termine wie im Detail und hält alle Stage-Shows vorne", () => {
    for (const [city, venue, startDate, endDate] of blocks) {
      expect(getCityCardProgram(show(), city, "2026-12-22")).toMatchObject([{ venue, startDate, endDate }]);
      const local = getActiveMusicalsByCity(city);
      expect(local).toContainEqual(show());
      const firstOther = local.findIndex(item => item.provider !== "Stage Entertainment");
      expect(local.slice(firstOther).every(item => item.provider !== "Stage Entertainment")).toBe(true);
    }
  });

  it("verwendet ausschließlich den freigegebenen Eventim-Textlink mit eigenen Clickrefs", () => {
    const item = show();
    for (const value of [item.eventimUrl, item.keyvisualLink, item.awinHeroUrl, item.awinStickyUrl, item.awinBoxUrl, ...item.tourDates!.map(date => date.eventimUrl)]) {
      const url = new URL(value!);
      expect(url.origin + url.pathname).toBe("https://www.awin1.com/awclick.php");
      expect(Object.fromEntries(Array.from(url.searchParams).filter(([key]) => key !== "clickref"))).toEqual({ gid: "492097", mid: "11388", awinaffid: "2865727", linkid: "3910536" });
      expect(url.searchParams.get("clickref")).toMatch(/^titanic-/);
    }
  });

  it("erhält native Titanic-Bannergrößen und die gesicherten Originaldateien", () => {
    const campaign = getAwinShowCampaign("titanic")!;
    expect(campaign.creatives.wide).toMatchObject({ creativeId: "4303139", width: 728, height: 90 });
    expect(campaign.creatives.square).toMatchObject({ creativeId: "4303132", width: 300, height: 250 });
    expect(readFileSync("client/public/images/eventim-titanic-4303139.jpg").length).toBe(47937);
    expect(readFileSync("client/public/images/eventim-titanic-4303132.jpg").length).toBe(25890);
  });

  it("zeigt das gelieferte Querkeyvisual vollständig ohne erfundene Szenenfotos", () => {
    expect(show().keyvisualLandscape).toBe(true);
    expect(show().keyvisual).toContain("titanic-keyvisual-landscape.webp");
    expect(show().homepageArtworkImage).toContain("titanic-keyvisual-square.webp");
    expect(show().heroImageFit).toBe("contain");
    expect(show().gallery).toBeUndefined();
    for (const value of [show().keyvisual, show().heroImage, show().homepageArtworkImage]) expect(new URL(value!).search).toBe("");
    expect(getMusicalVisualThemeForeground("titanic")).toBe("#FFFFFF");
  });

  it("weist örtliche Ticketpreise im Event-Schema aus statt überall denselben Einstiegspreis", () => {
    const events = getMusicalEventSchemas(show(), { today: "2026-12-22", priceFrom: show().priceFrom }) as any[];
    expect(events).toHaveLength(13);
    for (const [city, , , , price] of blocks) {
      const event = events.find(item => item.location.address.addressLocality === city);
      expect(event.offers.price).toBe(price.replace(",", "."));
    }
  });

  it("vermischt die neue Marian-Lux-Produktion nicht mit Film oder Broadway-Musical", () => {
    const copy = JSON.stringify(show());
    expect(copy).toContain("Marian Lux");
    expect(copy).toContain("Dominik Hafner");
    expect(copy).not.toMatch(/Yeston|Stone|Céline|Celine|My Heart Will Go On|Broadway/);
  });

  it("ordnet die zwei ausdrücklich gelieferten Reels der richtigen Show zu und erfindet keines für Titanic", () => {
    expect(getMusicalInstagramPosts("dracula").map(post => post.url)).toEqual(["https://www.instagram.com/reel/DhN9zThBxl6/"]);
    expect(getMusicalInstagramPosts("burlesque").map(post => post.url)).toEqual(["https://www.instagram.com/reel/Dgu3OxZxm0u/"]);
    expect(getMusicalInstagramPosts("titanic")).toEqual([]);
    expect(getNewsBySlug("burlesque-musical-tour-2028")!.instagram?.url).toBe("https://www.instagram.com/reel/Dgu3OxZxm0u/");
    expect(getNewsBySlug("dracula-star-cast-borchert-ammann-strocchi-2027-2028")!.instagram?.url).toBe("https://www.instagram.com/reel/DhN9zThBxl6/");
  });
});
