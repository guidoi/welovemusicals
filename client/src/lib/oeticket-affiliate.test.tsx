import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TourDates from "@/components/TourDates";
import {
  AWIN_MERCHANT_ID,
  AWIN_OETICKET_MERCHANT_ID,
  AWIN_PUBLISHER_ID,
  createAwinLink,
  createOeticketAwinLink,
  getMusicalBySlug,
  musicals,
} from "./data";
import {
  getAffiliateOverridePartner,
  getSafeAffiliateTicketLink,
  isSafeAffiliateTicketUrl,
} from "./affiliate-link-safety";
import { getMusicalEventSchemas } from "./event-schema";

// Sieben Sollwerte aus Freigabe00:51 plus Titanic/Wien aus Stadtlink-Auftrag01:03.
// Kein Test ruft die Affiliate- oder Ticketziele auf.
const approvedStops = [
  {
    id: "burlesque", slug: "burlesque", city: "Wien",
    venue: "MuseumsQuartier Halle E", startDate: "2028-10-27", endDate: "2028-10-29",
    destination: "https://www.oeticket.com/noapp/event/burlesque-das-musical-museumsquartier-wien-22402374/",
    clickref: "burlesque-wien-dates",
  },
  {
    id: "dracula", slug: "dracula", city: "Wien",
    venue: "MuseumsQuartier Halle E", startDate: "2027-11-23", endDate: "2027-11-28",
    destination: "https://www.oeticket.com/artist/dracula-das-musical/?cityname=Wien",
    clickref: "dracula-wien-2027-11-23-dates",
  },
  {
    id: "dracula", slug: "dracula", city: "Wien",
    venue: "MuseumsQuartier Halle E", startDate: "2028-01-27", endDate: "2028-01-30",
    destination: "https://www.oeticket.com/artist/dracula-das-musical/?cityname=Wien",
    clickref: "dracula-wien-2028-01-27-dates",
  },
  {
    id: "dracula", slug: "dracula", city: "Graz",
    venue: "Helmut List Halle", startDate: "2028-01-21", endDate: "2028-01-22",
    destination: "https://www.oeticket.com/artist/dracula-das-musical/?cityname=Graz",
    clickref: "dracula-graz-dates",
  },
  {
    id: "dracula", slug: "dracula", city: "Innsbruck",
    venue: "Congress Innsbruck (Dogana)", startDate: "2027-12-10", endDate: "2027-12-11",
    destination: "https://www.oeticket.com/artist/dracula-das-musical/?cityname=Innsbruck",
    clickref: "dracula-innsbruck-dates",
  },
  {
    id: "fackjugoehte", slug: "fack-ju-goehte", city: "Graz",
    venue: "Helmut List Halle", startDate: "2026-12-25", endDate: "2026-12-27",
    destination: "https://www.oeticket.com/artist/fack-ju-goehte-se-mjusicael/?cityname=Graz",
    clickref: "fjg-graz-dates",
  },
  {
    id: "fackjugoehte", slug: "fack-ju-goehte", city: "Wien",
    venue: "Museumsquartier (Halle E)", startDate: "2026-12-29", endDate: "2027-01-03",
    destination: "https://www.oeticket.com/artist/fack-ju-goehte-se-mjusicael/?cityname=Wien",
    clickref: "fjg-wien-dates",
  },
  {
    id: "titanic", slug: "titanic", city: "Wien",
    venue: "MuseumsQuartier Halle E", startDate: "2028-02-18", endDate: "2028-02-20",
    destination: "https://www.oeticket.com/artist/titanic-die-letzte-nacht-das-musical/?cityname=wien",
    clickref: "titanic-wien-dates",
  },
] as const;

type ApprovedStop = typeof approvedStops[number];
const expectedUrl = (stop: Pick<ApprovedStop, "destination" | "clickref">) =>
  `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent(stop.destination)}&clickref=${encodeURIComponent(stop.clickref)}`;
const stopKey = (stop: { city: string; startDate: string }) => `${stop.city}|${stop.startDate}`;
const displayDate = (date: string) => date.split("-").reverse().join(".");

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-22T00:51:00+01:00"));
});
afterEach(() => vi.useRealTimers());

