import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { FEATURED_MUSICAL_IDS, getFeaturedMusicals, musicals } from "@/lib/data";
import { getHomeShowPhoto } from "@/lib/home-show-carousel";
import HomeShowCarousel from "./HomeShowCarousel";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

function escaped(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const detailPaddingSelector = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="koenig-der-loewen"] .musical-detail-hero > .container';
const legacyPaddingSelector = '.musical-detail-page[data-musical-id="koenig-der-loewen"] .musical-detail-hero > .container';

describe("HomeShowCarousel SSR", () => {
  it("zeigt zuerst ausschließlich Rafiki-Foto, großen KDL-Titel und Spielort ohne Erlebniswelt-Tag", () => {
    const first = getFeaturedMusicals()[0];
    const photo = getHomeShowPhoto(first);
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain(escaped(first.title));
    expect(markup).toContain(`src="${escaped(photo.src)}"`);
    expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
    expect(markup).toContain(`href="/musical/${first.slug}"`);
    expect(markup).toContain("Hamburg (Stage Theater im Hafen)");
    expect(markup).not.toContain(">Blockbuster<");
    expect(markup).not.toContain("home-show-experience-categories");
    expect(markup).not.toContain("data-experience-category");
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    expect(markup.match(/<a\b/g)).toHaveLength(1);
    expect(markup.match(/<img\b/g)).toHaveLength(1);
    expect(markup.match(/<h1\b[\s\S]*?<\/h1>/)?.[0]).not.toContain("MJ – DAS MICHAEL JACKSON MUSICAL");
    expect(markup).not.toContain("Tickets sichern");
    expect(markup).not.toContain("priceFrom");
    expect(markup).not.toContain("sponsored");
    expect(markup).not.toContain("noopener");
    expect(markup).not.toContain("eventim.de");
  });

  it("verwendet unveränderte Hero-CSS-Klassen, Showvariablen und den Fixheader-Abstand", () => {
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain('data-musical-id="koenig-der-loewen"');
    expect(markup).toContain('class="musical-detail-page"');
    expect(markup).toContain("musical-detail-hero relative mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)]");
    expect(markup).toContain("h-[60vh] md:h-[70vh]");
    expect(markup).toContain("object-cover object-top");
    expect(markup).toContain('data-testid="musical-hero-overlay"');
    expect(markup).toContain("musical-hero-overlay");
    expect(markup).toContain("--musical-color:#FFDD00");
    expect(markup).toContain("--musical-foreground:#111111");
    expect(markup).toContain("font-display text-3xl md:text-[clamp(3.5rem,5.2vw,6.5rem)]");
    expect(markup).toContain("leading-tight");
    expect(markup).not.toContain("leading-[1.05]");
    expect(markup).toContain('fetchPriority="high"');
    expect(markup).toContain('loading="eager"');
    expect(markup).toContain('decoding="async"');
    const heading = markup.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? "";
    expect(heading).toContain("color:#FFFFFF");
    expect(heading).toContain("text-shadow:0 1px 2px rgba(0, 0, 0, 0.9), 0 2px 6px rgba(0, 0, 0, 0.75)");
    const locations = markup.match(/<div data-testid="home-show-locations"[\s\S]*?<\/div>/)?.[0] ?? "";
    expect(locations).toContain("text-shadow:0 1px 3px rgba(0, 0, 0, 0.9)");
    expect(markup).toContain("object-position:100% top");
    expect(markup).not.toContain("home-show-text-scrim");
    expect(markup).toContain("background:none");
    expect(markup).toContain("text-white/90");
  });

  it("wendet KDL-Fade-Padding nur auf die Detailseite, nicht auf den Home-Slider an", () => {
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(css.split(`${detailPaddingSelector} {`)).toHaveLength(2);
    expect(css).not.toContain(legacyPaddingSelector);
    expect(markup).toContain('class="musical-detail-page"');
    expect(markup).not.toContain('data-testid="musical-detail-page"');
  });

  it("rendert zwei vertikal zentrierte Pfeile und alle auswählbaren Positionsstriche ohne Pause oder Counter", () => {
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain('aria-roledescription="Karussell"');
    expect(markup).toContain('aria-label="Vorherige Empfehlung"');
    expect(markup).toContain('aria-label="Nächste Empfehlung"');
    expect(markup).toContain('role="group" aria-label="Empfehlung auswählen"');
    expect(markup).toContain('data-testid="home-show-dot-koenig-der-loewen"');
    expect(markup).toContain(`aria-label="Empfehlung 1 von ${FEATURED_MUSICAL_IDS.length}: DISNEYS DER KÖNIG DER LÖWEN"`);
    expect(markup).toContain('aria-current="true"');
    expect(markup.match(/data-testid="home-show-dot-[^"]+"/g)).toHaveLength(FEATURED_MUSICAL_IDS.length);
    expect(markup.match(/aria-current="true"/g)).toHaveLength(1);
    expect(markup).toContain("h-6 w-6 md:h-8 md:w-8");
    expect(markup).toMatch(/h-\[3px\] w-4[^"]*md:w-6 bg-gold/);
    expect(markup).toMatch(/h-\[3px\] w-4[^"]*md:w-6 bg-white\/40/);
    expect(markup).toContain("hidden items-center justify-center md:flex");
    expect(markup).toContain("bg-transparent");
    expect(markup).toContain("top-1/2");
    expect(markup).toContain("left-2 md:left-4");
    expect(markup).toContain("right-2 md:right-4");
    expect(markup.match(/<button\b/g)).toHaveLength(FEATURED_MUSICAL_IDS.length + 2);
    expect(markup).not.toContain("Pause");
    expect(markup).not.toContain("Fortsetzen");
    expect(markup).not.toContain("Automatischen Wechsel");
    expect(markup).not.toContain(`1 / ${FEATURED_MUSICAL_IDS.length}`);
    const anchor = markup.match(/<a\b[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(anchor).not.toContain("<button");
  });

  it("zeigt auch mit der bisherigen Callback-Prop keine Slidertags oder zusätzlichen Kategorienbuttons", () => {
    const callback = vi.fn();
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} onExperienceNavigate={callback} />);
    expect(markup).not.toContain('aria-label="Erlebniswelt');
    expect(markup).not.toContain('data-experience-category=');
    expect(markup.match(/<button\b/g)).toHaveLength(FEATURED_MUSICAL_IDS.length + 2);
    const anchor = markup.match(/<a\b[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(anchor).not.toContain("<button");
    expect(callback).not.toHaveBeenCalled();
  });

  it("erhält bei jeder empfohlenen Show Bild und Link, zeigt aber keinen Erlebniswelt-Tag im Startheader", () => {
    for (const show of getFeaturedMusicals()) {
      const photo = getHomeShowPhoto(show);
      const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
      expect(markup).toContain(`<h1`);
      expect(markup).toContain(escaped(show.title));
      expect(markup).toContain(`src="${escaped(photo.src)}"`);
      expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
      expect(markup).toContain(`href="/musical/${show.slug}"`);
      expect(markup.match(/<h1\b/g)).toHaveLength(1);
      expect(markup).not.toContain('data-experience-category=');
      expect(markup).toContain("text-3xl md:text-[clamp(3.5rem,5.2vw,6.5rem)]");
      const heading = markup.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? "";
      expect(heading).toContain("text-shadow:0 1px 2px rgba(0, 0, 0, 0.9), 0 2px 6px rgba(0, 0, 0, 0.75)");
      const locations = markup.match(/<div data-testid="home-show-locations"[\s\S]*?<\/div>/)?.[0] ?? "";
      expect(locations).toContain("text-shadow:0 1px 3px rgba(0, 0, 0, 0.9)");
      if (show.subtitle) expect(markup).not.toContain(`<p>${escaped(show.subtitle)}</p>`);
    }
  });

  it("zeigt WBT-Mehrstadtzuordnung und korrekten contain-fit ohne erfundene Venues", () => {
    const wbt = getFeaturedMusicals().find(show => show.id === "weihnachten-mit-bibi-tina")!;
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[{ ...wbt, heroImageFit: "contain", heroImageAlt: "Bibi und Tina auf der Bühne" }]} />);
    expect(markup).toContain("Berlin (Stage Theater des Westens)");
    expect(markup).toContain("Hamburg (Stage Operettenhaus)");
    expect(markup).toContain("object-fit:contain");
    expect(markup).toContain('alt="Bibi und Tina auf der Bühne"');
    expect(markup).not.toContain("undefined");
  });

  it("rendert eine Einzelempfehlung mit einem Desktop-Positionsstrich und deaktivierten Pfeilen", () => {
    const show = getFeaturedMusicals()[0];
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
    expect(markup.match(/data-testid="home-show-dot-[^"]+"/g)).toHaveLength(1);
    expect(markup).toContain('aria-label="Empfehlung 1 von 1: DISNEYS DER KÖNIG DER LÖWEN"');
    expect(markup.match(/<button\b/g)).toHaveLength(3);
    expect(markup.match(/disabled=""/g)).toHaveLength(2);
  });

  it("rendert ohne Empfehlungen nichts und startet keinerlei Browserzugriff während SSR", () => {
    expect(renderToStaticMarkup(<HomeShowCarousel musicals={[]} />)).toBe("");
  });
});
