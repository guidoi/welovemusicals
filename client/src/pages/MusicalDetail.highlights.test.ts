import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const highlights = source.slice(source.indexOf("{/* USP-Box"), source.indexOf("{/* Ticket CTA"));

describe("Das erwartet dich – offene Showfarbfläche auf allen Musicalseiten", () => {
  it("behält die gemeinsame Showfläche und die vorhandene dynamische Ausspielung", () => {
    expect(highlights).toContain('data-visual-surface="highlights" data-testid="show-highlights" className="musical-tone-section py-8 md:py-10"');
    expect(highlights).toContain("musical.uspItems && musical.uspItems.length > 0");
    expect(highlights).toContain("musical.uspItems.map((usp, i)");
    expect(highlights).not.toMatch(/musical\.id\s*===/);
  });

  it("entfernt den inneren Kasten, Trennlinien und sämtliche zusätzlichen Hintergründe", () => {
    expect(highlights).not.toMatch(/border|borderRight|borderBottom|bg-|from-gold|to-transparent|shadow|rounded-sm/);
    expect(highlights).toContain('className="overflow-hidden"');
    expect(highlights).toContain('className="px-6 pt-6 pb-4"');
  });

  it("bewahrt alle Inhalte, Icons, Reihenfolge und responsive Anordnung", () => {
    expect(highlights).toContain("Das erwartet dich");
    expect(highlights).toContain("Warum {musical.title} ein Erlebnis der Extraklasse ist");
    expect(highlights).toContain("{usp.title}");
    expect(highlights).toContain("{usp.text}");
    expect(highlights).toContain('grid grid-cols-1 sm:grid-cols-2 gap-0');
    expect(highlights).toContain('iconMap[usp.icon] ?? <Star className="w-5 h-5" />');
  });

  it("zeigt Icons ohne technische Innenkästen im vorhandenen Showkontrast", () => {
    expect(highlights).toContain('className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center text-foreground"');
    expect(highlights).not.toContain("bg-gold/15");
    expect(highlights).not.toContain("bg-muted");
    expect(highlights).not.toContain("bg-card");
  });

  it("zeigt ausschließlich KDL-Highlights auf der lokalen Contentfarbe ohne gedämpften Verlauf", () => {
    const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
    const selector = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="koenig-der-loewen"] [data-visual-surface="highlights"]';
    expect(css.split(selector)).toHaveLength(2);
    const rule = css.slice(css.indexOf(selector)).match(/^[^{]+\{([^}]+)\}/)?.[1] ?? "";
    expect(rule.trim().split("\n").map(line => line.trim())).toEqual([
      "background-color: var(--musical-color);",
      "background-image: none;",
    ]);
    expect(rule).not.toMatch(/opacity|filter|shadow|padding|margin|foreground/);
  });
});
