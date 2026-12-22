import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TourDates from "./TourDates";
import type { MusicalTourDate } from "@/lib/data";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-04T12:00:00+01:00"));
});
afterEach(() => vi.useRealTimers());

function date(city: string, eventimUrl: string): MusicalTourDate {
  return { city, venue: "Testtheater", startDate: "2026-12-10", endDate: "2026-12-11", eventimUrl };
}

const eventim = "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&ued=https%3A%2F%2Fwww.eventim.de%2F";
const atg = "https://www.awin1.com/cread.php?awinmid=111888&awinaffid=2865727&ued=https%3A%2F%2Fwww.atgtickets.de%2F";

describe("Touranbieter-Hinweise", () => {
  it("erkennt ATG auch hinter dem vorhandenen Awin-Link", () => {
    const markup = renderToStaticMarkup(<TourDates tourDates={[date("Hamburg", atg)]} />);
    expect(markup).toContain("Weiterleitung zu atgtickets.de – Affiliate-Links");
    expect(markup).not.toContain("Weiterleitung zu eventim.de");
    expect(markup).toContain(`href="${atg.replaceAll("&", "&amp;")}"`);
  });

  it.each([
    ["Graz", "https://www.oeticket.com/artist/test/", "oeticket.com"],
    ["Zürich", "https://www.ticketcorner.ch/artist/test/", "ticketcorner.ch"],
  ])("kennzeichnet %s neben Eventim mit dem eigenen Anbieter", (city, url, label) => {
    const markup = renderToStaticMarkup(<TourDates tourDates={[date("Berlin", eventim), date(city, url)]} />);
    expect(markup).toContain(`Weiterleitung zu eventim.de / ${label} – Affiliate-Links`);
    expect(markup).toContain(`href="${url}"`);
  });

  it("passt den Hinweis an die sichtbare Stadtauswahl an und entfernt Duplikate", () => {
    const tourDates = [date("Berlin", eventim), date("Graz", "https://www.oeticket.com/artist/test/"), date("Wien", "https://www.oeticket.com/artist/test-wien/")];
    const all = renderToStaticMarkup(<TourDates tourDates={tourDates} />);
    expect(all).toContain("Weiterleitung zu eventim.de / oeticket.com – Affiliate-Links");
    const filtered = renderToStaticMarkup(<TourDates tourDates={tourDates} selectedCity="Graz" />);
    expect(filtered).toContain("Weiterleitung zu oeticket.com – Affiliate-Links");
    expect(filtered).not.toContain("Weiterleitung zu eventim.de");
  });

  it("behält Stage-Hinweise und erfindet für unbekannte Hosts keine Ticketmarke", () => {
    const stage = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149402";
    expect(renderToStaticMarkup(<TourDates tourDates={[date("Hamburg", stage)]} />)).toContain("Weiterleitung zu stage-entertainment.de – Affiliate-Links");
    expect(renderToStaticMarkup(<TourDates tourDates={[date("Hamburg", "https://example.com/tickets")]} />)).toContain("Weiterleitung zu Ticketanbieter – Affiliate-Links");
  });

  it("kennzeichnet das freigegebene Oeticket-Awin-Programm auch hinter dem Deeplink korrekt", () => {
    const vienna = `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent("https://www.oeticket.com/noapp/event/burlesque-das-musical-museumsquartier-wien-22402374/")}&clickref=burlesque-wien-dates`;
    const tourDates = [date("Berlin", eventim), date("Wien", vienna)];
    const all = renderToStaticMarkup(<TourDates musicalId="burlesque" tourDates={tourDates} />);
    expect(all).toContain("Weiterleitung zu eventim.de / oeticket.com – Affiliate-Links");
    expect(all).not.toContain("ohne Affiliate-Tracking");
    expect(all).toContain(`href="${vienna.replaceAll("&", "&amp;")}"`);

    const filtered = renderToStaticMarkup(<TourDates musicalId="burlesque" tourDates={tourDates} selectedCity="Wien" />);
    expect(filtered).toContain("Weiterleitung zu oeticket.com – Affiliate-Links");
    expect(filtered).not.toContain("ohne Affiliate-Tracking");
    expect(filtered).not.toContain("Weiterleitung zu eventim.de");

    const berlin = renderToStaticMarkup(<TourDates musicalId="burlesque" tourDates={tourDates} selectedCity="Berlin" />);
    expect(berlin).toContain("Weiterleitung zu eventim.de – Affiliate-Links");
    expect(berlin).not.toContain("ohne Affiliate-Tracking");
  });

  it("erkennt Oeticket13859 showübergreifend, ohne andere Awin-Programme umzubenennen", () => {
    const vienna = `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent("https://www.oeticket.com/artist/test/?cityname=Wien")}`;
    for (const musicalId of ["burlesque", "dracula", "fackjugoehte"]) {
      const url = vienna;
      const markup = renderToStaticMarkup(<TourDates musicalId={musicalId} tourDates={[date("Wien", url)]} />);
      expect(markup).toContain("Weiterleitung zu oeticket.com – Affiliate-Links");
      expect(markup).not.toContain("ohne Affiliate-Tracking");
      expect(markup).toContain(`href="${url.replaceAll("&", "&amp;")}"`);
    }
    expect(renderToStaticMarkup(<TourDates tourDates={[date("Berlin", eventim)]} />)).toContain("Weiterleitung zu eventim.de – Affiliate-Links");
    expect(renderToStaticMarkup(<TourDates tourDates={[date("Hamburg", atg)]} />)).toContain("Weiterleitung zu atgtickets.de – Affiliate-Links");
  });
});
