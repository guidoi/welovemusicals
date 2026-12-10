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

  it("bindet genau einen Top-3-Newsticker direkt nach dem HomeShowCarousel vor den Featured Musicals ein", () => {
    expect(homeSource).toContain('import NewsTicker from "@/components/NewsTicker";');
    expect(homeSource.match(/<NewsTicker\b/g)).toHaveLength(1);
    expect(homeSource).toMatch(
      /<HomeShowCarousel\b[\s\S]*?\/>\s*<NewsTicker\s+articles=\{getLatestNews\(3\)\}\s*\/>\s*\{\s*\/\* ===== FEATURED MUSICALS ===== \*\/\s*\}/,
    );
    const ticker = homeSource.indexOf("<NewsTicker");
    const featured = homeSource.indexOf("/* ===== FEATURED MUSICALS ===== */");
    const catalog = homeSource.indexOf("/* ===== ALL MUSICALS ===== */");
    expect(ticker).toBeGreaterThan(homeSource.indexOf("<HomeShowCarousel"));
    expect(featured).toBeGreaterThan(ticker);
    expect(catalog).toBeGreaterThan(featured);
  });
});
