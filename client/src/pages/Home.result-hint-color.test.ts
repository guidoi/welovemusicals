import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
const home = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
describe("Passende Showtipps im unveränderten Herzrot", () => {
  it("färbt nur den Ergebnistext samt Zahl, nicht Pfeil oder ungefilterte Alternativen", () => {
    expect(home).toContain('<span className={`min-w-0 ${hasNarrowingFilter ? "text-red" : ""}`}>');
    expect(home).toContain('<span data-testid="result-count" className={`font-extrabold ${hasNarrowingFilter ? "text-red" : "text-gold"}`}>');
    expect(home).toContain('<ArrowDown className="mt-1 h-4 w-4 shrink-0 text-gold');
    expect(home).toContain('onClick={scrollToUpdatedResults}');
    const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
    expect(css).toContain("--color-red: rgb(239, 68, 68)");
  });
  it("bewahrt sämtliche übrigen Startseitenbytes gegenüber a054cff", () => {
    const normalized = home
      .replace('<span className={`min-w-0 ${hasNarrowingFilter ? "text-red" : ""}`}>', '<span className="min-w-0">')
      .replace('<span data-testid="result-count" className={`font-extrabold ${hasNarrowingFilter ? "text-red" : "text-gold"}`}>', '<span data-testid="result-count" className="font-extrabold text-gold">')
      ;
    expect(createHash("sha256").update(normalized).digest("hex")).toBe("d81bbe487a209b9436a2a3871c4eed9d4f2184ba7aa802cc082be624f0618ce1");
  });
});
