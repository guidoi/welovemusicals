import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./Header.location.css", import.meta.url), "utf8");
const sharedCss = readFileSync(new URL("./Header.search.css", import.meta.url), "utf8");
const header = readFileSync(new URL("./Header.tsx", import.meta.url), "utf8");
const stylesheet = parse(css);
const scope = '.header-search-panel[data-testid="header-location-panel"]';
const colors: Record<string, string> = {};
stylesheet.walkDecls(/^--location-/, (declaration) => {
  colors[declaration.prop.replace("--location-", "")] = declaration.value;
});

function luminance(hex: string) {
  const channels = hex.slice(1).match(/../g)!.map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground: string, background: string) {
  const values = [luminance(colors[foreground]), luminance(colors[background])].sort((a, b) => a - b);
  return (values[1] + 0.05) / (values[0] + 0.05);
}

function declarations(selector: string) {
  const values: Record<string, string> = {};
  stylesheet.walkRules((rule) => {
    if (!rule.selectors.includes(`${scope}${selector}`)) return;
    rule.walkDecls((declaration) => { values[declaration.prop] = declaration.value; });
  });
  return values;
}

describe("Header-Umkreisfenster: helle lokale Farbgestaltung", () => {
  it("erhält das gesamte Header-Markup, Texte, Callbacks und Funktionen bytegleich", () => {
    expect(createHash("sha256").update(header).digest("hex"))
      .toBe("1beb7599cbd37bbcac54fdc0a7c8da87ba935c1307b70b32b328e8d4aafd4419");
  });

  it("ergänzt nur ein gekapseltes Stylesheet und lässt alle bisherigen Suchstile bytegleich", () => {
    expect(sharedCss.startsWith('@import "./Header.location.css";\n\n')).toBe(true);
    const original = sharedCss.replace('@import "./Header.location.css";\n\n', "");
    expect(createHash("sha256").update(original).digest("hex"))
      .toBe("a5fb6a88e760b67a689e9d610036829b381f9d4bc0ed79648e4146d286ff8cea");
    stylesheet.walkRules((rule) => {
      for (const selector of rule.selectors) expect(selector.startsWith(scope)).toBe(true);
    });
    stylesheet.walkDecls((declaration) => {
      expect(declaration.prop).toMatch(/^(?:--(?:location-|panel-)|background$|color$|scrollbar-color$|box-shadow$|opacity$|outline-color$)/);
    });
  });

  it("verwendet Cremeweiß, eine weiße Eingabe und kräftiges Gold für CTA und Auswahl", () => {
    expect(colors.surface).toBe("#fffcf3");
    expect(colors.field).toBe("#ffffff");
    expect(colors.gold).toBe("#ffd22e");
    expect(declarations("").background).toBe("var(--location-surface)");
    expect(declarations(" .header-panel-input").background).toBe("var(--location-field)");
    expect(declarations(" .header-panel-submit").background).toBe("var(--location-gold)");
    expect(declarations(" .header-panel-radius-option.is-selected").background).toBe("var(--location-gold)");
    expect(declarations(" .header-panel-radius-option.is-selected")["box-shadow"])
      .toBe("inset 0 0 0 2px var(--location-ink)");
    expect(declarations(" button:disabled").opacity).toBe("1");
    expect(declarations(" input:focus-visible")["outline-color"]).toBe("var(--location-accent)");
  });

  it.each([
    ["ink", "surface"], ["ink", "field"], ["muted", "field"],
    ["ink", "soft"], ["ink", "hover"], ["ink", "gold"],
    ["ink", "gold-hover"], ["muted", "disabled"],
    ["accent", "surface"], ["accent", "field"], ["error-ink", "error-surface"],
  ])("erreicht WCAG AA für Text/Icons %s auf %s (mindestens 4,5:1)", (foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["surface", "field", "soft", "hover", "gold", "gold-hover", "disabled"])(
    "hält Fokus und Kontrollkonturen auf %s mit mindestens 3:1 erkennbar",
    (background) => { expect(contrast("accent", background)).toBeGreaterThanOrEqual(3); },
  );
});
