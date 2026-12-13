import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getActiveMusicals } from "@/lib/data";
import { getMusicalVisualTheme, getMusicalVisualThemeForeground } from "@/lib/musical-visual-theme";
import MusicalShowFacts from "./MusicalShowFacts";

const css = readFileSync(new URL("./MusicalShowFacts.css", import.meta.url), "utf8");
const facts = [{ label: "Sprache", value: "Deutsch" }];
const faqItems = [{ question: "Wie lange dauert die Show?", answer: "Die bestehende Laufzeit bleibt erhalten." }];

function luminance(hex: string) {
  const channels = [1, 3, 5].map(offset => {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}

describe("Alles, was du wissen musst – einfarbige Showflächen", () => {
  it("verwendet nur lokal die vorhandene Showfarbe und keine neuen Verläufe, Ränder oder Schatten", () => {
    expect(css).toContain("--foreground: var(--musical-foreground, #ffffff)");
    expect(css).toContain("background: var(--musical-color, #423e3a)");
    expect(css).toContain(".musical-show-facts .musical-show-facts-card");
    expect(css).toContain("background: var(--musical-color-deep, #302d2a)");
    expect(css).toContain("border: 0;");
    expect(css).toContain("box-shadow: none;");
    expect(css).not.toMatch(/gradient|url\(|:hover|!important/);
  });

  it("hellt nur die KDL-Infofelder auf und bewahrt die dunkleren Ton-in-Ton-Farben der übrigen Shows", () => {
    const rule = css.match(/\[data-musical-id="koenig-der-loewen"\][^{]+\{([^}]+)\}/)?.[1];
    expect(rule?.trim()).toBe("background: color-mix(in srgb, var(--musical-color) 82%, white);");
    expect(new Set(Array.from(css.matchAll(/data-musical-id="([^"]+)"/g), match => match[1]))).toEqual(new Set(["koenig-der-loewen", "dreihaselnuesse"]));
    expect(css).not.toContain("und-julia");
    expect(css).toContain("background: var(--musical-color-deep, #302d2a)");
    expect(contrast("#FFE32E", "#111111")).toBeGreaterThanOrEqual(4.5);
  });

  it("setzt nur Aschenbrödels Infoabschnitt auf Weiß mit kontraststarkem Blau, nicht die übrigen Bereiche", () => {
    const sectionRule = css.match(/\[data-musical-id="dreihaselnuesse"\] \.musical-show-facts \{([^}]+)\}/)?.[1];
    expect(sectionRule).toContain("--foreground: #ffffff;");
    expect(sectionRule).toContain("background: #0873e6;");
    const cardRule = css.match(/\[data-musical-id="dreihaselnuesse"\] \.musical-show-facts \.musical-show-facts-card \{([^}]+)\}/)?.[1];
    expect(cardRule?.trim()).toBe("background: #0869d4;");
    expect(contrast("#0873E6", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrast("#0869D4", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(css).not.toMatch(/mj-musical|und-julia|musical-tone-section|musical-detail-hero/);
  });

  it("zeigt Fakten und FAQ als stärker abgerundete Infofelder und bewahrt Inhalte und Akkordeon", () => {
    const markup = renderToStaticMarkup(<MusicalShowFacts facts={facts} provider="Stage Entertainment" faqItems={faqItems} />);
    expect(markup).toContain('data-visual-surface="facts"');
    expect(markup).toContain("Alles, was du wissen musst");
    expect(markup).toContain('class="musical-show-facts-card rounded-3xl p-8 text-center"');
    expect(markup).toContain("musical-show-facts-card rounded-3xl border-0 px-6");
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).toContain(faqItems[0].question);
    expect(markup).toContain("Deutsch");
    expect(markup).toContain("Stage Entertainment");
    expect(markup).not.toMatch(/hover:shadow|hover:text-gold|text-card-foreground|text-gold|text-foreground\/80/);
  });

  it("vererbt Schwarz oder Weiß sowohl an Faktenicons als auch FAQ-Pfeile", () => {
    const markup = renderToStaticMarkup(<MusicalShowFacts facts={facts} faqItems={faqItems} />);
    expect(markup).toContain('class="mb-4 flex justify-center text-foreground"');
    expect(markup).toContain("[&amp;&gt;svg]:text-foreground");
  });

  it.each(getActiveMusicals().map(show => show.id))("behält für %s mindestens 4,5:1 Text- und Iconkontrast auf beiden Flächen", id => {
    const { color, deep } = getMusicalVisualTheme(id);
    const foreground = getMusicalVisualThemeForeground(id);
    expect(["#FFFFFF", "#111111"]).toContain(foreground);
    expect(contrast(color, foreground)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(deep, foreground)).toBeGreaterThanOrEqual(4.5);
  });

  it("zeigt FAQ auch ohne Fakten und erzeugt bei vollständig leeren Inhalten keine Fläche", () => {
    const onlyFaq = renderToStaticMarkup(<MusicalShowFacts facts={[]} faqItems={faqItems} />);
    expect(onlyFaq).toContain(faqItems[0].question);
    expect(onlyFaq).not.toContain('data-testid="show-fact-card"');
    expect(renderToStaticMarkup(<MusicalShowFacts facts={[]} faqItems={[]} />)).toBe("");
  });
});
