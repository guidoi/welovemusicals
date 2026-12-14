import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sharedCss = readFileSync(new URL("./Header.search.css", import.meta.url), "utf8");
const header = readFileSync(new URL("./Header.tsx", import.meta.url), "utf8");

describe("Header-Umkreisfenster: ursprüngliche dunkle Gestaltung", () => {
  it("erhält das gesamte Header-Markup, Texte, Callbacks und Funktionen bytegleich", () => {
    expect(createHash("sha256").update(header.replace("h-20 md:h-20", "h-16 md:h-20")).digest("hex"))
      .toBe("1beb7599cbd37bbcac54fdc0a7c8da87ba935c1307b70b32b328e8d4aafd4419");
  });

  it("stellt den ursprünglichen dunklen Stil exakt wieder her und bewahrt die Lupe-Suche", () => {
    expect(createHash("sha256").update(sharedCss.replaceAll(" - 104px", " - 88px")).digest("hex"))
      .toBe("a5fb6a88e760b67a689e9d610036829b381f9d4bc0ed79648e4146d286ff8cea");
    expect(sharedCss).toContain("--panel-surface: #24211c;");
    expect(sharedCss).toContain("--panel-control: #373127;");
    expect(sharedCss).toContain("background: var(--color-gold);");
    expect(sharedCss).toContain("color: #ffffff;");
  });

  it("entfernt die verworfene helle Umkreisüberlagerung vollständig", () => {
    expect(sharedCss).not.toContain("Header.location.css");
    expect(sharedCss).not.toMatch(/--location-|#fffcf3|#ffd22e/);
    expect(existsSync(new URL("./Header.location.css", import.meta.url))).toBe(false);
  });
});
