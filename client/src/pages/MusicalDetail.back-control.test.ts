import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const carousel = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const back = source.slice(source.indexOf("{/* Floating Back Button */}"), source.indexOf("{/* Hero */}"));

describe("Detail-Zurückbutton im transparenten Sliderpfeil-Stil", () => {
  it("verlinkt weiterhin intern zur Übersicht und ist verständlich beschriftet", () => {
    expect(back).toContain('href="/"');
    expect(back).toContain('aria-label="Zurück zur Übersicht"');
    expect(back).toContain('data-testid="detail-back-control"');
    expect(back).toContain("fixed top-24 md:top-20 left-4 z-50");
  });

  it("verwendet die weiße Kreislinie und transparente Füllung statt Gold auf schwarzer Fläche", () => {
    for (const token of ["rounded-full", "border-white/45", "bg-transparent", "text-white", "transition-colors", "duration-150", "hover:border-gold", "hover:bg-white/10", "hover:text-gold"]) {
      expect(back).toContain(token);
      expect(carousel).toContain(token);
    }
    expect(back).not.toMatch(/bg-black|backdrop-blur|shadow-lg|border-gold\/35/);
    expect(back).not.toContain("<ArrowLeft");
  });

  it("gleicht Chevron, Größen und Tastaturfokus an die Sliderpfeile an", () => {
    expect(back).toContain('<ChevronLeft className="h-6 w-6 md:h-8 md:w-8" aria-hidden="true" />');
    expect(carousel).toContain('<ChevronLeft className="h-6 w-6 md:h-8 md:w-8" aria-hidden="true" />');
    for (const token of ["min-h-11", "min-w-11", "h-11", "w-11", "md:h-14", "md:w-14", "focus-visible:outline-2", "focus-visible:outline-offset-2", "motion-reduce:transition-none"]) {
      expect(back).toContain(token);
      expect(carousel).toContain(token);
    }
  });
});
