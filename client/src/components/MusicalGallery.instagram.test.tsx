import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { musicals, type MusicalGalleryImage } from "@/lib/data";
import {
  DRACULA_CAST_INSTAGRAM,
  getMusicalInstagramPosts,
  type MusicalInstagramPost,
} from "@/lib/musical-instagram";
import { getNewsBySlug } from "@/lib/news";
import MusicalGallery from "./MusicalGallery";

const consentState = vi.hoisted(() => ({
  consent: null as null | {
    analytics: boolean;
    affiliateTracking: boolean;
    externalMedia: boolean;
  },
  settingsOpen: false,
  openSettings: vi.fn(),
}));

vi.mock("@/contexts/ConsentContext", () => ({
  useConsent: () => consentState,
}));

const css = readFileSync(new URL("./MusicalGallery.css", import.meta.url), "utf8");
const gallerySource = readFileSync(new URL("./MusicalGallery.tsx", import.meta.url), "utf8");
const detailSource = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
const newsSource = readFileSync(new URL("../pages/NewsArticle.tsx", import.meta.url), "utf8");
const images: MusicalGalleryImage[] = [
  { url: "https://images.example.com/first.webp", alt: "Erste Originalszene © Fotografin" },
  { url: "https://images.example.com/second.webp", alt: "Zweite Originalszene" },
];
const posts = getMusicalInstagramPosts("dracula");
const normalizeRadixIds = (html: string) => html.replace(/radix-[^" ]+/g, "radix-id");
const tileButtons = (html: string) => html.match(/<button\b[^>]*data-testid="gallery-(?:photo|instagram)"[^>]*>[\s\S]*?<\/button>/g) ?? [];
const imageTags = (html: string) => html.match(/<img\b[^>]*>/g) ?? [];
const dotButtons = (html: string) => html.match(/<button\b[^>]*class="musical-gallery-dot"[^>]*>/g) ?? [];

function expectNoMetaResources(html: string, photoCount: number) {
  expect(html).not.toMatch(/<iframe\b|<script\b|<link\b/i);
  expect(html).not.toMatch(/preconnect|dns-prefetch|embed\.js|\/embed\//i);
  expect(html).not.toMatch(/\b(?:src|srcset|poster)=["'][^"']*(?:instagram\.com|cdninstagram\.com|facebook\.com|fbcdn\.net|fbsbx\.com)/i);
  expect(html).not.toMatch(/url\([^)]*(?:instagram|facebook|fbcdn)/i);
  const photos = tileButtons(html).filter(tile => tile.includes('data-testid="gallery-photo"'));
  expect(photos.flatMap(imageTags)).toHaveLength(photoCount);
  const reelImages = tileButtons(html).filter(tile => tile.includes('data-testid="gallery-instagram"')).flatMap(imageTags);
  reelImages.forEach(tag => expect(tag).toContain('src="https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/'));
  (html.match(/<video\b[^>]*>/g) ?? []).forEach(tag => {
    expect(tag).toContain('preload="none"');
    expect(tag).not.toMatch(/\bsrc=|autoplay/i);
  });
  expect(consentState.openSettings).not.toHaveBeenCalled();
}

beforeEach(() => {
  consentState.consent = null;
  consentState.settingsOpen = false;
  consentState.openSettings.mockClear();
});

describe("MusicalGallery – verifizierte Instagram-Einblicke im SSR", () => {
  it("zeigt das verifizierte Dracula-Reel zuerst und danach alle originalen Fotos unverändert", () => {
    const dracula = musicals.find(musical => musical.id === "dracula")!;
    const photos = dracula.gallery!;
    expect(photos.length).toBeGreaterThan(0);
    expect(posts).toEqual([DRACULA_CAST_INSTAGRAM]);

    const html = renderToStaticMarkup(<MusicalGallery images={photos} instagramPosts={posts} />);
    const tiles = tileButtons(html);
    expect(tiles).toHaveLength(photos.length + 1);
    expect(tiles.map(tile => tile.match(/data-testid="([^"]+)"/)?.[1])).toEqual([
      "gallery-instagram",
      ...photos.map(() => "gallery-photo"),
    ]);
    expect(tiles[0]).toContain(DRACULA_CAST_INSTAGRAM.title);
    expect(tiles[0]).toContain(DRACULA_CAST_INSTAGRAM.account);
    expect(tiles[0]).toContain(`src="${DRACULA_CAST_INSTAGRAM.previewImage}"`);
    expect(tiles.slice(1).flatMap(imageTags).map(tag => tag.match(/\bsrc="([^"]+)"/)?.[1])).toEqual(photos.map(photo => photo.url));
    photos.forEach((photo, index) => {
      const tag = imageTags(tiles[index + 1])[0];
      expect(tag).toContain(`alt="${photo.alt}"`);
      expect(tag).toContain('loading="lazy"');
      expect(tag).toContain('decoding="async"');
      expect(tiles[index + 1]).toContain('aria-haspopup="dialog"');
    });
    expect(tiles[0]).toContain('aria-haspopup="dialog"');
    expect(tiles[0]).not.toMatch(/<iframe\b/i);
    expect(html).toContain("Bühne &amp; Backstage");
    expectNoMetaResources(html, photos.length);
  });

  it("zeigt Burlesque nur mit elf UK-Fotos unter Bühne & Backstage, behält aber oberen Trailer und News-Reel", () => {
    const show = musicals.find(musical => musical.id === "burlesque")!;
    const verifiedPosts = getMusicalInstagramPosts("burlesque");
    expect(verifiedPosts).toEqual([]);
    const html = renderToStaticMarkup(<MusicalGallery images={show.gallery!} instagramPosts={verifiedPosts} notice={show.galleryNotice} />);
    const tiles = tileButtons(html);
    expect(tiles).toHaveLength(11);
    expect(tiles.every(tile => tile.includes('data-testid="gallery-photo"'))).toBe(true);
    expect(tiles.flatMap(imageTags).map(tag => tag.match(/\bsrc="([^"]+)"/)?.[1])).toEqual(show.gallery!.map(photo => photo.url));
    expect(dotButtons(html)[0]).toContain('aria-label="Bild 1"');
    expect(html).toContain("Bühne &amp; Backstage");
    expect(html).not.toContain("Einblicke in die Show");
    expect(html).not.toContain('data-testid="gallery-instagram"');
    expect(html).toContain(show.galleryNotice!);
    expect(show.youtubeTrailerId).toBe("N8YANNLQwAM");
    expect(getNewsBySlug("burlesque-musical-tour-2028")!.instagram?.url).toBe("https://www.instagram.com/reel/Dgu3OxZxm0u/");
    expectNoMetaResources(html, 11);
  });

  it("verwendet für Fotos und Reel dieselbe 3:4-Rail und weiße Navigation mit gemischtem Total", () => {
    const html = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={posts} />);
    tileButtons(html).forEach(tile => expect(tile).toMatch(/class="[^"]*\bmusical-gallery-card\b/));
    expect(css).toMatch(/\.musical-gallery-card\s*\{[^}]*aspect-ratio: 3 \/ 4/);
    expect(css).toMatch(/\.musical-gallery-arrow\s*\{[^}]*color: #fff/);
    expect(css).toMatch(/\.musical-gallery-dot span\s*\{[^}]*background: #fff/);
    expect(css).toContain('.musical-gallery-dot[aria-current="true"] span { opacity: 1; }');
    expect(dotButtons(html)).toHaveLength(images.length + posts.length);
    expect(html).toContain('aria-label="Vorheriger Einblick"');
    expect(html).toContain('aria-label="Nächster Einblick"');
    expect(html).toContain('aria-label="Einblick auswählen"');
    expect(dotButtons(html).map(button => button.match(/aria-label="([^"]+)"/)?.[1])).toEqual([
      "Instagram-Beitrag 1",
      "Bild 1",
      "Bild 2",
    ]);
    expect(dotButtons(html)[0]).toContain('aria-current="true"');
    expect(html).toContain('aria-live="polite">1 / 3');
  });

  it.each([0, 1, 2, 7, 21])("ergänzt das Reel nach beliebig vielen (%i) Fotos statt Fotos zu ersetzen oder abzuschneiden", (count) => {
    const photos = Array.from({ length: count }, (_, index) => ({
      url: `https://images.example.com/scene-${index + 1}.webp`,
      alt: `Originalaufnahme ${index + 1}`,
    }));
    const html = renderToStaticMarkup(<MusicalGallery images={photos} instagramPosts={posts} />);
    expect(tileButtons(html).map(tile => tile.match(/data-testid="([^"]+)"/)?.[1])).toEqual([
      "gallery-instagram",
      ...photos.map(() => "gallery-photo"),
    ]);
    expect(tileButtons(html).slice(1).flatMap(imageTags).map(tag => tag.match(/\bsrc="([^"]+)"/)?.[1])).toEqual(photos.map(photo => photo.url));
    if (count > 0) {
      expect(dotButtons(html)).toHaveLength(count + posts.length);
      expect(html).toContain(`aria-live="polite">1 / ${count + posts.length}`);
    } else {
      expect(html).toContain('data-testid="musical-gallery"');
      expect(dotButtons(html)).toHaveLength(0);
    }
  });

  it.each([null, false, true])("erzeugt vor Ladeklick auch bei externalMedia=%s keinen Meta-Request-Inhalt", (externalMedia) => {
    consentState.consent = externalMedia === null ? null : {
      analytics: false,
      affiliateTracking: false,
      externalMedia,
    };
    const html = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={posts} />);
    expect(html).toContain('data-testid="gallery-instagram"');
    expect(html).not.toContain('data-testid="gallery-instagram-lightbox"');
    expectNoMetaResources(html, images.length);
  });

  it("bewahrt Foto-only-Markup und bisherige Labels bei fehlenden oder leeren Posts (ohne variable Radix-IDs)", () => {
    const photoOnly = renderToStaticMarkup(<MusicalGallery images={images} />);
    const emptyPosts = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={[]} />);
    const undefinedPosts = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={undefined} />);
    expect(normalizeRadixIds(emptyPosts)).toBe(normalizeRadixIds(photoOnly));
    expect(normalizeRadixIds(undefinedPosts)).toBe(normalizeRadixIds(photoOnly));
    expect(photoOnly).toContain('aria-label="Vorheriges Bild"');
    expect(photoOnly).toContain('aria-label="Nächstes Bild"');
    expect(photoOnly).toContain('aria-label="Bild auswählen"');
    images.forEach((photo, index) => {
      expect(photoOnly).toContain(`aria-label="Bild ${index + 1}"`);
      expect(photoOnly).toContain(`aria-label="Foto ${index + 1} vollständig anzeigen: ${photo.alt}"`);
    });
    expect(photoOnly).toContain('aria-live="polite">1 / 2');
    expect(photoOnly).not.toContain('data-testid="gallery-instagram"');
  });

  it("erzeugt für leere Fotos und leere Posts keine leere Galerie", () => {
    expect(renderToStaticMarkup(<MusicalGallery images={[]} />)).toBe("");
    expect(renderToStaticMarkup(<MusicalGallery images={[]} instagramPosts={[]} />)).toBe("");
    const singlePhoto = renderToStaticMarkup(<MusicalGallery images={[images[0]]} instagramPosts={[]} />);
    expect(singlePhoto).not.toContain('class="musical-gallery-navigation"');
    expect(singlePhoto).not.toContain('aria-label="Bild 1"');
    expect(tileButtons(singlePhoto)).toHaveLength(1);
  });

  it.each([
    "https://instagram.com.evil.test/reel/abc/",
    "javascript:alert(1)",
    "https://www.instagram.com/draculamusical.de/",
    "https://www.instagram.com/reel/abc/embed/",
    "http://www.instagram.com/reel/abc/",
  ])("erzeugt für ungültige URL %s keine Kachel, keinen Punkt und keinen leeren Abschnitt", (url) => {
    const invalidPosts: readonly MusicalInstagramPost[] = [{ ...DRACULA_CAST_INSTAGRAM, url }];
    const baseline = renderToStaticMarkup(<MusicalGallery images={images} />);
    const html = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={invalidPosts} />);
    expect(normalizeRadixIds(html)).toBe(normalizeRadixIds(baseline));
    expect(html).not.toContain('data-testid="gallery-instagram"');
    expect(dotButtons(html)).toHaveLength(images.length);
    expect(renderToStaticMarkup(<MusicalGallery images={[]} instagramPosts={invalidPosts} />)).toBe("");
  });

  it("hängt pro gültigem Post genau eine Kachel in Eingabereihenfolge an und zählt ungültige URLs nicht mit", () => {
    const secondPost = { ...DRACULA_CAST_INSTAGRAM, url: "https://www.instagram.com/p/EditorialSecond/", title: "Zweiter bestätigter Einblick" };
    const mixedPosts: readonly MusicalInstagramPost[] = [
      { ...DRACULA_CAST_INSTAGRAM, url: "https://example.com/reel/invalid/", title: "Ungültiger Eintrag" },
      DRACULA_CAST_INSTAGRAM,
      secondPost,
    ];
    const html = renderToStaticMarkup(<MusicalGallery images={images} instagramPosts={mixedPosts} />);
    const tiles = tileButtons(html);
    expect(tiles).toHaveLength(images.length + 2);
    expect(tiles[0]).toContain(DRACULA_CAST_INSTAGRAM.title);
    expect(tiles[1]).toContain(secondPost.title);
    expect(html).not.toContain("Ungültiger Eintrag");
    expect(dotButtons(html)).toHaveLength(images.length + 2);
    expect(html).toContain('aria-live="polite">1 / 4');
    expectNoMetaResources(html, images.length);
  });

  it("mutiert weder eingefrorene Bilddaten noch readonly-Posts beim Filtern und Anhängen", () => {
    const frozenPhotos: MusicalGalleryImage[] = images.map(photo => Object.freeze({ ...photo }));
    Object.freeze(frozenPhotos);
    const readonlyInput: readonly MusicalInstagramPost[] = Object.freeze([
      Object.freeze({ ...DRACULA_CAST_INSTAGRAM }),
      Object.freeze({ ...DRACULA_CAST_INSTAGRAM, url: "https://example.com/invalid/" }),
    ]);
    const before = JSON.stringify({ images: frozenPhotos, posts: readonlyInput });
    const html = renderToStaticMarkup(<MusicalGallery images={frozenPhotos} instagramPosts={readonlyInput} />);
    expect(tileButtons(html)).toHaveLength(frozenPhotos.length + 1);
    expect(JSON.stringify({ images: frozenPhotos, posts: readonlyInput })).toBe(before);
    expect(Object.isFrozen(frozenPhotos)).toBe(true);
    expect(Object.isFrozen(readonlyInput)).toBe(true);
  });

  it("behält getrennte Radix-Großansichten für Originalfotos und den unveränderten Consent-Embed bei", () => {
    // SSR öffnet keine Dialoge. Dieser Strukturtest ersetzt keinen Interaktions-/Fokustest.
    expect(gallerySource.match(/<Dialog\.Content\b/g)).toHaveLength(2);
    expect(gallerySource).toContain('data-testid="gallery-lightbox"');
    expect(gallerySource).toContain('data-testid="gallery-instagram-lightbox"');
    expect(gallerySource).toMatch(/import InstagramEmbed from ["']\.\/InstagramEmbed["']/);
    expect(gallerySource.match(/<InstagramEmbed\b/g)).toHaveLength(1);
    expect(gallerySource).toContain("settingsOpen");
    expect(gallerySource).toContain("onCloseAutoFocus");
  });
});

describe("Dracula-Reel – Galerie und News statt zusätzlichem unteren Detailblock", () => {
  it("übergibt verifizierte showbezogene Posts genau einmal an die vorhandene Galerie", () => {
    expect(detailSource).toMatch(/import\s*\{\s*getMusicalInstagramPosts\s*\}\s*from\s*["']@\/lib\/musical-instagram["']/);
    expect(detailSource.match(/<MusicalGallery\b/g)).toHaveLength(1);
    expect(detailSource).toContain("<MusicalGallery images={musical.gallery} preserveAspectRatio={musical.galleryPreserveAspectRatio} instagramPosts={getMusicalInstagramPosts(musical.id)} notice={musical.galleryNotice} />");
    expect(detailSource).not.toContain("MusicalInstagramSection");
    expect(detailSource).not.toContain('data-testid="musical-instagram-section"');
    expect(detailSource).not.toContain("<InstagramEmbed");
  });

  it("belässt denselben verifizierten Dracula-Beitrag in der bestehenden News-Einbettung", () => {
    const article = getNewsBySlug("dracula-star-cast-borchert-ammann-strocchi-2027-2028")!;
    expect(article.instagram).toEqual(DRACULA_CAST_INSTAGRAM);
    expect(posts).toEqual([article.instagram]);
    expect(newsSource).toContain("{article.instagram && (");
    expect(newsSource).toContain('data-testid="news-instagram-section"');
    expect(newsSource).toContain('<InstagramEmbed {...article.instagram} account={article.instagram.account ?? "Instagram"} />');
    expect(newsSource.match(/<InstagramEmbed\b/g)).toHaveLength(1);
  });
});
