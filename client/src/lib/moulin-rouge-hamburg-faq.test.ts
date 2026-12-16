import { describe, expect, it } from "vitest";
import { musicals } from "./data";

const musical = musicals.find(item => item.id === "moulinrouge")!;

describe("Moulin Rouge: aktueller Spielort in Showfakten und FAQ", () => {
  it("nennt nur Hamburg ohne veralteten Beginn in den Spielort-Fakten", () => {
    expect(musical.showFacts?.filter(fact => fact.label.startsWith("Spielort"))).toEqual([
      { label: "Spielort Hamburg", value: "Theater am Großmarkt Hamburg" },
    ]);
  });

  it("nennt in der FAQ den aktuellen Spielort ohne Köln oder künftige Premiere", () => {
    expect(musical.faqItems?.find(faq => faq.question === "Wo wird das Musical gespielt?")?.answer)
      .toBe("Moulin Rouge! Das Musical wird im Theater am Großmarkt Hamburg gespielt.");
    expect(JSON.stringify(musical.faqItems)).not.toMatch(/Köln|Oktober|28\.10\.2026|Vorverkauf|Premiere/);
    expect(musical.faqItems).toHaveLength(10);
  });

  it("entfernt gemäß Freigabe 04.12.2026 das abgespielte Köln und erhält Hamburg samt Ticket-URL exakt", () => {
    expect(musical.cities).toEqual(["Hamburg"]);
    expect(musical.venuePerCity).toEqual({ Hamburg: "Theater am Großmarkt" });
    expect(musical.tourDates).toEqual([{
      city: "Hamburg",
      venue: "Theater am Großmarkt Hamburg", startDate: "2026-10-28", endDate: "2027-12-31",
      displayLabel: "bis 31.12.2027",
      eventimUrl: "https://www.awin1.com/awclick.php?gid=597568&mid=111888&awinaffid=2865727&linkid=4845203&clickref=moulinrouge-hamburg-dates",
    }]);
    expect(musical.priceFrom).toBe("59,90");
    expect(musical.ticketCtaUrl).toContain("moulinrouge-cta");
  });
});
