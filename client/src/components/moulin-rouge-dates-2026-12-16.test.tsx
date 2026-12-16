import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import TourDates from "./TourDates";
import { getCityCardProgram } from "@/lib/city-card-program";
import { getMusicalBySlug } from "@/lib/data";

afterEach(() => vi.useRealTimers());

describe("Moulin Rouge: Tourdaten 2026-12-16", () => {
  it("rendert die Hamburger Tournee mit dem freigegebenen Label und unverändertem Ticketlink", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-16T12:00:00"));
    const musical = getMusicalBySlug("moulin-rouge")!;
    const date = musical.tourDates!.find(({ city }) => city === "Hamburg")!;
    const markup = renderToStaticMarkup(
      <TourDates musicalId={musical.id} musicalSlug={musical.slug} tourDates={musical.tourDates!} />,
    );

    expect(markup).toContain("bis 31.12.2027");
    expect(markup).toContain("Hamburg");
    expect(markup).toContain("Theater am Großmarkt Hamburg");
    expect(markup).toContain(`href="${date.eventimUrl.replace(/&/g, "&amp;")}"`);
    expect(markup).toContain("Tickets sichern");
    expect(markup).not.toContain("Premiere");
    expect(markup).not.toContain("05.11.2026");
    expect(markup).not.toContain("28.10.2026");
  });

  it("liefert für die Hamburg-Card ausschließlich denselben Moulin-Rouge-Lauf", () => {
    const musical = getMusicalBySlug("moulin-rouge")!;
    const program = getCityCardProgram(musical, "Hamburg", "2026-12-16");

    expect(program).toEqual([
      {
        venue: "Theater am Großmarkt Hamburg",
        startDate: "2026-10-28",
        endDate: "2027-12-31",
        label: "bis 31.12.2027",
      },
    ]);
    expect(program).toHaveLength(1);
    expect(program.every(({ venue }) => venue === "Theater am Großmarkt Hamburg")).toBe(true);
  });

  it("zeigt das Ende am 31.12.2027 noch und blendet es ab 01.01.2028 aus", () => {
    const musical = getMusicalBySlug("moulin-rouge")!;

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-12-31T12:00:00"));
    const onLastDay = renderToStaticMarkup(
      <TourDates musicalId={musical.id} tourDates={musical.tourDates!} />,
    );
    expect(onLastDay).toContain("bis 31.12.2027");
    expect(onLastDay).toContain("Theater am Großmarkt Hamburg");

    vi.setSystemTime(new Date("2028-01-01T12:00:00"));
    const afterEnd = renderToStaticMarkup(
      <TourDates musicalId={musical.id} tourDates={musical.tourDates!} />,
    );
    expect(afterEnd).not.toContain("bis 31.12.2027");
    expect(afterEnd).not.toContain("Theater am Großmarkt Hamburg");
  });

  it("entfernt Premieren nicht global: Der kleine Lord zeigt seine Premiere weiter", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-16T12:00:00"));
    const musical = getMusicalBySlug("der-kleine-lord")!;
    const markup = renderToStaticMarkup(
      <TourDates musicalId={musical.id} tourDates={musical.tourDates!} />,
    );

    expect(markup).toContain("Premiere am 13.11.2026");
  });
});
