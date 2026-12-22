import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACTIVE_MUSICAL_IDS, FEATURED_MUSICAL_IDS, createAwinLink, getActiveMusicalsByCity, getAdditionalMusicals, getMusicalBySlug } from "./data";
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

// Gemeinsame offizielle Liste: https://showslot.com/de/musicals-shows/titanic/tickets/
// ShowSlot musical-events API, UUID 37980192-a72b-47d1-90ef-d57fe1418cb0, Seiten 1 und 2.
// Berlins ergänzter cityname-Filter mit erhaltener Kalenderansicht wurde direkt bei Eventim bestätigt:22Berlin-Events.
const cityTicketTargets = [
  { city: "Berlin", startDate: "2028-01-14", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?calendarview=1&cityname=berlin", merchantId: "11388", clickref: "titanic-berlin-dates" },
  { city: "Wien", startDate: "2028-02-18", destination: "https://www.oeticket.com/artist/titanic-die-letzte-nacht-das-musical/?cityname=wien", merchantId: "13859", clickref: "titanic-wien-dates" },
  { city: "Frankfurt", startDate: "2028-02-25", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=frankfurt", merchantId: "11388", clickref: "titanic-frankfurt-dates" },
  { city: "Köln", startDate: "2028-03-03", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=k%C3%B6ln", merchantId: "11388", clickref: "titanic-koeln-dates" },
  { city: "Bremen", startDate: "2028-03-10", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=bremen", merchantId: "11388", clickref: "titanic-bremen-dates" },
  { city: "Dresden", startDate: "2028-03-14", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=dresden", merchantId: "11388", clickref: "titanic-dresden-dates" },
  { city: "Duisburg", startDate: "2028-03-17", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=duisburg", merchantId: "11388", clickref: "titanic-duisburg-dates" },
  { city: "Hannover", startDate: "2028-03-26", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=hannover", merchantId: "11388", clickref: "titanic-hannover-dates" },
  { city: "Bochum", startDate: "2028-04-04", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=bochum", merchantId: "11388", clickref: "titanic-bochum-dates" },
  { city: "Hamburg", startDate: "2028-04-07", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=hamburg", merchantId: "11388", clickref: "titanic-hamburg-dates" },
  { city: "Düsseldorf", startDate: "2028-04-15", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=d%C3%BCsseldorf", merchantId: "11388", clickref: "titanic-duesseldorf-dates" },
  { city: "Nürnberg", startDate: "2028-04-21", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=n%C3%BCrnberg", merchantId: "11388", clickref: "titanic-nuernberg-dates" },
  { city: "Kiel", startDate: "2028-05-04", destination: "https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=kiel", merchantId: "11388", clickref: "titanic-kiel-dates" },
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

  it("verwendet in den fünf allgemeinen Feldern ausschließlich den freigegebenen Eventim-Textlink mit eigenen Clickrefs", () => {
    const item = show();
    for (const [value, clickref] of [
      [item.eventimUrl, "titanic-ticket"],
      [item.keyvisualLink, "titanic-keyvisual"],
      [item.awinHeroUrl, "titanic-hero"],
      [item.awinStickyUrl, "titanic-sticky"],
      [item.awinBoxUrl, "titanic-box"],
    ]) {
      const url = new URL(value!);
      expect(url.origin + url.pathname).toBe("https://www.awin1.com/awclick.php");
      expect(Array.from(url.searchParams)).toHaveLength(5);
      expect(Object.fromEntries(Array.from(url.searchParams).filter(([key]) => key !== "clickref"))).toEqual({ gid: "492097", mid: "11388", awinaffid: "2865727", linkid: "3910536" });
      expect(url.searchParams.getAll("clickref")).toEqual([clickref]);
    }
  });

  it("belegt genau alle dreizehn Gastspiele mit unterschiedlichen Stadtlinks und bestehenden Clickrefs", () => {
    expect(cityTicketTargets.map(({ city, startDate }) => [city, startDate])).toEqual(blocks.map(([city, , startDate]) => [city, startDate]));
    expect(new Set(show().tourDates!.map(date => date.eventimUrl)).size).toBe(13);
    expect(new Set(cityTicketTargets.map(target => target.clickref)).size).toBe(13);
    expect(cityTicketTargets.filter(target => target.merchantId === "11388")).toHaveLength(12);
    expect(cityTicketTargets.filter(target => target.merchantId === "13859").map(target => target.city)).toEqual(["Wien"]);
  });

  it.each(cityTicketTargets)("verlinkt $city ($startDate) exakt zum offiziellen Ziel mit eigenem Publisher/Programm und ohne Doppeltracking", ({ city, startDate, destination, merchantId, clickref }) => {
    const date = show().tourDates!.find(date => date.city === city && date.startDate === startDate)!;
    expect(date).toBeDefined();
    expect(date.eventimUrl).toBe(`https://www.awin1.com/cread.php?awinmid=${merchantId}&awinaffid=2865727&ued=${encodeURIComponent(destination)}&clickref=${clickref}`);
    const url = new URL(date.eventimUrl);
    expect(url.origin + url.pathname).toBe("https://www.awin1.com/cread.php");
    expect(Array.from(url.searchParams.keys()).sort()).toEqual(["awinaffid", "awinmid", "clickref", "ued"]);
    expect(Object.fromEntries(url.searchParams)).toEqual({ awinmid: merchantId, awinaffid: "2865727", ued: destination, clickref });
    const target = new URL(url.searchParams.get("ued")!);
    expect(target.origin).toBe(city === "Wien" ? "https://www.oeticket.com" : "https://www.eventim.de");
    expect(target.pathname).toBe("/artist/titanic-die-letzte-nacht-das-musical/");
    expect(Array.from(target.searchParams.keys())).toEqual(city === "Berlin" ? ["calendarview", "cityname"] : ["cityname"]);
    expect(target.searchParams.get("cityname")).toBe(city.toLocaleLowerCase("de-DE"));
    if (city === "Berlin") expect(target.searchParams.get("calendarview")).toBe("1");
    expect(target.hash).toBe("");
    expect(destination).not.toMatch(/affiliate|utm_|awin1\.com|awinaffid|clickref|[?&]ued=/i);
    expect(createAwinLink(date.eventimUrl)).toBe(date.eventimUrl);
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

  it("behält für alle dreizehn Event-Schemas die kanonische Detailseite statt Affiliate- oder Shop-URLs", () => {
    const canonicalUrl = "https://welovemusicals.com/musical/titanic";
    const events = getMusicalEventSchemas(show(), { today: "2026-12-22", priceFrom: show().priceFrom }) as any[];
    expect(events).toHaveLength(13);
    for (const { city, startDate } of cityTicketTargets) {
      const event = events.find(item => item.location.address.addressLocality === city && item.startDate === startDate);
      expect(event).toBeDefined();
      expect(event.mainEntityOfPage).toEqual({ "@id": canonicalUrl });
      expect(event.offers.url).toBe(canonicalUrl);
      expect(event["@id"]).toMatch(new RegExp(`^${canonicalUrl}#event-[a-z]+-${startDate}$`));
      expect(JSON.stringify(event)).not.toMatch(/awin1\.com|eventim\.de|oeticket\.com|awinaffid|clickref|utm_/i);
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
