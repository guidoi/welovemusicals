import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const config = readFileSync(new URL("../../../vite.config.ts", import.meta.url), "utf8");
const app = readFileSync(new URL("../App.tsx", import.meta.url), "utf8");
const main = readFileSync(new URL("../main.tsx", import.meta.url), "utf8");

describe("Produktions-CSS ohne fehleranfällige Nachladung bei Routenwechseln", () => {
  it("bündelt alle lokalen Styles initial statt eigener Instagram-/Detail-CSS-Chunks", () => {
    expect(config).toMatch(/build:\s*\{[^}]*cssCodeSplit:\s*false/s);
    expect(main).toContain('import "./index.css"');
    expect(config).toContain("this.emitFile({");
    expect(config).not.toContain("bundle['_headers'] =");
  });

  it("behält Lazy-JavaScript, internes Routing und natives Reloadverhalten unverändert", () => {
    expect(app).toContain('lazy(() => import("./pages/MusicalDetail"))');
    expect(app).toContain('lazy(() => import("./pages/NewsArticle"))');
    expect(main).not.toContain("location.reload");
    expect(main).not.toContain("location.replace");
  });
});
