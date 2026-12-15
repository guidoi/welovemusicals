import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const filterSource = readFileSync(new URL("../components/MusicalFilters.tsx", import.meta.url), "utf8");

describe("Startseiten-Erlebnisfilter", () => {
  it("nutzt sichtbare Auswahlbuttons ohne zusätzliche Erlebniswelt-Beschriftung", () => {
    expect(homeSource).toContain('rounded-2xl border border-gold/20 bg-card/60');
    expect(homeSource).toContain('const dynamicDiscoveryHeadline = selectedExperienceCategory?.discoveryHeadline ?? "Welche Show passt zu dir?";');
    expect(homeSource).toContain("const dynamicDiscoveryIntro = selectedExperienceCategory");
    expect(homeSource).toContain('import { getDiscoveryResultHint } from "@/lib/discovery-result-hint";');
    expect(homeSource).toContain("const dynamicResultHint = getDiscoveryResultHint({");
    expect(homeSource).not.toContain("Entdecke nach Erlebniswelt");
    expect(filterSource).toContain('aria-label="Musical-Auswahl"');
    expect(filterSource).not.toContain("Erlebniswelt");
    expect(filterSource).not.toContain("discover-filter-heading");
    expect(filterSource).not.toContain('data-testid="filter-result-count"');
    expect(filterSource).toContain("EXPERIENCE_CATEGORIES");
    expect(filterSource).toContain("category.shortLabel");
    expect(filterSource).not.toContain('hidden sm:inline">{category.label}</span>');
    expect(filterSource).not.toContain("Alle Kategorien");
    expect(filterSource).toContain("Alle Musicals &amp; Shows");
    expect(filterSource).not.toContain("Alle Shows");
  });

  it("setzt Länder als Buttons um und entfernt die Sortierung", () => {
    expect(filterSource).toContain("COUNTRY_FILTERS");
    expect(filterSource).toContain("country.label");
    expect(filterSource).toContain('border-white text-white hover:border-white');
    expect(filterSource).toContain('border-gold text-gold');
    expect(filterSource).not.toContain("Sortierung");
    expect(homeSource).not.toContain("sortOption");
    expect(homeSource).not.toContain("setSortOption");
  });

  it("stellt eine moderne Ortsauswahl mit Suche, Schnellwahl und Umkreissuche bereit", () => {
    expect(filterSource).toContain("Ort finden");
    expect(filterSource).toContain("Stadt eingeben");
    expect(filterSource).toContain("Beliebte Musical-Städte");
    expect(filterSource).toContain("In meiner Nähe");
    expect(filterSource).toContain('data-testid="city-finder-panel"');
  });

  it("unterscheidet eine doppelfreie Fortsetzung von einer vollständigen Ergebnisansicht", () => {
    expect(homeSource).toContain("const [showCompleteCatalog, setShowCompleteCatalog] = useState(false);");
    expect(homeSource).toContain("const includeHighlightsInOverview = showCompleteCatalog || hasNarrowingFilter;");
    expect(homeSource).toContain("getEditorialOverviewMusicals(includeHighlightsInOverview, managedMusicals)");
    expect(homeSource).toContain("{dynamicDiscoveryHeadline}");
    expect(homeSource).toContain("onFiltersReset={resetToAdditionalOverview}");
    expect(homeSource).toContain("const resetToAdditionalOverview = useCallback(() => {");
  });

  it("stellt aus einer geteilten Erlebniswelt-URL die vollständige Übersicht wieder her", () => {
    expect(homeSource).toContain("getExperienceCategoryFromSearch(window.location.search)");
    expect(homeSource).toContain("createExperienceCategoryHref(category)");
    expect(homeSource).not.toContain('data-testid="overview-reset-button"');
    expect(homeSource).not.toContain('aria-label="Zurück zur Übersicht"');
    expect(homeSource).not.toContain("<ArrowLeft");
  });

  it("macht den dynamischen Ergebnis-Hinweis zum klickbaren Anker", () => {
    expect(homeSource).toContain('data-testid="result-anchor-link"');
    expect(homeSource).toContain("onClick={scrollToUpdatedResults}");
    expect(homeSource).toContain('aria-label={dynamicResultHint.ariaLabel}');
    expect(homeSource).toContain("group-hover:translate-y-0.5");
    expect(homeSource).toContain('includeHighlightsInOverview ? "mb-6" : "mb-10"');
  });

  it("führt die Ergebnisse mit einer dynamischen, nutzenorientierten Einleitung", () => {
    expect(homeSource).toContain("const dynamicDiscoveryHeadline = selectedExperienceCategory?.discoveryHeadline");
    expect(homeSource).toContain("selectedExperienceCategory.description");
    expect(homeSource).toContain("Entdecke Musicals und Shows in deiner Nähe");
    expect(homeSource).toContain("Entdecke Musicals und Shows, die zu deinem Geschmack passen");
  });

  it("führt Filterklicks nach der Aktualisierung sanft zum Ergebnisbereich", () => {
    expect(homeSource).toContain("const scrollToUpdatedResults = useCallback(() => {");
    expect(homeSource).toContain("window.setTimeout(scrollToFirstResult, 80);");
    expect(homeSource).toContain("const stickyFilterAllowance = 48;");
    expect(homeSource).toContain("const safetyGap = isDesktop ? 16 : 26;");
    expect(homeSource).toContain("- headerHeight - stickyFilterAllowance - safetyGap");
    expect(homeSource).toContain("scrollToUpdatedResults();");
    expect(homeSource).toContain("const dynamicDiscoveryIntro = selectedExperienceCategory");
  });

  it("hält eine kompakte Filterleiste unter dem Header erreichbar", () => {
    expect(homeSource).toContain('data-testid="sticky-filter-bar"');
    expect(homeSource).toContain("const scrollToFilterPanel = useCallback(() => {");
    expect(homeSource).toContain("Array.from(resultGrid.children).filter(");
    expect(homeSource).toContain('child.id.startsWith("musical-")');
    expect(homeSource).toContain("const secondRowCard = resultCards.find((card) => (");
    expect(homeSource).toContain("const secondRowRevealOffset = headerHeight + 24;");
    expect(homeSource).toContain("secondRowCard.getBoundingClientRect().top <= secondRowRevealOffset");
    expect(homeSource).toContain("Filter anpassen");
    expect(homeSource).toContain('aria-label="Filter zurücksetzen"');
  });

  it("unterscheidet im Ergebnis-Hinweis zwischen weiteren, allen und passenden Shows", () => {
    expect(homeSource).toContain("const dynamicResultHint = getDiscoveryResultHint({");
    expect(homeSource).toContain("hasNarrowingFilter,");
    expect(homeSource).toContain("showCompleteCatalog,");
    expect(homeSource).toContain("{dynamicResultHint.beforeCount}");
    expect(homeSource).toContain("{dynamicResultHint.count}");
    expect(homeSource).toContain("{dynamicResultHint.afterCount}");
    expect(homeSource).not.toContain('data-testid="results-count-label"');
    expect(filterSource).not.toContain('resultCount');
  });

  it("führt mit cremeweißen Ergebnislabels, goldener Zahl und goldenem Pfeil", () => {
    expect(homeSource).toContain('data-testid="result-anchor-link"');
    expect(homeSource).toContain('flex max-w-xl items-start gap-2 text-left text-sm font-semibold leading-relaxed text-cream/90');
    expect(homeSource).toContain('<ArrowDown className="mt-2 h-4 w-4 shrink-0 text-gold');
    expect(homeSource).toContain('<span className="min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1">');
    expect(homeSource).toContain('data-testid="result-count"');
    expect(homeSource).toContain('<span data-testid="result-count" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold">');
    expect(homeSource).not.toContain('data-testid="result-count-heart"');
    expect(homeSource).not.toContain('<Heart');
  });

  it("blendet aktualisierte Teaser dezent und mit reduzierter Bewegungsoption ein", () => {
    expect(homeSource).toContain("const [resultAnimationKey, setResultAnimationKey] = useState(0);");
    expect(homeSource).toContain("const animateUpdatedResults = useCallback(() => {");
    expect(homeSource).toContain("filterAnimationKey={resultAnimationKey || undefined}");
    expect(homeSource).toContain("useReducedMotion");
  });

  it("markiert die aktive Erlebniswelt ruhig und klar", () => {
    expect(filterSource).toContain('"border-2 border-gold bg-transparent text-gold shadow-[0_0_0_1px_rgba(184,148,74,0.35)] font-bold"');
    expect(filterSource).not.toContain("theater-light-shine");
    expect(filterSource).not.toContain("shineTrigger");
  });

  it("hält Länderbuttons in weißer Lesefarbe und die aktive Auswahl gold", () => {
    expect(filterSource).toContain('"border-gold text-gold font-bold"');
    expect(filterSource).toContain('"border-white text-white hover:border-white font-normal"');
    expect(filterSource).toContain('border border-gold/45 bg-transparent px-4');
    expect(filterSource).toContain('rounded-xl border border-gold/20 bg-transparent');
  });

  it("ordnet den bestehenden Ortsfinder auf Desktop unter den Länderbuttons links an", () => {
    expect(filterSource).toContain('className="relative lg:col-start-1 lg:justify-self-start"');
    expect(filterSource).not.toContain("lg:justify-self-end");
    expect(filterSource).toContain('className="grid gap-4 border-t border-gold/15 pt-5 lg:grid-cols-[auto,minmax(0,1fr)] lg:items-start"');
    expect(filterSource).toContain('absolute right-0 z-50');
    expect(filterSource).toContain('sm:w-[26rem] lg:left-0 lg:right-auto');
  });

});
