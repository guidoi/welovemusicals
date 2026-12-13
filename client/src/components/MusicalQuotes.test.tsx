import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import MusicalQuotes from "./MusicalQuotes";
import { getActiveMusicals } from "@/lib/data";

const css = readFileSync(new URL("./MusicalQuotes.css", import.meta.url), "utf8");
const quotes = Array.from({ length: 4 }, (_, index) => ({ text: `Unverändertes Zitat ${index + 1}`, source: `Quelle ${index + 1}` }));

describe("Stimmen zur Show – Farbgebung", () => {
  it("verwendet nur lokal einfarbige Show- und Deep-Farben ohne Graufläche oder Schatten", () => {
    expect(css).toContain(".musical-quotes {");
    expect(css).toContain("--foreground: var(--musical-foreground, #ffffff)");
    expect(css).toContain("background: var(--musical-color, #423e3a)");
    expect(css).toContain(".musical-quotes .musical-quote-card");
    expect(css).toContain("background: var(--musical-color-deep, #302d2a)");
    expect(css).toContain("box-shadow: none;");
    expect(css).not.toMatch(/gradient|!important|\.musical-detail|data-musical-id/);
  });

  it("behält drei Zitate, Quellen, Reihenfolge und bisherige Geometrie unverändert bei", () => {
    const markup = renderToStaticMarkup(<MusicalQuotes quotes={quotes} />);
    expect(markup).toContain("Stimmen zur Show");
    expect(markup).toContain('data-visual-surface="quotes"');
    expect(markup).toContain('class="musical-quotes py-16 md:py-20 px-4"');
    expect(markup).toContain("grid grid-cols-1 md:grid-cols-3 gap-8");
    expect(markup).toContain("border border-transparent rounded-lg p-8");
    for (const quote of quotes.slice(0, 3)) {
      expect(markup).toContain(quote.text);
      expect(markup).toContain(quote.source);
    }
    expect(markup).not.toContain(quotes[3].text);
    expect(markup).not.toContain(quotes[3].source);
    expect(markup.indexOf(quotes[0].text)).toBeLessThan(markup.indexOf(quotes[1].text));
    expect(markup.indexOf(quotes[1].text)).toBeLessThan(markup.indexOf(quotes[2].text));
    expect(quotes).toHaveLength(4);
    expect(markup).not.toMatch(/bg-card|bg-gradient|border-border|text-gold|text-card-foreground|hover:shadow|href=/);
  });

  it.each(getActiveMusicals().filter(show => show.quotes?.length))("bewahrt sämtliche sichtbaren Pressestimmen von $id", show => {
    const markup = renderToStaticMarkup(<MusicalQuotes quotes={show.quotes!} />);
    expect((markup.match(/data-testid="musical-quote-card"/g) ?? []).length).toBe(Math.min(3, show.quotes!.length));
    for (const quote of show.quotes!.slice(0, 3)) {
      const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      expect(markup).toContain(escape(quote.text));
      expect(markup).toContain(escape(quote.source));
    }
  });

  it("zeigt ohne Zitate weiterhin keine Fläche", () => {
    expect(renderToStaticMarkup(<MusicalQuotes quotes={[]} />)).toBe("");
  });
});
