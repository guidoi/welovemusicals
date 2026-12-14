import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMusicalInfoThemeStyle } from "./musical-info-theme";
import { getMusicalVisualTheme, getMusicalVisualThemeForeground, getMusicalVisualThemeStyle } from "./musical-visual-theme";

const id = "weihnachten-mit-bibi-tina";
const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");

function whiteContrast(hex: string) {
  const rgb = [1, 3, 5].map(offset => {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 + 0.05);
}

describe("Bibi & Tina – Pink statt Blau", () => {
  it("liefert kräftiges Pink und dunkleres Pink mit weißer Schrift für alle vorhandenen Showflächen", () => {
    const theme = getMusicalVisualTheme(id);
    expect(theme).toEqual({ color: "#E60870", deep: "#CF0765" });
    expect(getMusicalVisualThemeForeground(id)).toBe("#FFFFFF");
    for (const color of Object.values(theme)) {
      expect(whiteContrast(color)).toBeGreaterThanOrEqual(4.5);
    }
    expect(getMusicalVisualThemeStyle(id)).toMatchObject({
      "--musical-color": theme.color,
      "--musical-color-deep": theme.deep,
      "--musical-foreground": "#FFFFFF",
    });
  });

  it("verhindert das Übersteuern von Galerie, Story, Highlights und FAQ durch die alte lokale Blauausnahme", () => {
    const blueRules = css.match(/[^{}]+\{[^{}]*--musical-color:\s*#0873E6;[^{}]*\}/g) ?? [];
    expect(blueRules).toHaveLength(1);
    expect(blueRules[0]).toContain('[data-musical-id="eiskoenigin"]');
    expect(blueRules[0]).toContain('[data-musical-id="dreihaselnuesse"]');
    expect(blueRules[0]).not.toContain(id);
    expect(getMusicalInfoThemeStyle(id)).toBeUndefined();
  });

  it("behält die bestätigten Paletten der anderen Shows bei", () => {
    expect(getMusicalVisualTheme("koenig-der-loewen")).toEqual({ color: "#FFDD00", deep: "#E6C700" });
    expect(getMusicalVisualTheme("mj-musical")).toEqual({ color: "#E60B1D", deep: "#CF0A1A" });
    expect(getMusicalVisualTheme("und-julia")).toEqual({ color: "#E60B50", deep: "#CF0A48" });
    expect(getMusicalVisualTheme("eiskoenigin")).toEqual({ color: "#0B88E6", deep: "#0A80D8" });
    expect(getMusicalVisualTheme("dreihaselnuesse")).toEqual({ color: "#0C82FA", deep: "#0C7DF0" });
  });
});
