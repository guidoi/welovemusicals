import React from "react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import MusicalFilters from "./MusicalFilters";
import { COUNTRY_FILTERS, EXPERIENCE_CATEGORIES, type ExperienceFilterId } from "../lib/experience-categories";

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const props = {
  cityFilter: "alle", plzSearch: { active: false, plz: "", radius: 50, originCoords: null },
  setCategoryFilter: () => {}, setCountryFilter: () => {}, setCityFilter: () => {}, setPlzSearch: () => {},
};
const categoryIds: ExperienceFilterId[] = ["alle", ...EXPERIENCE_CATEGORIES.map(category => category.id)];
const cases = categoryIds.flatMap(categoryFilter => COUNTRY_FILTERS.map(country => ({ categoryFilter, countryFilter: country.id })));
const buttons = (markup: string, label: string) => {
  const group = markup.match(new RegExp(`role="group" aria-label="${label}">([\\s\\S]*?)<\\/div>`))?.[1] ?? "";
  return Array.from(group.matchAll(/<button([^>]*)>/g)).map(([, attrs]) => ({
    active: attrs.includes('aria-pressed="true"'),
    classes: attrs.match(/class="([^"]+)"/)?.[1].split(/\s+/) ?? [],
  }));
};

describe("Kategorie- und Länderbuttons: ausschließlich die Auswahl gelb und fett", () => {
  it.each(cases)("markiert $categoryFilter / $countryFilter jeweils genau einmal", ({ categoryFilter, countryFilter }) => {
    const markup = renderToStaticMarkup(<MusicalFilters {...props} categoryFilter={categoryFilter} countryFilter={countryFilter} />);
    for (const [label, count] of [["Musical-Kategorie", categoryIds.length], ["Land auswählen", COUNTRY_FILTERS.length]] as const) {
      const group = buttons(markup, label);
      expect(group).toHaveLength(count);
      expect(group.filter(button => button.active)).toHaveLength(1);
      for (const button of group) {
        expect(button.classes).toContain("focus-visible:ring-gold");
        if (button.active) {
          expect(button.classes).toEqual(expect.arrayContaining(["font-bold", "text-gold", "border-gold"]));
          expect(button.classes).not.toContain("font-normal");
          expect(button.classes).not.toContain("text-white");
        } else {
          expect(button.classes).toEqual(expect.arrayContaining(["font-normal", "text-white", "border-white", "hover:border-white"]));
          expect(button.classes).not.toContain("font-bold");
          expect(button.classes).not.toContain("text-gold");
          expect(button.classes).not.toContain("hover:text-gold");
        }
        expect(button.classes).not.toContain("font-semibold");
      }
    }
  });

  it("bewahrt alle Komponentenbytes außerhalb der fünf ausdrücklich erlaubten Stilzeilen", () => {
    const source = readFileSync(new URL("./MusicalFilters.tsx", import.meta.url), "utf8")
      .replaceAll("text-sm transition-", "text-sm font-semibold transition-")
      .replaceAll("rgba(184,148,74,0.35)] font-bold", "rgba(184,148,74,0.35)]")
      .replaceAll("border-white bg-card/60 text-white hover:border-white font-normal", "border-gold/45 bg-card/60 text-gold hover:border-gold")
      .replace('"border-gold text-gold font-bold" : "border-white text-white hover:border-white font-normal"', '"border-gold text-gold" : "border-white text-white hover:border-white"');
    // Ausgangsversion 7cf416e: Handler, Ortsfinder, Umkreis, Größen und Fokus bleiben unverändert.
    expect(createHash("sha256").update(source).digest("hex")).toBe("bf3ad16f0893c18d89f2fbd757df28bf9b81093057d036c11019acfbfb95d418");
  });
});
