import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TourDates from "./TourDates";
import { getActiveMusicals, getMusicalBySlug, type MusicalTourDate } from "@/lib/data";
import { getTravelcircusOffer, KDL_TRAVELCIRCUS_OFFER, ZIZ_TRAVELCIRCUS_OFFER } from "@/lib/travelcircus-offers";
import { ConsentProvider } from "@/contexts/ConsentContext";

beforeEach(() => {
  vi.stubGlobal("React", React);
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-30T12:00:00Z"));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const offeredShows = getActiveMusicals().filter((musical) => getTravelcircusOffer(musical.id));
const escapeUrl = (url: string) => url.replace(/&/g, "&amp;");
const testDate = (city: string): MusicalTourDate => ({ city, venue: "Stage Theater", startDate: "2026-01-01", endDate: "2028-12-31", eventimUrl: "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149410" });

describe("Stage-Termine: Ticket + Premium-Hotel – Nutzerfreigabe 30.11.2026", () => {
  it.each(offeredShows)("verlinkt $id exakt und nur in der Angebotsstadt", (musical) => {
    const offer = getTravelcircusOffer(musical.id)!;
    const markup = renderToStaticMarkup(<TourDates musicalId={musical.id} tourDates={musical.tourDates!} travelcircusOffer={offer} />);
    const upcomingMatches = musical.tourDates!.filter((date) => date.city === offer.city && (!date.endDate || date.endDate >= "2026-11-30"));
    expect(upcomingMatches.length).toBeGreaterThan(0);
    expect(markup.match(/data-testid="travelcircus-tour-cta"/g)).toHaveLength(upcomingMatches.length);
    expect(markup).toContain(`href="${escapeUrl(offer.affiliateUrl)}"`);
    expect(markup).toContain("Ticket + Premium-Hotel</span>");
    expect(markup).toContain('target="_blank" rel="noopener sponsored"');
    expect(markup).toContain(`data-travelcircus-city="${offer.city}"`);
    expect(markup).toMatch(/data-testid="tour-date-ticket-options"><a[^>]*>Tickets sichern<\/a><a[^>]*data-testid="travelcircus-tour-cta"/);
    // Exakte, unveränderte native Stage-Ticketlinks bleiben neben dem Hotel-CTA erhalten.
    for (const date of musical.tourDates!.filter((date) => !date.endDate || date.endDate >= "2026-11-30")) {
      expect(markup).toContain(`href="${escapeUrl(date.eventimUrl)}"`);
    }
    expect(markup).not.toContain("noreferrer");
    expect(markup).not.toContain("<script");
    expect(markup).not.toContain("<img");
  });

  it("hat zehn bestehende Stage-Angebote, ohne neue Angebote oder IDs anzulegen", () => {
    expect(offeredShows).toHaveLength(10);
  });

  it("zeigt ZIZ-Hamburg nicht bei Stuttgart oder bei einem Stuttgart-Filter", () => {
    const musical = getMusicalBySlug("zurueck-in-die-zukunft-das-musical")!;
    const markup = renderToStaticMarkup(<ConsentProvider><TourDates musicalId={musical.id} tourDates={musical.tourDates!} seasonAnnouncements={musical.seasonAnnouncements} travelcircusOffer={ZIZ_TRAVELCIRCUS_OFFER} selectedCity="Stuttgart" /></ConsentProvider>);
    expect(markup).not.toContain("travelcircus-tour-cta");
    expect(markup).not.toContain(escapeUrl(ZIZ_TRAVELCIRCUS_OFFER.affiliateUrl));
  });

  it("verhindert eine Verknüpfung mit dem Angebot einer anderen Show", () => {
    const markup = renderToStaticMarkup(<TourDates musicalId="mj-musical" tourDates={[testDate("Hamburg")]} travelcircusOffer={KDL_TRAVELCIRCUS_OFFER} />);
    expect(markup).not.toContain("travelcircus-tour-cta");
    expect(markup).not.toContain(escapeUrl(KDL_TRAVELCIRCUS_OFFER.affiliateUrl));
  });

  it("lässt Bibi & Tina und nicht angebotene Shows unverändert ohne Hotel-Button", () => {
    for (const slug of ["weihnachten-mit-bibi-tina", "dracula", "der-kleine-lord"]) {
      const musical = getMusicalBySlug(slug)!;
      const markup = renderToStaticMarkup(<TourDates musicalId={musical.id} tourDates={musical.tourDates!} />);
      expect(markup).not.toContain("travelcircus-tour-cta");
      expect(markup).not.toContain("Ticket + Premium-Hotel");
    }
  });

  it("blendet auch den Hotel-Button bei abgespielten Terminen aus", () => {
    const markup = renderToStaticMarkup(<TourDates musicalId="koenig-der-loewen" tourDates={[{ ...testDate("Hamburg"), endDate: "2026-11-29" }]} travelcircusOffer={KDL_TRAVELCIRCUS_OFFER} />);
    expect(markup).toBe("");
  });

  it("begrenzt den Einbau in der Detailseite auf Stage Entertainment", () => {
    const source = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(source).toContain("travelcircusOffer={usesStageProductPage ? travelcircusOffer : undefined}");
    expect(source).toContain('const usesStageProductPage = musical.eventimUrl.includes("stage-entertainment.de")');
  });
});