describe("Oeticket-Awin – sieben freigegebene Terminlinks plus Titanic Wien", () => {
  it("trennt Oeticket 13859 von Eventim 11388 und verwendet den eigenen Publisher", () => {
    expect(AWIN_OETICKET_MERCHANT_ID).toBe("13859");
    expect(AWIN_MERCHANT_ID).toBe("11388");
    expect(AWIN_PUBLISHER_ID).toBe("2865727");
    expect(approvedStops).toHaveLength(8);
    expect(approvedStops.filter(stop => stop.id !== "titanic")).toHaveLength(7);
    expect(new Set(approvedStops.map(stop => stop.clickref)).size).toBe(8);
  });

  it("beschränkt das Oeticket-Programm exakt auf die sieben Gastspiele und das neu freigegebene Titanic-Wien-Ziel", () => {
    const actual = musicals.flatMap(show => (show.tourDates ?? []).flatMap(stop => {
      const url = new URL(stop.eventimUrl);
      if (url.hostname !== "www.awin1.com" || url.searchParams.get("awinmid") !== "13859") return [];
      return [`${show.id}|${stopKey(stop)}`];
    }));
    expect(actual.sort()).toEqual(approvedStops.map(stop => `${stop.id}|${stopKey(stop)}`).sort());
  });

  it.each(approvedStops)("speichert $id $city $startDate mit exakten IDs, Ziel und Clickref ohne Fremdtracking", expected => {
    const show = getMusicalBySlug(expected.slug)!;
    expect(show.id).toBe(expected.id);
    const matches = show.tourDates!.filter(stop => stopKey(stop) === stopKey(expected));
    expect(matches).toHaveLength(1);
    const stop = matches[0];
    expect(stop).toMatchObject({
      city: expected.city, venue: expected.venue,
      startDate: expected.startDate, endDate: expected.endDate,
      eventimUrl: expectedUrl(expected),
    });
    expect(stop.bookingAvailable).not.toBe(false);
    expect(stop.confirmationPending).not.toBe(true);
    expect(stop.oeticketUrl).toBeUndefined();
    const outer = new URL(stop.eventimUrl);
    expect(outer.origin + outer.pathname).toBe("https://www.awin1.com/cread.php");
    expect(Array.from(outer.searchParams)).toEqual([
      ["awinmid", "13859"], ["awinaffid", "2865727"],
      ["ued", expected.destination], ["clickref", expected.clickref],
    ]);
    const destination = new URL(outer.searchParams.get("ued")!);
    expect(destination.href).toBe(expected.destination);
    expect(destination.hostname).toBe("www.oeticket.com");
    expect(Array.from(destination.searchParams)).toEqual(
      expected.id === "burlesque" ? [] : [["cityname", expected.id === "titanic" ? "wien" : expected.city]],
    );
    expect(outer.hash).toBe("");
    expect(destination.hash).toBe("");
    expect(stop.eventimUrl).not.toMatch(/P96|J28|affiliate(?:=|%3D)|utm_|awin1\.com.*awin1\.com/i);
  });

  it.each(approvedStops)("wrappt $id $city $startDate statisch und erhält bestehende Awin-URLs bytegleich", expected => {
    const url = expectedUrl(expected);
    expect(createOeticketAwinLink(expected.destination, expected.clickref)).toBe(url);
    // Der gewöhnliche Helper bleibt unverändert: kein zweiter Redirect, keine Normalisierung.
    expect(createAwinLink(url)).toBe(url);
    expect(isSafeAffiliateTicketUrl(url)).toBe(true);
    expect(getSafeAffiliateTicketLink(url)).toEqual({ url, usedFallback: false });
    expect(getSafeAffiliateTicketLink(url, "https://www.eventim.de/")).toEqual({ url, usedFallback: false });
    expect(getAffiliateOverridePartner(url)).toBe("awin");
  });

  it("kodiert den neuen Clickref genau einmal mittels encodeURIComponent", () => {
    const destination = approvedStops[0].destination;
    const clickref = "wien termine & ä/2028?";
    const url = createOeticketAwinLink(destination, clickref);
    expect(url).toBe(`https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent(destination)}&clickref=${encodeURIComponent(clickref)}`);
    expect(new URL(url).searchParams.get("clickref")).toBe(clickref);
  });

  it.each(approvedStops)("rendert $id $city $startDate als echten unveränderten SSR-Ticketanker mit Oeticket-Hinweis", expected => {
    const show = getMusicalBySlug(expected.slug)!;
    const html = renderToStaticMarkup(
      <TourDates tourDates={show.tourDates!} musicalId={show.id} selectedCity={expected.city}
        onTicketClick={() => { throw new Error("SSR darf keinen Affiliate-Klick auslösen"); }} />,
    );
    expect(Array.from(html.matchAll(/data-tour-city="([^"]+)"/g), match => match[1])).toEqual([expected.city]);
    expect(html).toContain(expected.venue);
    const expectedCityStops = approvedStops
      .filter(stop => stop.id === expected.id && stop.city === expected.city)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    const anchors = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>Tickets sichern<\/a>/g));
    expect(anchors.map(anchor => anchor[1])).toEqual(expectedCityStops.map(stop => expectedUrl(stop).replaceAll("&", "&amp;")));
    for (const anchor of anchors) {
      expect(anchor[0]).toContain('target="_blank"');
      expect(anchor[0]).toContain('rel="noopener sponsored"');
    }
    // Auch die zwei Wiener Dracula-Blöcke müssen jeweils den richtigen Clickref erhalten.
    const dateLabel = `${displayDate(expected.startDate)} – ${displayDate(expected.endDate)}`;
    expect(html).toContain(dateLabel);
    const markupFromDate = html.slice(html.indexOf(dateLabel));
    const firstAnchorAfterDate = markupFromDate.match(/<a\b[^>]*\bhref="([^"]*)"[^>]*>Tickets sichern<\/a>/);
    expect(firstAnchorAfterDate?.[1]).toBe(expectedUrl(expected).replaceAll("&", "&amp;"));
    expect(html).toContain("Weiterleitung zu oeticket.com – Affiliate-Links");
    expect(html).not.toContain("Weiterleitung zu eventim.de");
    expect(html).not.toContain("Ticketanbieter – Affiliate-Links");
    expect(html).not.toContain("ohne Affiliate-Tracking");
  });

  it.each(approvedStops)("behält für $id $city $startDate bewusst die interne kanonische offers.url", expected => {
    const show = getMusicalBySlug(expected.slug)!;
    const events = getMusicalEventSchemas(show, { today: "2026-12-22", priceFrom: show.priceFrom });
    const matches = events.filter(event => event.startDate === expected.startDate
      && (event.location as { address: { addressLocality: string } }).address.addressLocality === expected.city);
    expect(matches).toHaveLength(1);
    const canonical = `https://welovemusicals.com/musical/${expected.slug}`;
    expect(matches[0].offers).toMatchObject({ url: canonical });
    expect(matches[0].mainEntityOfPage).toEqual({ "@id": canonical });
    expect((matches[0].offers as { url: string }).url).not.toBe(expectedUrl(expected));
  });

  it.each([
    ["11388", "eventim"], ["138590", "eventim"], ["99999", "eventim"],
  ])("ordnet Programm %s nicht dem Oeticket-Awin-Override zu", (merchantId, expectedPartner) => {
    const url = expectedUrl(approvedStops[0]).replace("awinmid=13859", `awinmid=${merchantId}`);
    expect(getAffiliateOverridePartner(url)).toBe(expectedPartner);
    expect(getAffiliateOverridePartner(url)).not.toBe("awin");
  });

  it("behandelt Eventim 11388 weiterhin als Eventim statt als Oeticket/Awin-Override", () => {
    const burlesque = getMusicalBySlug("burlesque")!;
    const berlin = burlesque.tourDates!.find(stop => stop.city === "Berlin")!;
    expect(new URL(berlin.eventimUrl).searchParams.get("awinmid")).toBe("11388");
    expect(getAffiliateOverridePartner(berlin.eventimUrl)).toBe("eventim");
    expect(getAffiliateOverridePartner(burlesque.eventimUrl)).toBe("eventim");
    expect(createAwinLink(berlin.eventimUrl)).toBe(berlin.eventimUrl);
    expect(getSafeAffiliateTicketLink(berlin.eventimUrl)).toEqual({ url: berlin.eventimUrl, usedFallback: false });
    const html = renderToStaticMarkup(<TourDates tourDates={burlesque.tourDates!} musicalId="burlesque" selectedCity="Berlin" />);
    expect(html).toContain("Weiterleitung zu eventim.de – Affiliate-Links");
    expect(html).not.toContain("Weiterleitung zu oeticket.com");
    expect(getAffiliateOverridePartner(approvedStops[0].destination)).toBe("other");
  });
});
