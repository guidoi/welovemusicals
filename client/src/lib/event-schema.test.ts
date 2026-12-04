import { describe, expect, it } from "vitest";
import { getActiveMusicals, getMusicalBySlug } from "./data";
import { getMusicalEventItemList, getMusicalEventSchemas } from "./event-schema";
import { getMusicalSeo } from "./musical-seo";

describe("maschinenlesbare Veranstaltungsdaten", () => {
  it("liefert für aktive Termine vollständige MusicEvent-Objekte ohne Affiliate-URL", () => {
    const mj = getMusicalBySlug("mj-das-michael-jackson-musical");
    expect(mj).toBeDefined();

    const events = getMusicalEventSchemas(mj!, { priceFrom: "56,99", today: "2026-10-02" });
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      "@type": "MusicEvent",
      "@id": "https://welovemusicals.com/musical/mj-das-michael-jackson-musical#event-hamburg-2024-12-01",
      name: "MJ – DAS MICHAEL JACKSON MUSICAL",
      mainEntityOfPage: { "@id": "https://welovemusicals.com/musical/mj-das-michael-jackson-musical" },
      startDate: "2024-12-01",
      endDate: "2027-08-29",
      location: {
        "@type": "MusicVenue",
        name: "Stage Theater an der Elbe",
        address: { addressLocality: "Hamburg", addressCountry: "DE" },
      },
      organizer: {
        "@type": "Organization",
        name: "Stage Entertainment",
        url: "https://www.stage-entertainment.de",
      },
      offers: {
        "@type": "Offer",
        url: "https://welovemusicals.com/musical/mj-das-michael-jackson-musical",
        priceCurrency: "EUR",
        price: "56.99",
      },
    });
    expect(JSON.stringify(events)).not.toMatch(/awin1\.com|visit\.stage-entertainment\.de|atgtickets\.de\/.*webticket/);
  });

  it("lässt vergangene Termine weg und fasst die aktuellen Termine als ItemList zusammen", () => {
    const fackJuGoehte = getMusicalBySlug("fack-ju-goehte");
    expect(fackJuGoehte).toBeDefined();

    const withPastFixture = {
      ...fackJuGoehte!,
      tourDates: [
        { ...fackJuGoehte!.tourDates![0], city: "Abgespielt", startDate: "2026-01-01", endDate: "2026-01-02" },
        ...fackJuGoehte!.tourDates!,
      ],
    };
    const events = getMusicalEventSchemas(withPastFixture, { priceFrom: "39,99", today: "2026-12-04" });
    expect(events.length).toBeGreaterThan(0);
    expect(events.every((event) => String(event.endDate ?? event.startDate) >= "2026-12-04")).toBe(true);
    expect(events.some((event) => event.location.address.addressLocality === "Abgespielt")).toBe(false);
    expect(events).toContainEqual(expect.objectContaining({
      startDate: "2026-12-03",
      location: expect.objectContaining({
        address: expect.objectContaining({ addressLocality: "Frankfurt" }),
      }),
    }));

    const list = getMusicalEventItemList(withPastFixture, { priceFrom: "39,99", today: "2026-12-04" });
    expect(list).toMatchObject({
      "@type": "ItemList",
      numberOfItems: events.length,
    });
  });

  it("verwendet für Dracula nur die aktuelle Tour ab Ende 2026 und aktuelle SEO-Angaben", () => {
    const dracula = getMusicalBySlug("dracula");
    expect(dracula).toBeDefined();

    const events = getMusicalEventSchemas(dracula!, { priceFrom: "40,40", today: "2026-10-10" });

    expect(dracula).toMatchObject({
      detailHeadline: "DER GRAF KEHRT ZURÜCK – TOURNEE 2026–2028",
      seoTitle: "Dracula – Das Musical: Termine 2026–2028 | We Love Musicals",
    });
    expect(getMusicalSeo(dracula!).title).toBe("Dracula – Das Musical: Termine 2026–2028 ❤️ We Love Musicals");
    expect(dracula?.seoDescription).toContain("Termine 2026–2028");
    expect(events.every((event) => String(event.endDate ?? event.startDate) >= "2026-10-10")).toBe(true);
    expect(events.some((event) => event.location.address.addressLocality === "Berlin" && String(event.startDate).startsWith("2027-09-10"))).toBe(true);
    expect(events.some((event) => event.location.address.addressLocality === "Graz" && String(event.startDate).startsWith("2028-01-21"))).toBe(true);
    expect(events.some((event) => event.location.address.addressLocality === "Nürnberg")).toBe(true);
  });

  it("führt Preisangebote nur aus, wenn ein verlässlicher Preis vorliegt", () => {
    const tina = getMusicalBySlug("tina-das-tina-turner-musical");
    expect(tina).toBeDefined();

    const [event] = getMusicalEventSchemas(tina!, { today: "2026-10-02" });
    expect(event).toBeDefined();
    expect(event).not.toHaveProperty("offers");
  });

  it("liefert für alle eindeutig zugeordneten aktiven Events eine offizielle Veranstalterdomain", () => {
    const events = getActiveMusicals().filter((musical) => musical.id !== "dreihaselnuesse").flatMap((musical) => getMusicalEventSchemas(musical, {
      priceFrom: musical.priceFrom,
      today: "2026-10-03",
    }));

    expect(events.length).toBeGreaterThan(0);
    events.forEach((event) => {
      expect(event.organizer).toMatchObject({
        "@type": "Organization",
        name: expect.any(String),
        url: expect.stringMatching(/^https:\/\//),
      });
    });
  });

  it("erfindet für die zwei Aschenbrödel-Tourneen keine pauschale Termin-Veranstalterzuordnung", () => {
    const musical = getMusicalBySlug("drei-haselnuesse-fuer-aschenbroedel")!;
    expect(musical).toBeDefined();
    const events = getMusicalEventSchemas(musical, { priceFrom: "40,49", today: "2026-12-04" });
    expect(events.length).toBeGreaterThan(0);
    for (const event of events) {
      expect(event).not.toHaveProperty("organizer");
      expect(event).toMatchObject({
        "@type": "MusicEvent",
        location: { "@type": "MusicVenue" },
        offers: { price: "40.49", url: expect.stringContaining("https://welovemusicals.com/musical/") },
      });
    }
  });
});
