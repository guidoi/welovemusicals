import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import YouTubeEmbed from "./YouTubeEmbed";

const state = vi.hoisted(() => ({ externalMedia: false, openSettings: vi.fn() }));

vi.mock("@/contexts/ConsentContext", () => ({
  useConsent: () => ({
    consent: { externalMedia: state.externalMedia },
    openSettings: state.openSettings,
  }),
}));

const title = "Ein langer Musical-Trailer-Titel";
const notice = "Mit „Externe Medien &amp; Schriftarten“ lädst du YouTube und stimmst der Datenübertragung an YouTube zu.";
const captionVideoIds = ["N8YANNLQwAM", "wIj7Abaa4Bs", "KgfpQnHH_Jg"];

beforeEach(() => {
  state.externalMedia = false;
  state.openSettings.mockClear();
});

describe("YouTubeEmbed captionBelow", () => {
  it.each(captionVideoIds)("zeigt für %s genau einen lesbaren Titel und Hinweis unter dem unverdeckten Poster im selben Clicktarget", (videoId) => {
    const html = renderToStaticMarkup(<YouTubeEmbed videoId={videoId} title={title} captionBelow eagerThumbnail />);
    const captionStart = html.indexOf('data-testid="youtube-embed-caption"');
    const caption = html.slice(captionStart);
    const poster = html.slice(html.indexOf('style="padding-bottom:56.25%"'), captionStart);

    expect(captionStart).toBeGreaterThan(-1);
    expect(html.match(/<p\b[^>]*>Ein langer Musical-Trailer-Titel<\/p>/g)).toHaveLength(1);
    expect(html.split(notice)).toHaveLength(2);
    expect(caption).toContain(title);
    expect(caption).toContain(notice);
    expect(caption).not.toContain("absolute");
    expect(caption).not.toContain("line-clamp");
    expect(poster).toContain("<img");
    expect(poster).toContain('loading="eager"');
    expect(poster).toContain("lucide-play");
    expect(poster).not.toContain(title);
    expect(poster).not.toContain(notice);
    // Both the image and play icon are inside the 16:9 poster, closed before its sibling caption.
    expect(poster).toMatch(/<\/svg><\/div><\/div><\/div><\/div><div $/);
    expect(html.match(/role="button"/g)).toHaveLength(1);
    expect(html.match(/tabindex="0"/g)).toHaveLength(1);
    expect(html).not.toContain("<button");
    expect(html).not.toContain("<iframe");
    expect(html).not.toMatch(/(?:src|href)="[^"]*(?:youtube|youtu\.be|ytimg|instagram|facebook|fbcdn)/i);
    expect(state.openSettings).not.toHaveBeenCalled();
  });

  it.each([false, true])("behält bei externalMedia=%s das ursprüngliche Default-Overlay bei", (externalMedia) => {
    state.externalMedia = externalMedia;
    const html = renderToStaticMarkup(<YouTubeEmbed videoId="N8YANNLQwAM" title={title} />);
    const explicitDefault = renderToStaticMarkup(<YouTubeEmbed videoId="N8YANNLQwAM" title={title} captionBelow={false} />);

    expect(html).toBe(explicitDefault);
    expect(html).not.toContain('data-testid="youtube-embed-caption"');
    expect(html).toContain('class="text-sm font-medium text-white/90 line-clamp-1 drop-shadow"');
    expect(html).toContain(`class="absolute bottom-0 left-0 right-0 p-4 ${externalMedia ? "" : "pb-20"}"`);
    if (externalMedia) {
      expect(html).not.toContain(notice);
    } else {
      expect(html).toContain('class="absolute inset-x-5 bottom-5 flex items-start gap-2 rounded-sm border border-white/15 bg-black/55 p-3 text-left text-xs leading-relaxed text-white/80 backdrop-blur-sm"');
      expect(html.split(notice)).toHaveLength(2);
    }
  });

  it.each(captionVideoIds)("zeigt für %s nach Einwilligung keinen Hinweis und lädt ohne bewussten Playklick noch keinen Player", (videoId) => {
    state.externalMedia = true;
    const html = renderToStaticMarkup(<YouTubeEmbed videoId={videoId} title={title} captionBelow />);

    expect(html).toContain('data-testid="youtube-embed-caption"');
    expect(html.match(/<p\b[^>]*>Ein langer Musical-Trailer-Titel<\/p>/g)).toHaveLength(1);
    expect(html).not.toContain(notice);
    expect(html).not.toContain("lucide-shield-check");
    expect(html).not.toContain("<iframe");
    expect(html).not.toMatch(/(?:src|href)="[^"]*(?:youtube|youtu\.be|ytimg|instagram|facebook|fbcdn)/i);
    expect(state.openSettings).not.toHaveBeenCalled();
  });

  it("aktiviert captionBelow ausschließlich im neuen oberen introduction-trailer-Slot", () => {
    const source = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(source.match(/\bcaptionBelow\b/g)).toHaveLength(1);
    expect(source).toContain('<div className="lg:col-span-1" data-testid="introduction-trailer">\n                <YouTubeEmbed videoId={musical.youtubeTrailerId!} title={`${musical.title} Trailer`} eagerThumbnail captionBelow />');
  });
});
