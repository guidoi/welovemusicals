import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getActiveMusicals } from "../lib/data";

const source = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const position = (marker: string) => source.indexOf(marker);

describe("Musical-Detailseiten – Galerie früh nach kurzer Einleitung", () => {
  it("ordnet Einleitung, Galerie, Termine und vollständigen Fließtext vor den weiteren Bereichen an", () => {
    const markers = [
      'data-visual-surface="hero"',
      'ref={topCtaRef}',
      'data-testid="show-short-introduction"',
      '<MusicalGallery',
      '<TourDates',
      'data-testid="show-full-description"',
      'data-testid="desktop-trailer-section"',
      '{/* Story */}',
      'data-visual-surface="tickets"',
      'testId="musical-news-section"',
      '<MusicalQuotes',
      'data-testid="after-gallery-campaign-section"',
      '{/* Show Facts + FAQ */}',
    ];
    const positions = markers.map(position);
    expect(positions.every(index => index >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it("zeigt genau eine Galerie und nur bei vorhandenen Aufnahmen", () => {
    expect(source.match(/<MusicalGallery\b/g)).toHaveLength(1);
    expect(source).toContain('musical.gallery && musical.gallery.length > 0');
    expect(source).toContain('<MusicalGallery images={musical.gallery} preserveAspectRatio={musical.galleryPreserveAspectRatio} instagramPosts={getMusicalInstagramPosts(musical.id)} notice={musical.galleryNotice} />');
  });

  it("verwendet einen vorhandenen Kurztext statt abgeschnittener oder neu erfundener Beschreibung", () => {
    const intro = source.slice(position('data-testid="show-short-introduction"'), position('{/* Gallery */}'));
    expect(intro).toContain('{musical.description}');
    expect(intro).not.toContain('detailDescription.split');
    expect(intro).toContain('YouTubeEmbed');
    expect(intro).toContain('trailerReplacesKeyvisual');
    expect(intro).toContain('<MusicalKeyVisual');
    for (const musical of getActiveMusicals()) expect(musical.description.trim().length).toBeGreaterThan(0);
  });

  it("behält die vollständige ursprüngliche Absatzmap mit allen medienbezogenen Indizes einmal bei", () => {
    expect(source.match(/musical\.detailDescription\.split\('\\n\\n'\)\.map/g)).toHaveLength(1);
    const full = source.slice(position('data-testid="show-full-description"'), position('data-testid="desktop-trailer-section"'));
    expect(full).toContain("musical.detailDescription.split('\\n\\n').map((paragraph, i)");
    expect(full).toContain('inlineDescriptionCampaign.detailParagraphIndex');
    expect(full).toContain('musical.inlineDetailImageAfterParagraphIndex === i');
    expect(full).toContain('data-testid="mobile-inline-trailer"');
    expect(full).toContain('data-testid="inline-detail-image"');
    expect(full).toContain('data-testid="within-detail-description-campaign"');
    expect(full).not.toContain('<MusicalGallery');
  });

  it("lässt großen Ticketkasten und Travelcircus-Angebote unten vor den FAQ", () => {
    const gallery = position('<MusicalGallery');
    const tickets = position('data-visual-surface="tickets"');
    const travel = position('<TravelcircusOfferBox offer={travelcircusOffer} />');
    const faq = position('{/* Show Facts + FAQ */}');
    expect(tickets).toBeGreaterThan(position('{/* Story */}'));
    expect(travel).toBeGreaterThan(tickets);
    expect(travel).toBeGreaterThan(gallery);
    expect(travel).toBeLessThan(faq);
    expect(source).toContain('ref={ticketBoxRef}');
    expect(source).toContain('href={heroTicketLink}');
    expect(source).toContain('href={boxTicketLink}');
    expect(source).toContain('href={stickyTicketLink}');
  });
});
