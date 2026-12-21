import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMusicalVisualTheme } from "@/lib/musical-visual-theme";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const selector = '.musical-detail-page[data-testid="musical-detail-page"]:is([data-musical-id="eiskoenigin"], [data-musical-id="dreihaselnuesse"]) :is([data-visual-surface="gallery"], [data-visual-surface="story"], [data-visual-surface="highlights"], [data-visual-surface="facts"])';
const rule = css.slice(css.indexOf(selector)).match(/^[^{]+\{([^}]+)\}/)?.[1] ?? "";

function whiteContrast(hex: string) {
  const values = [1, 3, 5].map(offset => {
    const v = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722 + 0.05);
}

describe("Eiskönigin und Aschenbrödel – weiße Texte auf Blau", () => {
  it("setzt nur Galerie-, Story-, Highlight- und Infoflächen der zwei Shows lokal auf Weiß", () => {
    expect(css.split(selector)).toHaveLength(2);
    expect(rule).toContain("--musical-foreground: #FFFFFF;");
    expect(css).toContain("color: var(--musical-foreground);");
    expect(rule).not.toMatch(/font-size|padding|margin|shadow|border|!important/);
  });

  it("hält weiße Texte auf beiden lokalen Blautönen bei mindestens4,5:1", () => {
    expect(rule).toContain("--musical-color: #0873E6;");
    expect(rule).toContain("--musical-color-deep: #0869D4;");
    expect(whiteContrast("#0873E6")).toBeGreaterThanOrEqual(4.5);
    expect(whiteContrast("#0869D4")).toBeGreaterThanOrEqual(4.5);
  });

  it("bewahrt die zentralen Paletten für Header, Pressestimmen und andere Bereiche", () => {
    expect(getMusicalVisualTheme("eiskoenigin")).toEqual({ color: "#0B88E6", deep: "#0A80D8" });
    expect(getMusicalVisualTheme("dreihaselnuesse")).toEqual({ color: "#0C82FA", deep: "#0C7DF0" });
    expect(rule.trim().split("\n").map(line => line.trim())).toEqual([
      "--musical-foreground: #FFFFFF;",
      "--musical-color: #0873E6;",
      "--musical-color-deep: #0869D4;",
    ]);
  });
});

describe("Salon Rosie – weiß auf Orange", () => {
  it("begrenzt Salon Rosies Weiß auf Story, Highlights und Fakten/FAQ mit ausreichendem Kontrast", () => {
    const scope = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="salon-rosie"] :is([data-visual-surface="story"], [data-visual-surface="highlights"], [data-visual-surface="facts"])';
    const local = css.slice(css.indexOf(scope)).match(/^[^{]+\{([^}]+)\}/)?.[1] ?? "";
    expect(css.split(scope)).toHaveLength(2);
    expect(local).toContain("--musical-foreground: #FFFFFF;");
    expect(local).toContain("--musical-color: #C04F00;");
    expect(local).toContain("--musical-color-deep: #AD4700;");
    expect(whiteContrast("#C04F00")).toBeGreaterThanOrEqual(4.5);
    expect(whiteContrast("#AD4700")).toBeGreaterThanOrEqual(4.5);
    expect(getMusicalVisualTheme("salon-rosie")).toEqual({ color: "#E66B0B", deep: "#CF610A" });
  });
});

it("entfernt ausschließlich Salon Rosies Galerie, ohne deren Bilddaten zu löschen", () => {
  const detail = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");
  expect(detail).toContain('{musical.id !== "salon-rosie" && musical.gallery && musical.gallery.length > 0 && (');
  expect(detail).toContain("<MusicalGallery images={musical.gallery} preserveAspectRatio={musical.galleryPreserveAspectRatio} instagramPosts={getMusicalInstagramPosts(musical.id)} />");
});

it("zeigt TINA weiß auf sattem Gold ohne gedämpften Verlauf und mit erhaltenem Kontrast", () => {
  const scope = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="tina-das-musical"] :is([data-visual-surface="gallery"], [data-visual-surface="story"], [data-visual-surface="highlights"], [data-visual-surface="facts"])';
  const local = css.slice(css.indexOf(scope)).match(/^[^{]+\{([^}]+)\}/)?.[1] ?? "";
  expect(css.split(scope)).toHaveLength(2);
  expect(local).toContain("--musical-foreground: #FFFFFF;");
  expect(local).toContain("--musical-color: #9C6800;");
  expect(local).toContain("--musical-color-deep: #8F5C00;");
  expect(local).toContain("background-color: var(--musical-color);");
  expect(local).toContain("background-image: none;");
  expect(whiteContrast("#9C6800")).toBeGreaterThanOrEqual(4.5);
  expect(whiteContrast("#8F5C00")).toBeGreaterThanOrEqual(4.5);
});

it("zeigt KDL-Schrift weiß auf lokalem Orange bei unveränderter zentraler Gelbpalette", () => {
  const scope = '.musical-detail-page[data-testid="musical-detail-page"][data-musical-id="koenig-der-loewen"] :is([data-visual-surface="gallery"], [data-visual-surface="story"], [data-visual-surface="highlights"], [data-visual-surface="facts"])';
  const local = css.slice(css.indexOf(scope)).match(/^[^{]+\{([^}]+)\}/)?.[1] ?? "";
  expect(css.split(scope)).toHaveLength(2);
  expect(local.trim().split("\n").map(line => line.trim())).toEqual([
    "--musical-foreground: #FFFFFF;",
    "--musical-color: #BF5700;",
    "--musical-color-deep: #B85000;",
    "background-color: var(--musical-color);",
    "background-image: none;",
  ]);
  expect(whiteContrast("#BF5700")).toBeGreaterThanOrEqual(4.5);
  expect(whiteContrast("#B85000")).toBeGreaterThanOrEqual(4.5);
  expect(getMusicalVisualTheme("koenig-der-loewen")).toEqual({ color: "#FFDD00", deep: "#E6C700" });
});
