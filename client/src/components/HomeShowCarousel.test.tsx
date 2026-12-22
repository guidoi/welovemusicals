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
  it("zeigt zuerst Starlight Express mit unverändertem Foto und großem Titel ohne Ortsunterzeile oder Erlebniswelt-Tag", () => {
    const first = getFeaturedMusicals()[0];
    expect(first.id).toBe("starlight-express");
    const photo = getHomeShowPhoto(first);
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain(escaped(first.title));
    expect(markup).toContain(`src="${escaped(photo.src)}"`);
    expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
    expect(markup).toContain(`href="/musical/${first.slug}"`);
    expect(markup).not.toContain("Hamburg (Stage Theater im Hafen)");
    expect(markup).not.toContain('data-testid="home-show-locations"');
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
    const kdl = getFeaturedMusicals().find(show => show.id === "koenig-der-loewen")!;
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[kdl]} />);
    expect(markup).toContain('data-musical-id="koenig-der-loewen"');
    expect(markup).toContain('class="musical-detail-page"');
    expect(markup).toContain("musical-detail-hero relative mt-[calc(5rem+1px)] md:mt-[calc(5rem+1px)]");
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
    expect(heading).not.toContain("text-shadow:");
    expect(markup).not.toContain('data-testid="home-show-locations"');
    expect(markup).toContain("object-position:100% top");
    expect(markup).not.toContain("home-show-text-scrim");
    expect(markup).toContain("background:none");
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
    expect(markup).toContain(`aria-label="Empfehlung 1 von ${FEATURED_MUSICAL_IDS.length}: ${escaped(getFeaturedMusicals()[0].title)}"`);
    expect(markup).toContain('aria-current="true"');
    expect(markup.match(/data-testid="home-show-dot-[^"]+"/g)).toHaveLength(FEATURED_MUSICAL_IDS.length);
    expect(Array.from(markup.matchAll(/data-testid="home-show-dot-([^"]+)"/g), match => match[1])).toEqual(FEATURED_MUSICAL_IDS);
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

  it("erhält bei allen Top-Shows Foto, Titel und Link ohne Orts-/Theaterunterzeile oder Erlebniswelt-Tag", () => {
    const featuredShows = getFeaturedMusicals();
    expect(featuredShows).toHaveLength(FEATURED_MUSICAL_IDS.length);
    for (const show of featuredShows) {
      const before = JSON.stringify(show);
      const photo = getHomeShowPhoto(show);
      const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
      expect(markup).toContain(`<h1`);
      expect(markup).toContain(escaped(show.title));
      expect(markup).toContain(`src="${escaped(photo.src)}"`);
      expect(markup).toContain(`alt="${escaped(photo.alt)}"`);
      expect(markup).toContain(`href="/musical/${show.slug}"`);
      expect(markup.match(/<h1\b/g)).toHaveLength(1);
      expect(markup.match(/<img\b/g)).toHaveLength(1);
      expect(markup.match(/<a\b/g)).toHaveLength(1);
      expect(markup).not.toContain('data-experience-category=');
      expect(markup).toContain("text-3xl md:text-[clamp(3.5rem,5.2vw,6.5rem)]");
      const heading = markup.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? "";
      expect(heading).not.toContain("text-shadow:");
      expect(markup, show.id).not.toContain('data-testid="home-show-locations"');
      expect(markup, show.id).not.toContain('data-testid="aschenbroedel-hero-cities"');
      expect(markup, show.id).not.toContain('data-testid="hero-featured-cities"');
      expect(markup, show.id).not.toContain('data-testid="hero-city-count"');
      expect(markup, show.id).not.toContain("lucide-map-pin");
      const slideCopy = markup.match(/<div\b[^>]*aria-roledescription="Folie"[^>]*>([\s\S]*?)<\/div>/)?.[1];
      expect(slideCopy, show.id).toBeDefined();
      expect(slideCopy!.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(), show.id).toBe(escaped(show.title));
      if (show.subtitle) expect(markup).not.toContain(`<p>${escaped(show.subtitle)}</p>`);
      expect(JSON.stringify(show), show.id).toBe(before);
    }
  });

  it("bewahrt bei WBT den contain-fit und Alternativtext ohne Städte oder Theaterunterzeile", () => {
    const wbt = getFeaturedMusicals().find(show => show.id === "weihnachten-mit-bibi-tina")!;
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[{ ...wbt, heroImageFit: "contain", heroImageAlt: "Bibi und Tina auf der Bühne" }]} />);
    expect(markup).not.toContain("Berlin (Stage Theater des Westens)");
    expect(markup).not.toContain("Hamburg (Stage Operettenhaus)");
    expect(markup).not.toContain('data-testid="home-show-locations"');
    expect(markup).toContain("object-fit:contain");
    expect(markup).toContain('alt="Bibi und Tina auf der Bühne"');
    expect(markup).not.toContain("undefined");
  });

  it("rendert eine Einzelempfehlung mit einem Desktop-Positionsstrich und deaktivierten Pfeilen", () => {
    const show = getFeaturedMusicals()[0];
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
    expect(markup.match(/data-testid="home-show-dot-[^"]+"/g)).toHaveLength(1);
    expect(markup).toContain(`aria-label="Empfehlung 1 von 1: ${escaped(show.title)}"`);
    expect(markup.match(/<button\b/g)).toHaveLength(3);
    expect(markup.match(/disabled=""/g)).toHaveLength(2);
  });

  it("rendert ohne Empfehlungen nichts und startet keinerlei Browserzugriff während SSR", () => {
    expect(renderToStaticMarkup(<HomeShowCarousel musicals={[]} />)).toBe("");
  });
});

describe("abgerundete Titelhinterlegung ausschließlich im Startslider", () => {
  it("legt hinter jeden der zwölf Titel eine einzelne dunkle Fläche ohne Textschatten", () => {
    for (const show of getFeaturedMusicals()) {
      const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
      expect(markup).toContain(`<span class="home-show-title-backdrop" data-testid="home-show-title-backdrop">${escaped(show.title)}</span>`);
      expect(markup.match(/data-testid="home-show-title-backdrop"/g)).toHaveLength(1);
      expect(markup).toContain("background:none");
      expect(markup).not.toContain("text-shadow:");
    }
  });

  it("rundet die Fläche je Titelzeile und lässt Fotooverlay und Detailheader unberührt", () => {
    expect(css).toContain('[data-testid="home-show-carousel"] .home-show-title-backdrop {');
    expect(css).toContain("background: rgb(10 10 10 / 46%);");
    expect(css).toContain("border-radius: 0.2em;");
    expect(css).toContain("box-decoration-break: clone;");
    const detail = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(detail).not.toContain("home-show-title-backdrop");
  });
});
