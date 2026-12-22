import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getActiveMusicals, musicals, type Musical } from "@/lib/data";
import { getTrailerThumbnail } from "@/lib/youtube-thumbnails";
import MusicalDetail from "./MusicalDetail";

const state = vi.hoisted(() => ({ slug: "", externalMedia: false, openSettings: vi.fn() }));

vi.mock("wouter", () => ({
  useParams: () => ({ slug: state.slug }),
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));
vi.mock("@/contexts/PricingContext", async () => {
  const { musicals } = await import("@/lib/data");
  return { useManagedMusicals: () => ({ musicals, isLoading: false }) };
});
vi.mock("@/contexts/ConsentContext", () => ({
  useConsent: () => ({
    consent: { externalMedia: state.externalMedia, analytics: false, affiliate: false },
    openSettings: state.openSettings,
  }),
}));
vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

const newTrailers = [
  { id: "burlesque", videoId: "N8YANNLQwAM" },
  { id: "dreihaselnuesse", videoId: "wIj7Abaa4Bs" },
  { id: "der-kleine-lord", videoId: "KgfpQnHH_Jg" },
] as const;
const newIds = new Set<string>(newTrailers.map(({ id }) => id));
const source = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");

beforeEach(() => {
  state.externalMedia = false;
  state.openSettings.mockClear();
  vi.stubGlobal("React", React);
  vi.stubGlobal("fetch", vi.fn(() => { throw new Error("Unexpected network request in new trailer regression"); }));
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-22T12:00:00"));
});
afterEach(() => {
  expect(globalThis.fetch).not.toHaveBeenCalled();
  expect(state.openSettings).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

function renderShow(musical: Musical) {
  state.slug = musical.slug;
  return renderToStaticMarkup(<MusicalDetail />);
}

function section(html: string, testId: string) {
  const start = html.indexOf(`data-testid="${testId}"`);
  expect(start).toBeGreaterThan(-1);
  const end = html.indexOf("</section>", start);
  expect(end).toBeGreaterThan(start);
  return html.slice(start, end);
}

function escapedText(text: string) {
  return renderToStaticMarkup(<>{text}</>);
}

describe("Neue ShowSlot-Trailer am oberen Keyvisualplatz", () => {
  it.each(newTrailers)("verwendet für $id exakt die freigegebene zentrale ID und das vorhandene sichere Showposter", ({ id, videoId }) => {
    const musical = musicals.find((candidate) => candidate.id === id)!;
    expect(musical.youtubeTrailerId).toBe(videoId);
    const poster = getTrailerThumbnail(videoId);
    expect(poster).toBe(musical.heroImage);
    const url = new URL(poster!);
    expect(["files.manuscdn.com", "d2xsxph8kpxj0f.cloudfront.net"]).toContain(url.hostname);
    expect(url.pathname).toMatch(/\.webp$/);
    expect(poster).not.toMatch(/youtube|ytimg|instagram|fbcdn/i);
  });

  it.each(newTrailers)("rendert $id einmal vor Kurztext, Einblicken und Terminen, ohne untere oder mobile Duplikate", ({ id }) => {
    const musical = musicals.find((candidate) => candidate.id === id)!;
    const html = renderShow(musical);
    const intro = section(html, "show-short-introduction");
    expect(html.match(/data-testid="introduction-trailer"/g)).toHaveLength(1);
    expect(html.match(/aria-label="Video abspielen:/g)).toHaveLength(1);
    expect(html.match(/data-testid="youtube-embed-caption"/g)).toHaveLength(1);
    expect(intro).toContain('data-testid="youtube-embed-caption"');
    expect(intro).toContain(`aria-label="Video abspielen: ${escapedText(musical.title)} Trailer"`);
    expect(intro).toContain(`src="${musical.heroImage}"`);
    expect(intro).toContain('loading="eager"');
    expect(intro.indexOf('data-testid="introduction-trailer"')).toBeLessThan(intro.indexOf(escapedText(musical.description)));
    expect(html.indexOf('data-testid="introduction-trailer"')).toBeLessThan(html.indexOf("Einblicke in die Show"));
    expect(html.indexOf('data-testid="introduction-trailer"')).toBeLessThan(html.indexOf('data-testid="show-tour-dates"'));
    expect(html).not.toContain('data-testid="desktop-trailer-section"');
    expect(html).not.toContain('data-testid="mobile-inline-trailer"');
    // The former desktop/mobile ticket-linked keyvisual is replaced, not repeated.
    expect(html).not.toContain(`title="Tickets für ${escapedText(musical.title)} über`);
    expect(html).not.toContain('sizes="(min-width: 1024px) 28vw, 100vw"');
  });

  it.each([390, 1440])("verwendet bei %ipx denselben sichtbaren DOM-Slot: mobil vor dem Text, Desktop linke Keyvisualspalte", (width) => {
    // SSR is viewport-independent; these source guards cover the responsive CSS contract.
    vi.stubGlobal("innerWidth", width);
    expect(source).toContain('className="grid grid-cols-1 lg:grid-cols-3 gap-10"');
    expect(source).toContain('<div className="lg:col-span-1" data-testid="introduction-trailer">');
    expect(source).toContain('<div className="lg:col-span-2 flex items-center">');
    for (const { id } of newTrailers) {
      const html = renderShow(musicals.find((candidate) => candidate.id === id)!);
      const intro = section(html, "show-short-introduction");
      const trailer = intro.slice(intro.indexOf('data-testid="introduction-trailer"'), intro.indexOf('class="lg:col-span-2'));
      expect(trailer).not.toMatch(/(?:lg|md):hidden|(?:class="|\s)hidden(?:\s|")|order-\d/);
      expect(html.match(/aria-label="Video abspielen:/g)).toHaveLength(1);
    }
  });

  it.each([false, true])("lädt bei externer Medienzustimmung=%s ohne zusätzlichen Playklick weder Player noch externe Vorschaudienste", (externalMedia) => {
    state.externalMedia = externalMedia;
    for (const { id } of newTrailers) {
      const html = renderShow(musicals.find((candidate) => candidate.id === id)!);
      const intro = section(html, "show-short-introduction");
      expect(intro).not.toContain("<iframe");
      expect(intro).not.toMatch(/(?:src|href)="[^\"]*(?:youtube|youtu\.be|ytimg|instagram|facebook|fbcdn)/i);
      expect(intro).toContain('role="button"');
      expect(intro).toContain('tabindex="0"');
      if (!externalMedia) expect(intro).toContain("Externe Medien &amp; Schriftarten");
      expect(html).not.toMatch(/<link\b[^>]*(?:youtube|ytimg|instagram|facebook|fbcdn)/i);
    }
  });

  it.each(getActiveMusicals().filter((musical) => !newIds.has(musical.id))) ("behält obere Keyvisuals und bisherige Trailerpositionen für $id bei", (musical) => {
    const html = renderShow(musical);
    const intro = section(html, "show-short-introduction");
    expect(html).not.toContain('data-testid="introduction-trailer"');
    expect(intro).not.toContain("Video abspielen:");
    expect(intro).toContain('class="hidden lg:block lg:col-span-1 order-1 lg:order-1"');
    expect(intro).toContain('sizes="(min-width: 1024px) 28vw, 100vw"');
    if (musical.youtubeTrailerId) {
      expect(html.match(/data-testid="desktop-trailer-section"/g)).toHaveLength(1);
      expect(html.match(/data-testid="mobile-inline-trailer"/g)).toHaveLength(1);
      expect(html.indexOf('data-testid="desktop-trailer-section"')).toBeGreaterThan(html.indexOf('data-testid="show-full-description"'));
      expect(html.indexOf('data-testid="mobile-inline-trailer"')).toBeGreaterThan(html.indexOf('data-testid="show-full-description"'));
    } else {
      expect(html).not.toContain('data-testid="desktop-trailer-section"');
      expect(html).not.toContain('data-testid="mobile-inline-trailer"');
    }
  });
});
