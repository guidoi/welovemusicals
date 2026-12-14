import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { RADIUS_OPTIONS } from "./PlzSearch";

const source = readFileSync("client/src/components/Header.tsx", "utf8");
const css = readFileSync("client/src/components/Header.search.css", "utf8");
const panels = source.slice(source.indexOf("      {/* PLZ-Overlay */}"), source.indexOf("      {/* Mobile Menu */}"));

// Real open-state interactions and result navigation are additionally exercised in browser QA.
describe("Header-Suchfenster: kurze Texte und gemeinsame Gestaltung", () => {
  it("reduziert die Umkreissuche auf Titel, Postleitzahl und klare Standortalternative", () => {
    expect(panels).toContain('id="header-location-title" className="header-panel-title">Musicals in deiner Nähe</h2>');
    expect(panels).not.toContain("PLZ eingeben oder Standort verwenden");
    expect(panels).not.toContain("Musicals &amp; Shows in deiner Nähe");
    expect(panels).toContain('placeholder="Postleitzahl"');
    expect(panels).toContain('aria-label="Postleitzahl"');
    expect(panels).toContain('autoComplete="postal-code"');
    expect(panels).toContain("Standort verwenden");
    expect(panels.match(/onClick=\{handleGeolocate\}/g)).toHaveLength(1);
  });

  it("erhält die fünf Umkreise, den Standardwert und sämtliche Eingabe-/Standorthandlers", () => {
    expect(RADIUS_OPTIONS).toEqual([25, 50, 100, 150, 200]);
    expect(source).toContain("const [plzRadius, setPlzRadius] = useState(50)");
    expect(panels).toContain("RADIUS_OPTIONS.map((r)");
    expect(panels).toContain("aria-pressed={plzRadius === r}");
    expect(panels).toContain("onClick={() => setPlzRadius(r)}");
    expect(panels).toContain("onClick={handlePlzSearch}");
    expect(panels).toContain('onKeyDown={(e) => { if (e.key === "Enter") handlePlzSearch(); }}');
    expect(panels).toContain("disabled={plzLoading || plzInput.length < 4}");
    expect(panels).toContain("onClick={handlePlzClear}");
    expect(panels).toContain('role="alert"');
    expect(panels).toContain('aria-label="Umkreissuche zurücksetzen"');
  });

  it("benennt die Lupe knapp und erhält die echte Katalogsuche und das Detailrouting", () => {
    expect(panels).toContain('id="header-search-title" className="header-panel-title">Musical finden</h2>');
    expect(panels).toContain('placeholder="Musical oder Stadt"');
    expect(panels).toContain('aria-label="Musical suchen"');
    expect(panels).toContain("onChange={(e) => handleSearch(e.target.value)}");
    expect(panels).toContain("onClick={() => handleResultClick(musical)}");
    expect(panels).toContain('aria-label="Suchbegriff löschen"');
    expect(panels).toContain('aria-label="Suche schließen"');
    expect(source).toContain("const allMusicals = getActiveMusicals()");
    expect(source).toContain('navigate(`/musical/${musical.slug || musical.id}`)');
    expect(panels).toContain('Keine Musicals für „{searchQuery}" gefunden.');
  });

  it("kapselt beide Fenster als beschriftete Bereiche mit einer gemeinsamen Stylesheet-Klasse", () => {
    expect(panels.match(/className="header-search-panel"/g)).toHaveLength(2);
    expect(panels.match(/role="region"/g)).toHaveLength(2);
    expect(panels).toContain('aria-labelledby="header-location-title"');
    expect(panels).toContain('aria-labelledby="header-search-title"');
    expect(source).toContain('import "./Header.search.css";');
    expect(panels).not.toMatch(/backdrop-blur|border-gold\/20|border-white\/28|text-muted-foreground/);
    expect(css).toContain("--panel-surface: #24211c;");
    expect(css).toContain("--panel-control: #373127;");
    expect(css).toContain("color: #ffffff;");
    expect(css).toContain("background: var(--color-gold);");
    expect(css).not.toMatch(/(?:^|\n)(?:body|html|:root|\.container)\s*\{/);
  });

  it("hält Touchflächen, Fokus und intern scrollbar begrenzte Fenster für Mobil und Desktop bereit", () => {
    expect(css).toContain("min-height: 44px;");
    expect(css).toContain("height: 54px;");
    expect(css).toContain("font-size: 16px;");
    expect(css).toContain("max-height: calc(100dvh - 104px)");
    expect(css).toContain("overflow-y: auto;");
    expect(css).toContain("width: min(640px, calc(100% - 48px))");
    expect(css).toContain("outline: 2px solid var(--color-gold)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(source).toContain('if (e.key === "Escape")');
  });
});
