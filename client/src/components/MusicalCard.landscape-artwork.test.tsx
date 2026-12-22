import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getActiveMusicals, getMusicalBySlug } from "@/lib/data";
import MusicalCard from "./MusicalCard";

vi.mock("wouter", () => ({
  Link: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

const firstImage = (html: string) => html.match(/<img\b[^>]*>/)![0];

describe("Vollständige Querkeyvisuals nach Nutzerpräzisierung22.12.2026", () => {
  for (const slug of ["burlesque", "titanic"]) {
    it.each([undefined, "Berlin"])(`${slug}: vollständiges Querbild im Home-/Stadtkontext %s`, locationCity => {
      const show = getMusicalBySlug(slug)!;
      const before = JSON.stringify(show);
      const html = renderToStaticMarkup(<MusicalCard musical={show} locationCity={locationCity} />);
      const image = firstImage(html);
      expect(image).toContain(`src="${show.keyvisual}"`);
      expect(image).toContain("keyvisual-landscape.webp");
      expect(image).toContain('class="h-full w-full object-contain"');
      expect(image).not.toMatch(/object-cover|scale-105|object-position/);
      expect(image).not.toContain("keyvisual-square.webp");
      expect(html).toContain('data-full-landscape-artwork="true"');
      expect(html).toContain("aspect-[16/10]");
      expect(html).toContain(`href="/musical/${slug}"`);
      expect(html).toContain("Infos &amp; Tickets");
      if (locationCity) {
        expect(html).toContain("Berlin (BlueMax Theater)");
        expect(html).toContain('data-testid="teaser-city-performance"');
      }
      expect(JSON.stringify(show)).toBe(before);
    });
  }

  it.each([undefined, "Berlin", "Wien"])("Titanic füllt mobil die abgerundete Bildfläche ohne Balken oder Beschnitt im Kontext %s", locationCity => {
    const show = getMusicalBySlug("titanic")!;
    const html = renderToStaticMarkup(<MusicalCard musical={show} locationCity={locationCity} />);
    expect(html).toContain('class="relative aspect-[350/193] md:aspect-[16/10] overflow-hidden bg-black"');
    expect(html).toContain("card-spotlight overflow-hidden rounded-xl");
    expect(firstImage(html)).toContain('class="h-full w-full object-contain"');
    expect(firstImage(html)).toContain(`src="${show.keyvisual}"`);
    expect(firstImage(html)).not.toMatch(/object-cover|scale-105/);
    expect(html).toContain("Infos &amp; Tickets");
    expect(html).toContain('href="/musical/titanic"');
    const burlesque = renderToStaticMarkup(<MusicalCard musical={getMusicalBySlug("burlesque")!} />);
    expect(burlesque).toContain('class="relative aspect-[16/10] overflow-hidden bg-black"');
    expect(burlesque).not.toContain("aspect-[350/193]");
  });

  it("erhält Quelle, Cover-Crop, Motivposition und Hoverzoom sämtlicher anderer aktiver Karten", () => {
    const others = getActiveMusicals().filter(show => !["burlesque", "titanic"].includes(show.id));
    expect(others.length).toBeGreaterThan(15);
    for (const show of others) {
      const html = renderToStaticMarkup(<MusicalCard musical={show} />);
      const image = firstImage(html);
      expect(image).toContain(`src="${show.homepageArtworkImage ?? show.image}"`);
      expect(image).toContain("object-cover");
      expect(image).toContain("group-hover:scale-105");
      expect(html).not.toContain("data-full-landscape-artwork");
      if (show.homepageArtworkImage && show.homepageArtworkObjectPosition) {
        expect(image).toContain(`object-position:${show.homepageArtworkObjectPosition}`);
      }
    }
  });
});
