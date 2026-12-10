import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const carousel = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");

describe("Startseiten-LCP-Bild", () => {
  it("priorisiert nur den ersten Show-Slide und reserviert eine stabile Bildfläche", () => {
    expect(homeSource).toContain("<HomeShowCarousel");
    expect(carousel).toContain('fetchPriority={hasAdvanced ? "auto" : "high"}');
    expect(carousel).toContain('loading={hasAdvanced ? "lazy" : "eager"}');
    expect(carousel).toContain('decoding="async"');
    expect(carousel).toContain('sizes="100vw"');
    expect(carousel).toContain("h-[60vh] md:h-[70vh]");
    expect(carousel).toContain("min-h-[26rem] md:min-h-[32rem]");
  });
});
