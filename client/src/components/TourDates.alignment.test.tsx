import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import { getMusicalBySlug, type MusicalTourDate } from "@/lib/data";
import TourDates from "./TourDates";

beforeEach(() => {
  vi.stubGlobal("React", React);
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-15T12:00:00+01:00"));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function date(city: string, startDate = "2027-01-01", endDate?: string): MusicalTourDate {
  return {
    city,
    venue: "Testtheater",
    startDate,
    endDate,
    eventimUrl: "https://www.stage-entertainment.de/musicals-shows/test",
  };
}

function render(props: React.ComponentProps<typeof TourDates>) {
  return renderToStaticMarkup(<ConsentProvider><TourDates {...props} /></ConsentProvider>);
}

function expectHeading(markup: string, centered: boolean, cards: number) {
  const classes = markup.match(/<h2 class="([^"]+)">Spielorte &amp; Termine<\/h2>/)?.[1].split(" ");
  // Die einzige zusätzliche Klasse greift ab md (768px); mobil bleibt alles unverändert.
  expect(classes).toEqual([
    "text-3xl", "font-bold", "mb-8", "text-foreground",
    ...(centered ? ["md:text-center"] : []),
  ]);
  expect(Array.from(markup.matchAll(/data-(?:tour|season)-city="/g))).toHaveLength(cards);
}

const ziz = getMusicalBySlug("zurueck-in-die-zukunft-das-musical")!;

describe("TourDates – Desktopüberschrift nach tatsächlich gerenderten Kästen", () => {
  it.each([false, true])("zentriert genau einen Stadtkasten unabhängig vom Raster (forceDropdown=%s)", (forceDropdown) => {
    const markup = render({ tourDates: [date("Hamburg")], forceDropdown });
    expectHeading(markup, true, 1);
    expect(markup).toContain(forceDropdown
      ? 'class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"'
      : 'class="flex flex-col gap-4 max-w-2xl mx-auto"');
  });

  it("zählt mehrere Terminzeilen derselben Stadt weiterhin als einen Kasten", () => {
    const markup = render({ tourDates: [date("Hamburg"), date("Hamburg", "2027-02-01")] });
    expectHeading(markup, true, 1);
    expect(markup.match(/>Tickets sichern<\/a>/g)).toHaveLength(2);
  });

  it.each([false, true])("lässt mehrere Stadtkästen linksbündig (forceDropdown=%s)", (forceDropdown) => {
    expectHeading(render({ tourDates: [date("Berlin"), date("Hamburg")], forceDropdown }), false, 2);
  });

  it("wertet die Kästen erst nach dem Herausfiltern abgelaufener Termine aus", () => {
    const markup = render({ tourDates: [date("Berlin", "2026-12-01", "2026-12-14"), date("Hamburg")] });
    expectHeading(markup, true, 1);
    expect(markup).not.toContain('data-tour-city="Berlin"');
  });

  it("zählt einen heute endenden Termin noch als sichtbaren zweiten Kasten", () => {
    expectHeading(render({ tourDates: [date("Berlin", "2026-12-01", "2026-12-15"), date("Hamburg")] }), false, 2);
  });

  it("zentriert nach Stadtauswahl und lässt alle Städte weiterhin linksbündig", () => {
    const props = { tourDates: [date("Berlin"), date("Hamburg")], forceDropdown: true };
    expectHeading(render({ ...props, selectedCity: "Berlin" }), true, 1);
    expectHeading(render({ ...props, selectedCity: "alle" }), false, 2);
  });

  it("ignoriert eine Einzelstadtauswahl wie bisher bei verstecktem Stadtfilter", () => {
    expectHeading(render({
      tourDates: [date("Berlin"), date("Hamburg")],
      hideCityFilter: true,
      selectedCity: "Berlin",
    }), false, 2);
  });

  it("lässt die Überschrift ohne sichtbaren Kasten links und erhält die Leermeldung", () => {
    const markup = render({ tourDates: [date("Hamburg")], selectedCity: "Berlin" });
    expectHeading(markup, false, 0);
    expect(markup).toContain("Keine Termine für diese Stadt verfügbar.");
  });

  it("erhält die vollständige Ausblendung bei fehlenden oder ausschließlich abgelaufenen Terminen", () => {
    expect(render({ tourDates: [] })).toBe("");
    expect(render({ tourDates: [date("Berlin", "2026-12-01", "2026-12-14")] })).toBe("");
  });

  it("zählt ZIZ-Hamburg und die separate Stuttgart-Ankündigung als zwei Kästen", () => {
    expectHeading(render({
      musicalId: ziz.id,
      tourDates: ziz.tourDates!,
      seasonAnnouncements: ziz.seasonAnnouncements,
    }), false, 2);
  });

  it("zentriert eine alleinige Spielzeitankündigung, auch nach Stadtauswahl", () => {
    const props = { musicalId: ziz.id, seasonAnnouncements: ziz.seasonAnnouncements };
    expectHeading(render({ ...props, tourDates: [] }), true, 1);
    expectHeading(render({ ...props, tourDates: ziz.tourDates!, selectedCity: "Stuttgart" }), true, 1);
    expectHeading(render({ ...props, tourDates: ziz.tourDates!, selectedCity: "Hamburg" }), true, 1);
  });

  it("zählt getrennte Ankündigungskästen auch bei gleicher Stadt separat", () => {
    const announcement = ziz.seasonAnnouncements![0];
    expectHeading(render({
      tourDates: [date(announcement.city)],
      seasonAnnouncements: [announcement],
      musicalId: ziz.id,
    }), false, 2);
    expectHeading(render({
      tourDates: [],
      seasonAnnouncements: [announcement, { ...announcement, startDate: "2028-10-01" }],
      musicalId: ziz.id,
    }), false, 2);
  });

  it.each([
    ["koenig-der-loewen", true, 1],
    ["phantom-der-oper", true, 1],
    ["tina-das-tina-turner-musical", true, 1],
    ["weihnachten-mit-bibi-tina", false, 2],
    ["der-kleine-lord", false, 21],
    ["drei-haselnuesse-fuer-aschenbroedel", false, 74],
  ] as const)("prüft die vorhandene Show %s ohne Datenänderung", (slug, centered, cards) => {
    const musical = getMusicalBySlug(slug)!;
    expectHeading(render({
      musicalId: musical.id,
      tourDates: musical.tourDates!,
      seasonAnnouncements: musical.seasonAnnouncements,
      hideCityFilter: musical.id === "weihnachten-mit-bibi-tina" || musical.id === "der-kleine-lord",
      forceDropdown: musical.id === "dreihaselnuesse",
    }), centered, cards);
  });
});
