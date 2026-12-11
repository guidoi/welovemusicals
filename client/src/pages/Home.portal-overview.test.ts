import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("kompakte Startseite ohne Erwartungsbox und große News-Section", () => {
  it("entfernt die Erwartungsbox samt Nutzen-Copy und die bisherige große News-Section", () => {
    expect(homeSource).not.toContain("portal-overview");
    expect(homeSource).not.toContain("Was dich bei We Love Musicals erwartet:");
    expect(homeSource).not.toContain("Aktuelle Musical- und Showtermine");
    expect(homeSource).not.toContain("Spielorte, Städte und Tourneeübersichten");
    expect(homeSource).not.toContain("Preise und zeitlich begrenzte Ticketaktionen");
    expect(homeSource).not.toContain("Empfehlungen nach Erlebniswelten wie Blockbuster, Familie oder Kult &amp; Klassiker");
    expect(homeSource).not.toContain("News aus der Musical-Landschaft");
    expect(homeSource).not.toContain("NewsTeaserSection");
    expect(homeSource).not.toContain("home-news-section");
    expect(homeSource).not.toContain("Aktuelle Musical-News");
  });

  it("bindet die gewünschte Top-3-Laufschrift zwischen HomeShowCarousel und Featured-Block ein", () => {
    expect(homeSource).toContain('import NewsTicker from "@/components/NewsTicker";');
    expect(homeSource).toContain('import { getLatestNews } from "@/lib/news";');
    expect(homeSource).toContain('<NewsTicker articles={getLatestNews(3)} />');
    expect(homeSource).toMatch(
      /<HomeShowCarousel\b[\s\S]*?\/>\s*<NewsTicker articles=\{getLatestNews\(3\)\} \/>\s*\{\s*\/\* ===== FEATURED MUSICALS ===== \*\/\s*\}/,
    );
    const featured = homeSource.indexOf("/* ===== FEATURED MUSICALS ===== */");
    const catalog = homeSource.indexOf("/* ===== ALL MUSICALS ===== */");
    expect(featured).toBeGreaterThan(homeSource.indexOf("<HomeShowCarousel"));
    expect(catalog).toBeGreaterThan(featured);
    expect(homeSource).toContain('id="musicals" className="pt-12 pb-16 md:pt-14 md:pb-24 scroll-mt-24"');
  });
});
