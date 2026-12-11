import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
const data = readFileSync(new URL("../lib/data.ts", import.meta.url), "utf8");
const homeCarousel = readFileSync(new URL("../components/HomeShowCarousel.tsx", import.meta.url), "utf8");
const citiesComponent = readFileSync(new URL("../components/AschenbroedelHeroCities.tsx", import.meta.url), "utf8");
const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
const hero = detail.match(/<section data-visual-surface="hero"[\s\S]*?<\/section>/)?.[0] ?? "";
const imageTag = normalize(hero.match(/<img\b[\s\S]*?\/>/)?.[0] ?? "");
const aschenbroedel = data.match(/id: "dreihaselnuesse",[\s\S]*?keyvisual:/)?.[0] ?? "";
const kdl = data.match(/id: "der-kleine-lord",[\s\S]*?keyvisual:/)?.[0] ?? "";

describe("MusicalDetail: Aschenbrödel-Hero bleibt der einzige Cover-Override", () => {
  it("überschreibt object-fit nur für Drei Haselnüsse und lässt den heroImageFit-Fallback bestehen", () => {
    expect(imageTag).toBe(
      '<img src={musical.heroImage || musical.image} alt={musical.heroImageAlt || musical.title} className="w-full h-full object-cover object-top" style={musical.id === "dreihaselnuesse" ? { objectFit: "cover" } : musical.heroImageFit ? { objectFit: musical.heroImageFit } : undefined} decoding="async" sizes="100vw" />',
    );
    expect(hero.match(/objectFit/g)).toHaveLength(2);
    expect(hero).toContain('musical.id === "dreihaselnuesse" ? { objectFit: "cover" }');
    expect(hero).toContain("musical.heroImageFit ? { objectFit: musical.heroImageFit } : undefined");
    expect(detail.match(/musical\.id === "dreihaselnuesse" \? \{ objectFit: "cover" \}/g)).toHaveLength(1);
  });

  it("behält Hero-Crop, Herohöhe, Bildquelle und Overlay unverändert", () => {
    expect(hero).toContain('className="musical-detail-hero relative mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)] min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden"');
    expect(hero).toContain('className="w-full h-full object-cover object-top"');
    expect(hero).toContain('src={musical.heroImage || musical.image}');
    expect(hero).toContain('<div data-testid="musical-hero-overlay" className="absolute inset-0 musical-hero-overlay" />');
    expect(hero.match(/<img\b/g)).toHaveLength(1);
    expect(hero).not.toMatch(/object-contain|object-center|object-bottom|objectPosition|scale-|transform:/);
  });

  it("bewahrt die contain-Daten für Aschenbrödel und DKL sowie deren Hero-Bilder", () => {
    expect(aschenbroedel).toContain("heroImage:");
    expect(aschenbroedel).toContain('heroImageFit: "contain"');
    expect(kdl).toContain("heroImage:");
    expect(kdl).toContain('heroImageFit: "contain"');
  });

  it("belässt den Home-Inline-Fit unverändert; der Cover-Ausschnitt wird ausschließlich per CSS gesteuert", () => {
    expect(homeCarousel).toContain("heroImageFit: musical.heroImageFit");
    expect(homeCarousel).toContain("...(musical.heroImageFit ? { objectFit: musical.heroImageFit } : {})");
    const homeImage = homeCarousel.match(/<img\s+key=\{imageKey\}[\s\S]*?\/>/)?.[0] ?? "";
    expect(homeImage).toContain('data-testid="home-show-image"');
    expect(homeImage).not.toContain('musical.id === "dreihaselnuesse"');
  });

  it("behält die Aschenbrödel-Vier-Städtekomponente und ihre Verlinkung unverändert", () => {
    expect(detail).toContain('import AschenbroedelHeroCities from "@/components/AschenbroedelHeroCities";');
    expect(detail).toContain(
      '<AschenbroedelHeroCities cities={musical.tourDates?.length ? musical.tourDates.map(({ city }) => city) : musical.cities ?? []} />',
    );
    expect(detail).toContain('musical.id === "dreihaselnuesse" ? (');
    expect(citiesComponent).toContain('data-testid="aschenbroedel-hero-cities"');
    expect(citiesComponent).toContain('data-testid="hero-featured-cities"');
    expect(citiesComponent).toContain('data-testid="hero-city-count"');
  });
});
