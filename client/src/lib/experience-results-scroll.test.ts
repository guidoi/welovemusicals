import { afterEach, describe, expect, it, vi } from "vitest";
import { getExperienceResultsScrollOptions } from "./experience-results-scroll";

/** Minimal layout mocks: no browser/animation timing is needed for these regressions. */
function element(properties: Partial<HTMLElement> = {}): HTMLElement {
  return {
    id: "",
    offsetTop: 0,
    offsetHeight: 0,
    clientTop: 0,
    offsetParent: null,
    children: [],
    querySelector: vi.fn(() => null),
    getBoundingClientRect: vi.fn(() => ({ top: 0, bottom: 0 })),
    ...properties,
  } as unknown as HTMLElement;
}

function resultGrid(entryY = 0): HTMLElement {
  const grid = element({
    offsetTop: 1800,
    getBoundingClientRect: vi.fn(() => ({ top: 300, bottom: 900 }) as DOMRect),
  });
  const card = element({
    id: "musical-first",
    offsetParent: grid,
    clientTop: 1,
    getBoundingClientRect: vi.fn(() => ({ top: 300 + entryY, bottom: 800 + entryY }) as DOMRect),
  });
  const artwork = element({
    offsetParent: card,
    getBoundingClientRect: vi.fn(() => ({ top: 301 + entryY, bottom: 600 + entryY }) as DOMRect),
  });
  Object.assign(card, { querySelector: vi.fn(() => artwork) });
  Object.assign(grid, { children: [element({ id: "not-a-result" }), card, element({ id: "musical-second", offsetTop: 600 })] });
  return grid;
}

function stickyBar({ top = 64, height = 49, entryY = 0, position = "fixed", display = "block", visibility = "visible", opacity = "1" } = {}): HTMLElement {
  const bar = element({
    offsetTop: top,
    offsetHeight: height,
    getBoundingClientRect: vi.fn(() => ({ top: top + entryY, bottom: top + height + entryY }) as DOMRect),
  });
  vi.stubGlobal("window", {
    getComputedStyle: vi.fn(() => ({ position, display, visibility, opacity })),
  });
  return bar;
}

afterEach(() => vi.unstubAllGlobals());

const committedGeometry = { anchorTop: 250, scrollY: 1500, headerBottom: 64, reducedMotion: false };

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

  it.each([0, 12, 30])("verwendet das erste tatsächliche Artwork statt Leeranker und ignoriert %ipx Motion-Entry", (entryY) => {
    const grid = resultGrid(entryY);
    const result = getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: grid });
    expect(result.top).toBe(1721);
    expect(1801 - result.top!).toBe(64 + 16);
    const firstCard = grid.children[1] as HTMLElement;
    const artwork = firstCard.querySelector<HTMLElement>('[data-testid="teaser-image"]')!;
    expect(artwork.getBoundingClientRect).not.toHaveBeenCalled();
    expect(firstCard.getBoundingClientRect).not.toHaveBeenCalled();
  });

  it("misst stabil, wenn Grid und Card denselben offsetParent haben und das Artwork verschachtelt ist", () => {
    const body = element({ offsetTop: 10, clientTop: 2 });
    const grid = element({ offsetTop: 1800, offsetParent: body, getBoundingClientRect: vi.fn(() => ({ top: 300 }) as DOMRect) });
    const card = element({ id: "musical-first", offsetTop: 1800, offsetParent: body });
    const artworkContainer = element({ offsetTop: 1800, offsetParent: body, clientTop: 1 });
    const artwork = element({ offsetTop: 4, offsetParent: artworkContainer });
    Object.assign(card, { querySelector: vi.fn(() => artwork) });
    Object.assign(grid, { children: [card] });
    const result = getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: grid });
    expect(1805 - result.top!).toBe(64 + 16);
  });

  it("behält den Leeranker als Fallback für einen noch fehlenden oder leeren Ergebnisgrid", () => {
    const expected = getExperienceResultsScrollOptions(committedGeometry);
    expect(getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: null })).toEqual(expected);
    expect(getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: element() })).toEqual(expected);
  });

  it("nutzt bei einem fehlenden Artwork die animationsfreie Oberkante der ersten Ergebniskarte", () => {
    const grid = resultGrid(30);
    Object.assign(grid.children[1], { querySelector: vi.fn(() => null) });
    expect(getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: grid }).top).toBe(1720);
  });

  it.each([
    { headerBottom: 64, top: 64, height: 49 },
    { headerBottom: 80, top: 80, height: 61 },
    { headerBottom: 72, top: 72, height: 85 },
  ])("lässt das Artwork 16px unter Header und gemessener Filterleiste bei $headerBottom/$height px frei", ({ headerBottom, top, height }) => {
    const result = getExperienceResultsScrollOptions({
      ...committedGeometry,
      headerBottom,
      resultGrid: resultGrid(30),
      stickyFilterBar: stickyBar({ top, height }),
    });
    expect(1801 - result.top!).toBe(top + height + 16);
  });

  it.each(["0", "0.5", "1"])("reserviert auch bei Opacity %s die finale Leistenunterkante während Entry/Exit", (opacity) => {
    const result = getExperienceResultsScrollOptions({
      ...committedGeometry,
      resultGrid: resultGrid(12),
      stickyFilterBar: stickyBar({ entryY: -10, opacity }),
    });
    expect(1801 - result.top!).toBe(113 + 16);
  });

  it("berücksichtigt auch eine temporär weiter unten sichtbare Leistenunterkante", () => {
    const result = getExperienceResultsScrollOptions({
      ...committedGeometry,
      resultGrid: resultGrid(),
      stickyFilterBar: stickyBar({ entryY: 4 }),
    });
    expect(1801 - result.top!).toBe(117 + 16);
  });

  it.each([
    { position: "static" },
    { display: "none" },
    { visibility: "hidden" },
  ])("ignoriert nicht verdeckende Leisten: %j", (style) => {
    const result = getExperienceResultsScrollOptions({
      ...committedGeometry,
      resultGrid: resultGrid(),
      stickyFilterBar: stickyBar(style),
    });
    expect(1801 - result.top!).toBe(64 + 16);
  });

  it("verkleinert den Headerabstand nicht, wenn eine Leiste hinter seiner Unterkante liegt", () => {
    const result = getExperienceResultsScrollOptions({
      ...committedGeometry,
      resultGrid: resultGrid(),
      stickyFilterBar: stickyBar({ top: 0, height: 40 }),
    });
    expect(1801 - result.top!).toBe(64 + 16);
  });

  it("berechnet bei wiederholter Auswahl/Scrollposition dieselbe finale Artworkposition", () => {
    const grid = resultGrid(30);
    const first = getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: grid });
    Object.assign(grid, { getBoundingClientRect: vi.fn(() => ({ top: 1800 - first.top!, bottom: 2400 - first.top! }) as DOMRect) });
    const repeat = getExperienceResultsScrollOptions({ ...committedGeometry, resultGrid: grid, scrollY: first.top! });
    expect(repeat).toEqual(first);
  });
});
