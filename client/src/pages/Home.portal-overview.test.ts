import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const overview = homeSource.slice(
  homeSource.indexOf('/* ===== PORTAL OVERVIEW ===== */'),
  homeSource.indexOf('/* ===== NEWS ===== */'),
);

describe("sichtbare Portalübersicht auf der Startseite", () => {
  it("steht nach den Top-Musical-Empfehlungen direkt vor den News und der vollständigen Übersicht", () => {
    const featuredSection = homeSource.indexOf('/* ===== FEATURED MUSICALS ===== */');
    const overviewSection = homeSource.indexOf('/* ===== PORTAL OVERVIEW ===== */');
    const newsSection = homeSource.indexOf('/* ===== NEWS ===== */');
    const fullCatalogSection = homeSource.indexOf('/* ===== ALL MUSICALS ===== */');

    expect(featuredSection).toBeGreaterThanOrEqual(0);
    expect(overviewSection).toBeGreaterThan(featuredSection);
    expect(newsSection).toBeGreaterThan(overviewSection);
    expect(fullCatalogSection).toBeGreaterThan(newsSection);
    expect(overview.match(/<section\b/g)).toHaveLength(1);
  });

  it("zeigt die kompakte, vom Projektinhaber vorgegebene Nutzenübersicht einschließlich Musical-News", () => {
    expect(overview).toContain("Was dich bei We Love Musicals erwartet:");
    expect(overview).toContain("Aktuelle Musical- und Showtermine");
    expect(overview).toContain("Spielorte, Städte und Tourneeübersichten");
    expect(overview).toContain("Preise und zeitlich begrenzte Ticketaktionen");
    expect(overview).toContain("Empfehlungen nach Erlebniswelten wie Blockbuster, Familie oder Kult &amp; Klassiker");
    expect(overview).toContain("News aus der Musical-Landschaft");
    expect(overview.match(/<li\b/g)).toHaveLength(5);
    expect(overview).toContain('className="mt-5 grid gap-x-8 gap-y-3 text-sm leading-relaxed text-white sm:grid-cols-2 md:text-base"');
    expect(homeSource).not.toContain("We Love Musicals bündelt aktuelle Musicals und Shows");
    expect(homeSource).not.toContain('>We Love Musicals<');
    expect(homeSource).not.toContain("Direkt zum passenden Ticketangebot");
    expect(homeSource).not.toContain("größten deutschsprachigen Online-Blogs");
  });
});
