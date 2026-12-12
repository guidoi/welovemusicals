import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import { cities, getActiveMusicalsByCity, musicals, type Musical } from "@/lib/data";
import { getCityCardProgram } from "@/lib/city-card-program";
import MusicalCard from "./MusicalCard";

const lord = musicals.find((musical) => musical.id === "der-kleine-lord")!;

function renderLocation(musical: Musical, locationCity?: string, showLocation = true) {
  const markup = renderToStaticMarkup(
    <Router ssrPath="/stadt/bremen">
      <MusicalCard musical={musical} locationCity={locationCity} showLocation={showLocation} />
    </Router>,
  );
  const location = markup.match(/data-testid="teaser-location"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
  return { markup, text: location.replace(/<[^>]+>/g, "") };
}

describe("MusicalCard – lokaler Stadtseiten-Standort", () => {
  it("zeigt in Bremen nur Bremen mit dem Metropol Theater statt der ganzen Lord-Tour", () => {
    const bremenLord = getActiveMusicalsByCity("Bremen").find((musical) => musical.id === lord.id)!;
    expect(bremenLord).toBeDefined();
    const { markup, text } = renderLocation(bremenLord, "Bremen");
    expect(text).toBe("Bremen (Metropol Theater)");
    expect(text).not.toContain("Berlin");
    expect(text).not.toContain("Bochum");
    expect(markup).toContain('href="/musical/der-kleine-lord"');
    expect(markup).toContain('data-testid="teaser-image"');
    expect(markup).toContain('data-testid="teaser-provider-logo"');
    expect(markup).toContain('data-testid="teaser-ticket-cta"');
    expect(markup).toContain('data-experience-category="weihnachten"');
    expect(markup).toContain('data-experience-category="familie-maerchen-magie"');
    expect(markup).toContain('data-testid="teaser-city-program"');
    expect(markup).toContain('aria-label="Spieltermine in Bremen"');
    expect(markup).toContain("10.12.2027 – 12.12.2027");
  });

  it("zeigt denselben Lord auf der Berlin-Seite mit der Berliner Spielstätte", () => {
    expect(renderLocation(lord, "Berlin").text).toBe("Berlin (BlueMax Theater am Potsdamer Platz)");
  });

  it("nimmt bei fehlender Spielstättenkarte ausschließlich den passenden Tourstopp", () => {
    const { text } = renderLocation({ ...lord, venuePerCity: undefined }, "Bremen");
    expect(text).toBe("Bremen (Metropol Theater)");
  });

  it("zeigt ohne lokale Spielstätte nur die Stadt, nie das Theater einer anderen Stadt", () => {
    expect(renderLocation({ ...lord, venuePerCity: undefined, tourDates: undefined }, "Bremen").text)
      .toBe("Bremen");
  });

  it("behält die Hauptspielstätte von festen Shows bei identischer Stadt bei", () => {
    const fixedShow: Musical = {
      ...lord,
      city: "Hamburg",
      cities: ["Hamburg"],
      venue: "Testtheater",
      venuePerCity: undefined,
      tourDates: undefined,
    };
    expect(renderLocation(fixedShow, "Hamburg").text).toBe("Hamburg (Testtheater)");
    expect(renderLocation(fixedShow).text).toBe("Hamburg (Testtheater)");
  });

  it("lässt die bestehende Kartenanzeige außerhalb von Stadtseiten unverändert", () => {
    const { text } = renderLocation(lord);
    expect(text).toContain("Berlin");
    expect(text).toContain("Bremen");
    expect(text).toContain("Wolfsburg");
    expect(renderLocation(lord).markup).not.toContain('data-testid="teaser-city-program"');
    expect(renderLocation(lord, "Bremen", false).markup).not.toContain('data-testid="teaser-city-program"');
    expect(renderLocation(lord, "Bremen", false).markup).not.toContain('data-testid="teaser-location"');
  });

  it("ordnet mehrere lokale Spielstätten direkt den jeweiligen getrennten Terminen zu", () => {
    const musical: Musical = {
      ...lord,
      tourDates: [
        { city: "Bremen", venue: "Zweites Theater", startDate: "2099-02-01", endDate: "2099-02-02", eventimUrl: lord.eventimUrl },
        { city: "Bremen", venue: "Erstes Theater", startDate: "2099-01-01", endDate: "2099-01-02", eventimUrl: lord.eventimUrl },
      ],
    };
    const { markup, text } = renderLocation(musical, "Bremen");
    expect(text).toBe("Bremen");
    expect(markup).toContain('data-venue="Erstes Theater"');
    expect(markup).toContain('data-venue="Zweites Theater"');
    expect(markup.indexOf("01.01.2099 – 02.01.2099")).toBeLessThan(markup.indexOf("01.02.2099 – 02.02.2099"));
    expect(markup).toContain(" · Erstes Theater");
    expect(markup).toContain(" · Zweites Theater");
  });

  it("behält ohne lokale Termine die reine Ortszeile statt erfundener Daten bei", () => {
    const { markup, text } = renderLocation({ ...lord, tourDates: undefined }, "Bremen");
    expect(text).toBe("Bremen (Metropol Theater)");
    expect(markup).not.toContain('data-testid="teaser-city-program"');
  });

  it("zeigt bei allen Städte-Shows nur das lokale Programm und behält den Detailseitenlink", () => {
    for (const city of cities) {
      for (const musical of getActiveMusicalsByCity(city.name)) {
        const { markup, text } = renderLocation(musical, city.name);
        expect(text.startsWith(city.name)).toBe(true);
        expect(markup).toContain(`href="/musical/${musical.slug}"`);
        const expected = getCityCardProgram(musical, city.name);
        expect((markup.match(/data-testid="teaser-city-performance"/g) ?? []).length).toBe(expected.length);
        expect(markup).not.toContain("weitere Städte");
      }
    }
  });

  it("ändert beim Rendern weder Tourtermine noch Spielstätten, Links oder die Stadtauswahl", () => {
    const original = JSON.stringify(lord);
    const originalSelection = getActiveMusicalsByCity("Bremen").map((musical) => musical.id);
    renderLocation(lord, "Bremen");
    renderLocation(lord, "Berlin");
    expect(JSON.stringify(lord)).toBe(original);
    expect(getActiveMusicalsByCity("Bremen").map((musical) => musical.id)).toEqual(originalSelection);
    expect(lord.tourDates).toHaveLength(21);
  });
});
