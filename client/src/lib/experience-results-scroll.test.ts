import { describe, expect, it } from "vitest";
import { getExperienceResultsScrollOptions } from "./experience-results-scroll";

describe("Erlebniswelt-Einstieg direkt am ersten Keyvisual", () => {
  it.each([64, 80])("setzt den ersten Bildanfang 16px unter den %ipx-Header", (headerBottom) => {
    const anchorTop = 2400;
    const scrollY = 300;
    const result = getExperienceResultsScrollOptions({ anchorTop, scrollY, headerBottom, reducedMotion: false });
    expect(result).toEqual({ top: anchorTop + scrollY - headerBottom - 16, left: 0, behavior: "smooth" });
    const artworkTop = anchorTop + scrollY - result.top!;
    expect(artworkTop).toBe(headerBottom + 16);
    // Das Panel endet mit 40px Abstand vor dem Anker und bleibt damit hinter dem Header.
    expect(artworkTop - 40).toBeLessThan(headerBottom);
  });

  it("landet unabhängig von der bisherigen Scrollposition am gleichen Dokumentanker", () => {
    const base = { headerBottom: 64, reducedMotion: false };
    expect(getExperienceResultsScrollOptions({ ...base, anchorTop: 5000, scrollY: 0 }))
      .toEqual(getExperienceResultsScrollOptions({ ...base, anchorTop: 500, scrollY: 4500 }));
  });

  it("überspringt die Scrollanimation bei reduzierter Bewegung", () => {
    expect(getExperienceResultsScrollOptions({ anchorTop: 1000, scrollY: 0, headerBottom: 64, reducedMotion: true }).behavior)
      .toBe("instant");
  });

  it("begrenzt das Ziel nach oben auf den Dokumentanfang", () => {
    expect(getExperienceResultsScrollOptions({ anchorTop: 20, scrollY: 0, headerBottom: 80, reducedMotion: false }).top)
      .toBe(0);
  });
});
