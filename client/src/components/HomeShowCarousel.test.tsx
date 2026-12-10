import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getFeaturedMusicals, musicals } from "@/lib/data";
import { getExperienceCategory, getMusicalExperienceCategories } from "@/lib/experience-categories";
import HomeShowCarousel from "./HomeShowCarousel";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

function escaped(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}

describe("HomeShowCarousel SSR", () => {
  it("zeigt zuerst ausschließlich den KDL-Detailheader mit Foto, Titel, Erlebniswelt und Venue", () => {
    const first = getFeaturedMusicals()[0];
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain(escaped(first.title));
    expect(markup).toContain(`src="${escaped(first.heroImage || first.image)}"`);
    expect(markup).toContain(`alt="${escaped(first.heroImageAlt || first.title)}"`);
    expect(markup).toContain(`href="/musical/${first.slug}"`);
    expect(markup).toContain("Hamburg (Stage Theater im Hafen)");
    expect(markup).toContain(">Blockbuster<");
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    expect(markup.match(/<a\b/g)).toHaveLength(1);
    expect(markup.match(/<img\b/g)).toHaveLength(1);
    expect(markup).not.toContain("MJ – DAS MICHAEL JACKSON MUSICAL");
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
    expect(markup).toContain("font-display text-3xl md:text-5xl");
    expect(markup).toContain('fetchPriority="high"');
    expect(markup).toContain('loading="eager"');
    expect(markup).toContain('decoding="async"');
  });

  it("zeichnet kenntliche, mindestens 44px große Vor-/Zurück- und Auto-Steuerung sowie Position 1/11", () => {
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} />);
    expect(markup).toContain('aria-roledescription="Karussell"');
    expect(markup).toContain('aria-label="Vorherige Empfehlung"');
    expect(markup).toContain('aria-label="Nächste Empfehlung"');
    expect(markup).toContain("Automatischen Wechsel");
    expect(markup).toContain("min-h-11 min-w-11");
    expect(markup).toContain("1 / 11");
    expect(markup).toContain('aria-label="Empfehlung 1 von 11"');
    const anchor = markup.match(/<a\b[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(anchor).not.toContain("<button");
  });

  it("bietet Kategorien optional als separate Buttons an, niemals verschachtelt im Showlink", () => {
    const callback = vi.fn();
    const markup = renderToStaticMarkup(<HomeShowCarousel musicals={musicals} onExperienceNavigate={callback} />);
    expect(markup).toContain('aria-label="Erlebniswelt Blockbuster &amp; Spektakel entdecken"');
    expect(markup).toContain('data-experience-category="blockbuster-spektakel"');
    expect(markup.match(/<button\b/g)).toHaveLength(4);
    const anchor = markup.match(/<a\b[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(anchor).not.toContain("<button");
    expect(callback).not.toHaveBeenCalled();
  });

  it("erhält bei jeder der elf Shows Bild, Link und alle redaktionellen Kategorie-Labels", () => {
    for (const show of getFeaturedMusicals()) {
      const markup = renderToStaticMarkup(<HomeShowCarousel musicals={[show]} />);
      expect(markup).toContain(`<h1`);
      expect(markup).toContain(escaped(show.title));
      expect(markup).toContain(`src="${escaped(show.heroImage || show.image)}"`);
      expect(markup).toContain(`href="/musical/${show.slug}"`);
      expect(markup.match(/<h1\b/g)).toHaveLength(1);
      for (const id of getMusicalExperienceCategories(show)) {
        expect(markup).toContain(escaped(getExperienceCategory(id)!.shortLabel));
      }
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

  it("rendert ohne Empfehlungen nichts und startet keinerlei Browserzugriff während SSR", () => {
    expect(renderToStaticMarkup(<HomeShowCarousel musicals={[]} />)).toBe("");
  });
});
