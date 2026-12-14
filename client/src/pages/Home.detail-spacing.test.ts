import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const home = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");

describe("Nutzerabstände nach Bildheader und mobilem Preis-CTA vom 11.12.2026", () => {
  it("gibt dem Startseiten-Textbereich 48px mobil und 56px ab Desktop", () => {
    expect(home).toContain('id="musicals" className="pt-12 pb-16 md:pt-14 md:pb-24 scroll-mt-24"');
    expect(home).toContain('<NewsTicker articles={getLatestNews(3)} />');
    expect(home.indexOf('<NewsTicker')).toBeLessThan(home.indexOf('id="musicals"'));
  });

  it("vergrößert nur den mobilen Abstand nach dem Preis-CTA, nicht Detailhero oder Ticketlink", () => {
    expect(detail.match(/<section[^>]*data-visual-surface="introduction"[^>]*>/)?.[0]).toContain('className="pt-12 md:pt-16 pb-8 md:pb-10"');
    expect(detail).toContain('ref={topCtaRef} className="lg:hidden bg-background px-4 pt-2 md:pt-6 pb-2"');
    expect(detail).toContain('href={heroTicketLink}');
    expect(detail).toContain('className="musical-detail-hero relative mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)] min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden"');
  });
});
