import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Router } from "wouter";
import MusicalShowFacts from "./MusicalShowFacts";
import Footer from "./Footer";
import { getActiveMusicals } from "@/lib/data";
import TravelcircusOfferBox from "./TravelcircusOfferBox";
import { getTravelcircusOffer } from "@/lib/travelcircus-offers";

vi.mock("@/contexts/ConsentContext", () => ({
  useConsent: () => ({ openSettings: vi.fn(), consent: { marketing: false } }),
}));

function organizerLabels(markup: string) {
  return markup.match(/>Veranstalter<\/h3>/g) ?? [];
}

describe("Qualitätskorrekturen: Fakten und Affiliate-Transparenz", () => {
  it("ergänzt einen fehlenden Veranstalter weiterhin genau einmal", () => {
    const markup = renderToStaticMarkup(<MusicalShowFacts facts={[{ label: "Sprache", value: "Deutsch" }]} provider="Stage Entertainment" />);
    expect(organizerLabels(markup)).toHaveLength(1);
    expect(markup).toContain("Stage Entertainment");
  });

  it("behält einen präziseren expliziten Veranstalter und ergänzt den Anbieter nicht doppelt", () => {
    const precise = "ShowSlot (Nikolaus-Tour) / Bavaria Live Promotion (Rosalie-Tour)";
    const markup = renderToStaticMarkup(<MusicalShowFacts facts={[{ label: "Veranstalter", value: precise }]} provider="ShowSlot" />);
    expect(organizerLabels(markup)).toHaveLength(1);
    expect(markup).toContain(precise);
    expect(markup).not.toMatch(/>ShowSlot<\/p>/);
  });

  it("zeigt bei allen aktiven Shows mit Fakten nur eine Veranstalterkarte", () => {
    for (const show of getActiveMusicals().filter((m) => m.showFacts?.length)) {
      const markup = renderToStaticMarkup(<MusicalShowFacts facts={show.showFacts!} provider={show.provider} />);
      expect(organizerLabels(markup), show.id).toHaveLength(1);
    }
  });

  it("nennt Ticket- und Reisepartner und verspricht keinen pauschalen Preisvergleich", () => {
    const staticLocationHook = (): [string, (path: string) => void] => ["/", () => undefined];
    const markup = renderToStaticMarkup(<Router hook={staticLocationHook}><Footer /></Router>);
    const disclosure = markup.slice(markup.indexOf("Affiliate-Hinweis:"));
    for (const partner of ["Eventim", "oeticket", "Ticketcorner", "ATG Tickets", "Stage Entertainment", "Travelcircus"]) expect(disclosure).toContain(partner);
    expect(disclosure).toContain("Tickets oder Reiseangebote buchen");
    expect(disclosure).toContain("keine zusätzlichen Kosten");
    expect(disclosure).not.toContain("regulären Preisen");
    expect(markup).toContain("data-nosnippet");
  });

  const offers = getActiveMusicals().flatMap((show) => {
    const offer = getTravelcircusOffer(show.id);
    return offer ? [offer] : [];
  });
  it.each(offers)("bewirbt $musicalId ohne erfundene Befristung und mit unveränderten Paketpreisen und Links", (offer) => {
    const markup = renderToStaticMarkup(<TravelcircusOfferBox offer={offer} />);
    expect(markup).toContain("Ticket + Hotel:");
    expect(markup).not.toMatch(/Nur für kurze Zeit|nur heute|endet am|gültig bis/i);
    expect(markup).toContain(`${offer.priceFrom} €`);
    expect(markup).toMatch(new RegExp(`<del[^>]*>ab ${offer.originalPrice} €</del>`));
    expect(markup).toContain(`href="${offer.affiliateUrl.replaceAll("&", "&amp;")}"`);
    expect(markup).toContain("Anzeige · Affiliate-Link");
  });
});
