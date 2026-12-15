import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
const home = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
describe("Ergebniszeile mit Weiß/Gold und transparentem Zahlenring", () => {
  it("erhält weiße Ergebnislabels, einen transparenten goldenen Zahlenring und Goldpfeil", () => {
    expect(home).toContain('<span className="min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1">');
    expect(home).toContain('<span data-testid="result-count" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold">');
    expect(home).toContain("text-cream/90 transition-colors hover:text-cream");
    expect(home).toContain('<ArrowDown className="mt-2 h-4 w-4 shrink-0 text-gold');
    expect(home).toContain('onClick={scrollToUpdatedResults}');
    const hint = home.match(/<button[\s\S]*?data-testid="result-anchor-link"[\s\S]*?<\/button>/)?.[0] ?? "";
    expect(hint).not.toContain("text-red");
  });
  it("bewahrt außer den drei Zahlenring-Klassen sämtliche Startseitenbytes von a054cff", () => {
    const normalized = home
      .replace('<span className="min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1">', '<span className="min-w-0">')
      .replace('<span data-testid="result-count" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold">', '<span data-testid="result-count" className="font-extrabold text-gold">')
      .replace('<ArrowDown className="mt-2 h-4 w-4 shrink-0 text-gold', '<ArrowDown className="mt-1 h-4 w-4 shrink-0 text-gold')
      ;
    expect(createHash("sha256").update(normalized).digest("hex")).toBe("d81bbe487a209b9436a2a3871c4eed9d4f2184ba7aa802cc082be624f0618ce1");
  });
});
