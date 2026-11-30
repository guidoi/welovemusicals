import React from "react";
import { Hotel } from "lucide-react";
import type { TravelcircusOffer } from "@/lib/travelcircus-offers";

/** Direkter, bereits autorisierter Awin-Deeplink; keine Ticket-Linkkonvertierung. */
export default function TravelcircusTourCta({ offer }: { offer: TravelcircusOffer }) {
  return (
    <a
      href={offer.affiliateUrl}
      target="_blank"
      rel="noopener sponsored"
      data-testid="travelcircus-tour-cta"
      data-travelcircus-city={offer.city}
      aria-label={`Ticket + Premium-Hotel für ${offer.title} in ${offer.city} bei Travelcircus ansehen (öffnet in neuem Tab)`}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-gold bg-transparent px-3 py-2 text-center text-sm font-semibold text-gold transition-colors hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card"
    >
      <Hotel className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Ticket + Premium-Hotel</span>
    </a>
  );
}
