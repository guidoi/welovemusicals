import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getAdditionalMusicals, FEATURED_MUSICAL_IDS } from "./data";
import { getMusicalInfoTheme, getMusicalInfoThemeStyle } from "./musical-info-theme";
import { getMusicalVisualTheme, getMusicalVisualThemeStyle } from "./musical-visual-theme";
import MusicalShowFacts from "@/components/MusicalShowFacts";

function luminance(hex: string) {
  const c = [1, 3, 5].map(offset => {
    const v = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
}
function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (values[1] + 0.05) / (values[0] + 0.05);
}
const facts = [{ label: "Sprache", value: "Deutsch" }];
const faqItems = [{ question: "Laufzeit?", answer: "Unveränderter Inhalt." }];

describe("Kräftige Infofelder aller Nicht-Top-Shows", () => {
  it.each(getAdditionalMusicals().map(show => show.id))("gestaltet %s mit mindestens4,5:1 für Text und Icons auf beiden Flächen", id => {
    const before = getMusicalVisualThemeStyle(id);
    const theme = getMusicalInfoTheme(id)!;
    expect(theme).toBeDefined();
    expect(contrast(theme.color, theme.foreground)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme.deep, theme.foreground)).toBeGreaterThanOrEqual(4.5);
    expect(theme.color).not.toBe(getMusicalVisualTheme(id).color);
    expect(theme.color).not.toBe(theme.deep);
    for (const value of [theme.color, theme.deep, theme.foreground]) expect(value).toMatch(/^#[0-9A-F]{6}$/);
    expect(getMusicalVisualThemeStyle(id)).toEqual(before);
    expect(Object.keys(getMusicalInfoThemeStyle(id)!)).toEqual(["--musical-color", "--musical-color-deep", "--musical-foreground"]);
  });

  it("zeigt TINA in dunklerem sattem Goldgelb mit weißen Texten und Icons auf beiden Flächen", () => {
    const theme = getMusicalInfoTheme("tina-das-musical")!;
    expect(theme).toEqual({ color: "#9C6800", deep: "#8F5C00", foreground: "#FFFFFF" });
    expect(luminance(theme.deep)).toBeLessThan(luminance(theme.color));
    expect(contrast(theme.color, "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme.deep, "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["tina-das-musical", "salon-rosie", "dracula", "der-kleine-lord", "rapunzel", "schoene-und-das-biest", "gloeckner-von-notre-dame", "wir-sind-am-leben"])("setzt auf %s sinnvoll weiße Schrift und Icons ein", id => {
    expect(getMusicalInfoTheme(id)?.foreground).toBe("#FFFFFF");
  });

  it("zeigt Salon Rosie weiß auf satterem Orange statt dunkler Schrift", () => {
    expect(getMusicalInfoTheme("salon-rosie")).toEqual({ color: "#C04F00", deep: "#AD4700", foreground: "#FFFFFF" });
  });

  it.each(FEATURED_MUSICAL_IDS)("bewahrt die bestätigten Infofarben der Top-Show %s", id => {
    expect(getMusicalInfoTheme(id)).toBeUndefined();
    expect(getMusicalInfoThemeStyle(id)).toBeUndefined();
  });

  it.each([undefined, "", "unbekannt", "tarzan", "__proto__", "constructor"])("liefert keinen Override für %s", id => {
    expect(getMusicalInfoThemeStyle(id)).toBeUndefined();
  });

  it("bindet Farben nur an die gemeinsame Fakten-/FAQ-Fläche, ohne Inhalte oder Bedienung zu ändern", () => {
    const markup = renderToStaticMarkup(<MusicalShowFacts musicalId="tina-das-musical" facts={facts} faqItems={faqItems} />);
    expect(markup).toContain('style="--musical-color:#9C6800;--musical-color-deep:#8F5C00;--musical-foreground:#FFFFFF"');
    expect(markup).toContain("Alles, was du wissen musst");
    expect(markup).toContain("Deutsch");
    expect(markup).toContain("Laufzeit?");
    expect(markup).toContain('aria-expanded="false"');
    const top = renderToStaticMarkup(<MusicalShowFacts musicalId="und-julia" facts={facts} faqItems={faqItems} />);
    expect(top).toBe(renderToStaticMarkup(<MusicalShowFacts facts={facts} faqItems={faqItems} />));
  });
});
