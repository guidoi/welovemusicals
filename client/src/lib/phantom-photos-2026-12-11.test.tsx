import React from "react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import MusicalGallery from "../components/MusicalGallery";
import HomeShowCarousel from "../components/HomeShowCarousel";
import { FEATURED_MUSICAL_IDS, getMusicalBySlug, musicals } from "./data";
import {
  HOME_SHOW_SLIDE_DURATION_MS,
  getHomeShowPhoto,
  getHomeShowSlides,
  scheduleHomeShowAdvance,
} from "./home-show-carousel";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

const phantom = getMusicalBySlug("phantom-der-oper")!;
const cdn = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/";
// Verifiziert gegen uploads.txt vom 11.12.2026: Foto 01–09 in Uploadreihenfolge.
// Bewusst offline festgehalten: keine Laufzeitabhängigkeit von Reports oder Git.
const expectedUrls = [
  "lKnceScuMLUSeKNo.webp",
  "PcehAxXaszOSzwcN.webp",
  "IOEBtvPChumWGtNm.webp",
  "dIFWdwTxbTcczPfh.webp",
  "pCncqFWlpIVUoSMc.webp",
  "cxZRpQOfnbxCZVCL.webp",
  "LIOCqeQwScqddZzs.webp",
  "tbtGIwcJwWJQDtge.webp",
  "khLGiWWGctoJeSgD.webp",
].map(file => `${cdn}${file}`);
const expectedFeaturedIds = [
  "starlight-express", "koenig-der-loewen", "mj-musical", "dreihaselnuesse",
  "teufel-traegt-prada", "moulinrouge", "phantom-der-oper", "eiskoenigin", "ziz",
  "tanz-der-vampire", "weihnachten-mit-bibi-tina", "und-julia", "burlesque",
];
const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const carouselSource = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const detailSource = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
const dataSource = readFileSync(new URL("./data.ts", import.meta.url), "utf8");
const escaped = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const sha256 = (value: string) => createHash("sha256").update(value, "utf8").digest("hex");

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value)
      .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
      .map(([key, child]) => [key, canonicalize(child)]));
  }
  return value;
}

afterEach(() => vi.useRealTimers());

