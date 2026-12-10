import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("Hero-Kategorie-Einstiege", () => {
  it("übernimmt eine gewählte Erlebniswelt und zeigt alle passenden Shows an", () => {
    expect(homeSource).toContain('if (kind === "category" && item.categoryId)');
    expect(homeSource).toContain('if (kind === "overview" && item.id === "all-musicals")');
    expect(homeSource).toContain('setShowCompleteCatalog(true);');
    expect(homeSource).toContain("setCategoryFilter(item.categoryId);");
    expect(homeSource).toContain('setCountryFilter("alle");');
    expect(homeSource).toContain('setCityFilter("alle");');
    expect(homeSource).toContain("setShowAllMusicals(true);");
    expect(homeSource).toContain("trackExperienceCategorySelection({");
    expect(homeSource).toContain("analyticsConsent: consent?.analytics === true");
    expect(homeSource).toContain("hasExperienceCategory(musical, categoryFilter)");
    expect(homeSource).not.toContain("theaterLightKey");
    expect(homeSource).not.toContain("pendingCategoryFilterShine");
    expect(homeSource).not.toContain("guideHeroCategoryToFirstResult");
    expect(homeSource).toContain("<Header />");
    expect(homeSource).toContain("<HomeShowCarousel");
    expect(homeSource).toContain("<ExperienceSliderNavigation");
    expect(homeSource).not.toContain("staticOnMobile");
    expect(homeSource).toContain('filterAnimationKey={resultAnimationKey || undefined}\n                  showLocation={false}');
    expect(homeSource).not.toContain('showDescription=');
    expect(homeSource).not.toContain('mb-4 text-[17px] leading-[1.4]');
  });

  it("führt Kategorie-Einstiege nach dem Commit am unbewegten ersten Ergebnisanker aus", () => {
    expect(homeSource).toContain('const [experienceScrollRequest, setExperienceScrollRequest] = useState(0);');
    expect(homeSource).toContain('setExperienceScrollRequest((request) => request + 1);');
    expect(homeSource).toContain('if (experienceScrollRequest === 0) return;');
    expect(homeSource).toContain('const frame = window.requestAnimationFrame(() => {');
    expect(homeSource).toContain('const anchor = firstResultRef.current;');
    expect(homeSource).toContain('window.scrollTo(getExperienceResultsScrollOptions({');
    expect(homeSource).toContain('resultGrid: resultGridRef.current,');
    expect(homeSource).toContain('stickyFilterBar: document.querySelector<HTMLElement>(\'[data-testid="sticky-filter-bar"]\'),');
    expect(homeSource).toContain('window.cancelAnimationFrame(frame);');
    expect(homeSource).toContain('if (!isPricingLoading) setExperienceScrollRequest(0);');
    expect(homeSource).toContain('const cancelOnInteraction = () => setExperienceScrollRequest(0);');
    expect(homeSource).toContain('window.removeEventListener(event, cancelOnInteraction)');
    expect(homeSource).toContain('}, [experienceScrollRequest, isPricingLoading, reduceMotion]);');
  });

  it("verhindert konkurrierende Hash- oder Hero-Sprünge bei gültigen Kategorie-URLs", () => {
    expect(homeSource).toContain('if (hash && !getExperienceCategoryFromSearch(window.location.search))');
    expect(homeSource).toContain('return () => window.clearTimeout(timer);');
    expect(homeSource).toContain('if (getExperienceCategoryFromSearch(window.location.search)) return;');
    expect(homeSource).toContain('setExperienceScrollRequest(0);');
    expect(homeSource).toContain('getHeroAnchorHistoryAction(window.history.state)');
    expect(homeSource).toContain('window.history.scrollRestoration = "manual";');
    expect(homeSource).toContain('window.history.scrollRestoration = "auto";');
    expect(homeSource).toContain('window.clearTimeout(timeout);');
    expect(homeSource).toContain('window.scrollTo({ ...getHomeHeroScrollOptions(), behavior: "instant" });');
  });

  it("erkennt die zweite Kartenreihe anhand stabiler Layoutkoordinaten statt Einblendungsanimation", () => {
    expect(homeSource).toContain('const firstResultTop = resultCards[0]?.offsetTop;');
    expect(homeSource).toContain('firstResultTop !== undefined && card.offsetTop > firstResultTop + 4');
    expect(homeSource).not.toContain('card.getBoundingClientRect().top > firstResultTop + 4');
    expect(homeSource).toContain('secondRowCard.getBoundingClientRect().top <= secondRowRevealOffset');
  });
});
