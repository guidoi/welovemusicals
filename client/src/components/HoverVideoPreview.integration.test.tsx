import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import MusicalGallery from "./MusicalGallery";
import InstagramEmbed from "./InstagramEmbed";
import { BURLESQUE_INSTAGRAM, DRACULA_CAST_INSTAGRAM } from "@/lib/musical-instagram";
import { getNewsBySlug } from "@/lib/news";

const state = vi.hoisted(() => ({ consent: null as null | { externalMedia: boolean }, settingsOpen: false, openSettings: vi.fn() }));
vi.mock("@/contexts/ConsentContext", () => ({ useConsent: () => state }));

function expectNoMetaAutoload(html: string) {
  expect(html).not.toMatch(/<iframe|<script|<source|preconnect|dns-prefetch|embed\.js/i);
  expect(html).not.toMatch(/\b(?:src|srcset|poster)=["'][^"']*(?:instagram\.com|cdninstagram\.com|facebook\.com|fbcdn\.net)/i);
  for (const tag of html.match(/<video\b[^>]*>/g) ?? []) {
    expect(tag).toContain('preload="none"');
    expect(tag).not.toMatch(/\bsrc=|autoplay/i);
  }
}

describe("editorial preview integration, separate from optional Meta embed", () => {
  it("shows Jan Ammann as the same Dracula poster in gallery and news without changing the reel or video", () => {
    const post = DRACULA_CAST_INSTAGRAM;
    expect(post.previewImage).toBe("https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/dracula-DhN9zThBxl6-jan-ammann-poster.webp");
    expect(post.previewAlt).toBe("Jan Ammann im offiziellen Dracula-Cast-Announcement");
    expect(post.url).toBe("https://www.instagram.com/reel/DhN9zThBxl6/");
    expect(post.previewVideo).toBe("https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/dracula-DhN9zThBxl6-preview.mp4");
    const article = getNewsBySlug("dracula-star-cast-borchert-ammann-strocchi-2027-2028")!;
    expect(article.instagram).toBe(post);
    state.consent = null;
    for (const html of [
      renderToStaticMarkup(<MusicalGallery images={[{ url: "/images/first.webp", alt: "Originalfoto" }]} instagramPosts={[post]} />),
      renderToStaticMarkup(<InstagramEmbed {...article.instagram!} account={article.instagram!.account!} />),
    ]) {
      expect(html).toContain(`src="${post.previewImage}"`);
      expect(html).toContain(`alt="${post.previewAlt}"`);
      expectNoMetaAutoload(html);
    }
    expect(BURLESQUE_INSTAGRAM.previewImage).toContain("burlesque-Dgu3OxZxm0u-poster.webp");
  });

  it.each([null, false, true])("shows own CDN poster with externalMedia=%s but still requires the explicit Instagram load click", value => {
    state.consent = value === null ? null : { externalMedia: value };
    for (const post of [DRACULA_CAST_INSTAGRAM, BURLESQUE_INSTAGRAM]) {
      const html = renderToStaticMarkup(<InstagramEmbed {...post} />);
      expectNoMetaAutoload(html);
      expect(html).toContain(`src="${post.previewImage}"`);
      expect(html).toContain("Die Vorschau lädt ohne Instagram-Verbindung.");
      expect(html).toContain("Der Beitrag lädt erst nach Zustimmung und Ladeklick.");
      expect(html).toContain(value ? "Instagram-Beitrag laden" : "Datenschutz-Einstellungen öffnen");
    }
    expect(state.openSettings).not.toHaveBeenCalled();
  });

  it("places the Dracula reel first and preserves photos after it with the same modal click target", () => {
    const photos = [{ url: "/images/first.webp", alt: "Originalfoto © Foto" }];
    const html = renderToStaticMarkup(<MusicalGallery images={photos} instagramPosts={[DRACULA_CAST_INSTAGRAM]} />);
    expectNoMetaAutoload(html);
    expect(html.indexOf(DRACULA_CAST_INSTAGRAM.previewImage!)).toBeLessThan(html.indexOf('src="/images/first.webp"'));
    expect(html).toContain('data-testid="gallery-instagram"');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain("Kurze stumme Vorschau");
  });

  it("renders notice only when supplied, between existing heading and rail", () => {
    const images = [{ url: "/images/first.webp", alt: "Originalfoto" }];
    const notice = "Die Fotos zeigen die Londoner Produktion.";
    const html = renderToStaticMarkup(<MusicalGallery images={images} notice={notice} />);
    expect(html.indexOf("Bühne &amp; Backstage")).toBeLessThan(html.indexOf(notice));
    expect(html.indexOf(notice)).toBeLessThan(html.indexOf('data-testid="gallery-rail"'));
    expect(html).toContain('class="text-sm leading-relaxed text-white text-center max-w-3xl mx-auto mb-6"');
    expect(renderToStaticMarkup(<MusicalGallery images={images} />)).not.toContain(notice);
  });
});