describe("Phantom – freigegebene Fotos vom 11.12.2026", () => {
  it("führt genau die neun gelieferten WebP-CDNs in Reihenfolge Foto 01 bis 09", () => {
    const gallery = phantom.gallery ?? [];
    expect(gallery).toHaveLength(9);
    expect(gallery.map(({ url }) => url)).toEqual(expectedUrls);
    expect(new Set(gallery.map(({ url }) => url)).size).toBe(9);
    gallery.forEach((photo, index) => {
      expect(photo.url).toMatch(/^https:\/\/files\.manuscdn\.com\/.+\.webp$/);
      expect(photo.alt).toContain(`(Foto ${String(index + 1).padStart(2, "0")})`);
      expect(photo.alt).toContain("Das Phantom der Oper");
    });
  });

  it("ordnet Brinkhoff/Mögenburg ausschließlich 01–06 und 09 sowie Julian Huke Photography 07/08 zu", () => {
    const gallery = phantom.gallery!;
    expect(gallery).toHaveLength(9);
    gallery.forEach(({ alt }, index) => {
      const julianHuke = index === 6 || index === 7;
      expect(alt).toContain(julianHuke ? "© Julian Huke Photography" : "© Brinkhoff/Mögenburg");
      expect(alt).not.toContain(julianHuke ? "Brinkhoff/Mögenburg" : "Julian Huke Photography");
    });
    expect(gallery[7].alt).toMatch(/Christine.*maskierte.*Phantom/);
  });

  it("rendert alle neun Originalfotos in einheitlichen anklickbaren Hochkant-Vorschauen", () => {
    expect(phantom.galleryPreserveAspectRatio).toBe(true);
    expect(detailSource).toContain("<MusicalGallery images={musical.gallery} preserveAspectRatio={musical.galleryPreserveAspectRatio} instagramPosts={getMusicalInstagramPosts(musical.id)} notice={musical.galleryNotice} />");
    const markup = renderToStaticMarkup(
      <MusicalGallery images={phantom.gallery!} preserveAspectRatio={phantom.galleryPreserveAspectRatio} />,
    );
    const images = markup.match(/<img\b[^>]*>/g) ?? [];
    expect(images).toHaveLength(9);
    expect(images.map(tag => tag.match(/\bsrc="([^"]+)"/)?.[1])).toEqual(expectedUrls);
    images.forEach((tag, index) => {
      expect(tag).toContain('class="musical-gallery-preview"');
      expect(tag).toContain(`alt="${escaped(phantom.gallery![index].alt)}"`);
      expect(tag).toContain('loading="lazy"');
      expect(tag).toContain('decoding="async"');
      expect(tag).not.toContain("data-photo-musical-id");
    });
    expect(markup.match(/aria-haspopup="dialog"/g)).toHaveLength(9);
  });

  it("wählt Foto 08 samt Alttext und internem Link im Home-Header, identisch zur Detailquelle und ohne Datenmutation", () => {
    const before = JSON.stringify(phantom);
    const photo = getHomeShowPhoto(phantom);
    expect(photo).toEqual({ src: expectedUrls[7], alt: phantom.gallery![7].alt });
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[phantom]} />);
    const images = markup.match(/<img\b[^>]*>/g) ?? [];
    expect(images).toHaveLength(1);
    expect(images[0]).toContain(`src="${expectedUrls[7]}"`);
    expect(images[0]).toContain(`alt="${escaped(photo.alt)}"`);
    expect(images[0]).toContain('data-photo-musical-id="phantom-der-oper"');
    expect(images[0]).toContain('sizes="100vw"');
    expect(images[0]).toContain("object-cover");
    expect(markup).toContain('data-testid="home-show-carousel"');
    expect(markup).not.toContain('data-testid="musical-detail-page"');
    expect(markup).toContain('href="/musical/phantom-der-oper"');
    expect(markup).not.toContain(phantom.image);
    expect(markup).not.toContain(phantom.homepageArtworkImage!);
    expect(markup).not.toContain(phantom.keyvisual!);
    for (const gallery of [undefined, [], phantom.gallery!.slice(0, 7)]) {
      expect(getHomeShowPhoto({ ...phantom, gallery })).toEqual({ src: phantom.heroImage, alt: phantom.heroImageAlt });
    }
    // Alle übrigen Produktionen behalten ihre bisherige Hero-/Bildauswahl.
    for (const show of musicals.filter(({ id }) => id !== phantom.id)) {
      expect(getHomeShowPhoto(show)).toEqual({ src: show.heroImage || show.image, alt: show.heroImageAlt || show.title });
    }
    expect(JSON.stringify(phantom)).toBe(before);
  });

  it("gleicht den Detailheader an Foto 08 an und bewahrt Artwork sowie alle Datenbytes außerhalb freigegebener Phantom-Bildfelder", () => {
    expect({
      image: phantom.image,
      heroImage: phantom.heroImage,
      heroImageAlt: phantom.heroImageAlt,
      heroImageFit: phantom.heroImageFit,
      keyvisual: phantom.keyvisual,
      keyvisualLandscape: phantom.keyvisualLandscape,
      homepageArtworkImage: phantom.homepageArtworkImage,
      homepageArtworkObjectPosition: phantom.homepageArtworkObjectPosition,
    }).toEqual({
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/foto-treppe_a010547a.webp",
      heroImage: expectedUrls[7],
      heroImageAlt: phantom.gallery![7].alt,
      heroImageFit: undefined,
      keyvisual: `${cdn}UPYhaZtVKAyWRHIF.webp`,
      keyvisualLandscape: undefined,
      homepageArtworkImage: `${cdn}aTKqAeutTXsmNBmb.webp`,
      homepageArtworkObjectPosition: "center center",
    });
    expect(detailSource).toContain("src={musical.heroImage || musical.image}");
    expect(detailSource).toContain("alt={musical.heroImageAlt || musical.title}");
    expect(detailSource).not.toContain("getHomeShowPhoto");
    const { gallery: _gallery, galleryPreserveAspectRatio: _preserve, heroImage: _hero, heroImageAlt: _heroAlt, ...unchanged } = phantom;
    expect(sha256(JSON.stringify(canonicalize(unchanged))))
      .toBe("8e385f004645d5e751b6c18bce2b60600cf626034e3be442e093a3d1aef758e2");
    // Hash aus git show 5683d3dd:client/src/lib/data.ts, nur diese beiden
    // Galerie-Felder sowie exakt die am 11.12. um 21:29 freigegebenen
    // Phantom-Herofelder normalisiert. Schützt auch alle anderen Shows, Preise,
    // Touren, Affiliate-/Metadaten, Identitäten, Aktivierung und Reihenfolge.
    const start = dataSource.indexOf('\n  {\n    id: "phantom-der-oper",');
    expect(start).toBeGreaterThanOrEqual(0);
    const end = dataSource.indexOf('\n  {\n    id:', start + 1);
    expect(end).toBeGreaterThan(start);
    const block = dataSource.slice(start, end);
    expect(block.match(/\n    gallery: \[/g)).toHaveLength(1);
    const normalizedBlock = block
      .replace("\n    heroImage: \"https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tbtGIwcJwWJQDtge.webp\",\n    heroImageAlt: \"Das Phantom der Oper – Christine und das maskierte Phantom im Versteck (Foto 08) © Julian Huke Photography\",", "")
      .replace(/\n    galleryPreserveAspectRatio: true,(?=\n    gallery:)/, "")
      .replace(/\n    gallery: \[[\s\S]*?\n    \],/, "\n    gallery: [/* autorisierte Phantom-Galerie */],");
    const normalizedPhantom = dataSource.slice(0, start) + normalizedBlock + dataSource.slice(end);
    // Nutzer 11.12.: nur die zwei 3HN-Tourfelder; deren Werte separat exakt geprüft.
    const aschStart = normalizedPhantom.indexOf('\n  {\n    id: "dreihaselnuesse",');
    const aschEnd = normalizedPhantom.indexOf('\n  {\n    id:', aschStart + 1);
    expect(aschStart).toBeGreaterThan(0);
    expect(aschEnd).toBeGreaterThan(aschStart);
    const aschBlock = normalizedPhantom.slice(aschStart, aschEnd)
      .replace(/    cities: \[[^\n]*\],/, '    cities: [/* autorisierter Tourabgleich 11.12.2026 */],')
      .replace(/    tourDates: \[[\s\S]*?\n    \],/, '    tourDates: [/* autorisierter Tourabgleich 11.12.2026 */],');
    // Baseline cf0de4e enthält die bereits freigegebenen Burlesque-/Tour-/Stage-Daten.
    // 22.12.2026: nur die exakte autorisierte STEX-Listenverschiebung zurücknormalisieren;
    // die neue vollständige Reihenfolge wird unten separat exakt geprüft.
    const normalizedData = normalizedPhantom.slice(0, aschStart) + aschBlock + normalizedPhantom.slice(aschEnd);
    expect(sha256(normalizedData.replace(
      "export const FEATURED_MUSICAL_IDS = [\n  \"starlight-express\",\n  \"koenig-der-loewen\",\n  \"mj-musical\",\n  \"dreihaselnuesse\",\n  \"teufel-traegt-prada\",\n  \"moulinrouge\",\n  \"phantom-der-oper\",\n  \"eiskoenigin\",\n  \"ziz\",\n  \"tanz-der-vampire\",\n  \"weihnachten-mit-bibi-tina\",\n  \"und-julia\",\n  \"burlesque\",\n] as const;",
      "export const FEATURED_MUSICAL_IDS = [\n  \"koenig-der-loewen\",\n  \"mj-musical\",\n  \"dreihaselnuesse\",\n  \"teufel-traegt-prada\",\n  \"starlight-express\",\n  \"moulinrouge\",\n  \"phantom-der-oper\",\n  \"eiskoenigin\",\n  \"ziz\",\n  \"tanz-der-vampire\",\n  \"weihnachten-mit-bibi-tina\",\n  \"und-julia\",\n  \"burlesque\",\n] as const;",
    )))
      .toBe("baaab6835a17a7880fba84ea4fa28b25df6996993dce32d33bef740d554d688f");
  });

  it("begrenzt den gemeinsamen 62%/27%-Crop auf Phantom-Homefotos und -Detailheader und erhält 5000 ms sowie die Top-Reihenfolge", () => {
    const selector = '.musical-detail-page[data-testid="home-show-carousel"] .musical-detail-hero img[data-photo-musical-id="phantom-der-oper"]';
    const phantomStart = css.indexOf("/* Phantom:");
    const aschenbroedelStart = css.indexOf("/* Aschenbrödel:");
    expect(phantomStart).toBeGreaterThanOrEqual(0);
    expect(aschenbroedelStart).toBeGreaterThan(phantomStart);
    const scopedRule = css.slice(phantomStart, aschenbroedelStart);
    expect(scopedRule).not.toContain("@media");
    expect(scopedRule.match(/\{/g)).toHaveLength(1);
    const rule = scopedRule.slice(scopedRule.indexOf("*/") + 2).trim();
    expect(rule.slice(0, rule.indexOf("{")).split(",").map(value => value.trim())).toEqual([
      selector,
      '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="phantom-der-oper"] .musical-detail-hero img',
    ]);
    expect(rule.slice(rule.indexOf("{") + 1, rule.indexOf("}")).trim())
      .toBe("object-position: 62% 27% !important;");
    expect(css.match(/img\[data-photo-musical-id="phantom-der-oper"\]/g)).toHaveLength(1);
    expect(carouselSource).toContain("data-photo-musical-id={musical.id}");
    expect(carouselSource).toContain('data-photo-musical-id={loadedPhoto.key.split(":")[0]}');
    expect(carouselSource.match(/data-photo-musical-id=/g)).toHaveLength(2);
    expect(FEATURED_MUSICAL_IDS).toEqual(expectedFeaturedIds);
    expect(getHomeShowSlides([...musicals].reverse()).map(({ id }) => id)).toEqual(expectedFeaturedIds);
    expect(HOME_SHOW_SLIDE_DURATION_MS).toBe(5000);
    vi.useFakeTimers();
    const advance = vi.fn();
    const cleanup = scheduleHomeShowAdvance(advance, {
      count: expectedFeaturedIds.length, paused: false, hovered: false, focused: false,
      hidden: false, offscreen: false, reducedMotion: false, imagePending: false,
    });
    vi.advanceTimersByTime(4999);
    expect(advance).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(advance).toHaveBeenCalledOnce();
    cleanup();
    expect(vi.getTimerCount()).toBe(0);
  });
});
