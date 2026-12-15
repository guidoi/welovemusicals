import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMusicalVisualThemeStyle } from "@/lib/musical-visual-theme";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const factsCss = readFileSync(new URL("../components/MusicalShowFacts.css", import.meta.url), "utf8");
const sha = (source: string) => createHash("sha256").update(source).digest("hex");

describe("KDL – ausschließlich orange Contentflächen statt Gelb", () => {
  it("bewahrt alle übrigen CSS-Bytes einschließlich Header, anderer Shows und Galeriegeometrie", () => {
    const normalized = css
      .replace("/* KDL: kräftiges Orange aus der Keyvisual-Farbwelt für gut lesbare weiße Texte. */", "/* KDL: auf ausdrücklichen Wunsch Weiß, das leuchtende Gelb bleibt erhalten. */")
      .replace("    --musical-color: #BF5700;\n    --musical-color-deep: #B85000;\n    background-color: var(--musical-color);\n    background-image: none;\n", "")
      .replace("/* KDL: Highlights bleiben einfarbig auf dem lokalen Content-Orange. */", "/* KDL: Highlights ohne dunklere Tönung direkt auf dem klaren Showgelb. */");
    expect(sha(normalized)).toBe("370b06553f783e7cde7970a0c96fe69ad2b631a3425047b2849b4e34eb8723a8");
  });

  it("entfernt exakt die alte helle KDL-Feldausnahme und bewahrt alle anderen FAQ-Styles", () => {
    const oldRule = '/* KDL: klares helles Gelb statt der senfig wirkenden dunkleren Abstufung. */\n[data-musical-id="koenig-der-loewen"] .musical-show-facts .musical-show-facts-card {\n  background: color-mix(in srgb, var(--musical-color) 82%, white);\n}\n\n';
    const normalized = factsCss.replace("/* Aschenbrödel:", `${oldRule}/* Aschenbrödel:`);
    expect(sha(normalized)).toBe("134733fd452d988245f24ada933de9b9f0c420fd693e9993185f8f83f6be8e85");
  });

  it("belässt die zentrale KDL-Palette und damit Header und Pressestimmen unverändert", () => {
    expect(getMusicalVisualThemeStyle("koenig-der-loewen")).toEqual({
      "--musical-color": "#FFDD00",
      "--musical-color-deep": "#E6C700",
      "--musical-foreground": "#111111",
      "--musical-hero-color": "#171717",
      "--musical-hero-deep": "#111111",
    });
  });
});
