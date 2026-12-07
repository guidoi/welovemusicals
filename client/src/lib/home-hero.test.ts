import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HOME_HERO_ALT, HOME_HERO_IMAGE, HOME_HERO_TEASER } from "./home-hero";

const homeSource = readFileSync(new URL("../pages/Home.tsx", import.meta.url), "utf8");
const heroSource = homeSource.split("{/* ===== HERO SECTION ===== */}")[1]
  .split("{/* ===== FEATURED MUSICALS ===== */}")[0];

describe("Startseiten-Hero", () => {
  it("verwendet das König-der-Löwen-Motiv mit Rafiki rechts vor der Sonne", () => {
    expect(HOME_HERO_IMAGE).toBe("/images/kdl/KDL_HH_Prio1_Rafiki_(c)StageEntertainment-1.jpg");
    expect(HOME_HERO_ALT).toContain("Rafiki");
    expect(HOME_HERO_ALT).toContain("Savannensonne");
    expect(HOME_HERO_TEASER).toContain("Musicals und Shows");
    expect(HOME_HERO_TEASER).not.toContain("Deutschland, Österreich und der Schweiz");
  });

  it("zeigt die vom Nutzer freigegebene Headline ohne Beschreibung oder Zusatzslogan", () => {
    expect(heroSource).toContain("Entdecke die schönsten Musicals und finde");
    expect(heroSource).toContain('<span className="gold-gradient">dein nächstes Highlight</span>');
    expect(heroSource.match(/<h1\b/g)).toHaveLength(1);
    expect(heroSource).not.toContain("Dein nächster großer");
    expect(heroSource).not.toContain("HOME_HERO_TEASER");
    expect(heroSource).not.toContain("Licht aus, Magie an!");
    expect(heroSource).not.toMatch(/<p\b/);
  });

  it("behält auf ausdrücklichen Nutzerwunsch die dynamischen Musical- und Städteanzahlen", () => {
    expect(heroSource).toContain("{managedMusicals.length} Musicals");
    expect(heroSource).toContain("const s = new Set<string>()");
    expect(heroSource).toContain("return s.size;");
    expect(heroSource).toContain("Städte</span>");
    expect(heroSource).toContain("<Music");
    expect(heroSource).toContain("<MapPin");
  });

  it("belässt beide Erlebnisnavigationen und die stabilen Hero-Abstände unverändert", () => {
    expect(heroSource.match(/<HeroAnchorNavigation\b/g)).toHaveLength(2);
    expect(heroSource.match(/variant="categories"/g)).toHaveLength(2);
    expect(heroSource).toContain('placement="hero-mobile"');
    expect(heroSource).toContain('placement="hero-desktop"');
    expect(heroSource).toContain("onNavigate={handleHeroNavigation}");
    expect(heroSource).toContain("HOME_HERO_CONTENT_TOP_CLASS");
    expect(heroSource).toContain("DESKTOP_HERO_SECTION_CLASS");
    expect(heroSource).toContain("bg-gradient-to-b from-background/80 via-background/40 to-background");
  });
});
