import { describe, expect, it } from "vitest";
import { getDiscoveryResultHint } from "./discovery-result-hint";

describe("getDiscoveryResultHint", () => {
  it("bezeichnet die ungefilterte Fortsetzung kurz als weitere Shows", () => {
    expect(getDiscoveryResultHint({ count: 11, hasNarrowingFilter: false, showCompleteCatalog: false })).toEqual({
      text: "11 weitere Musicals & Shows",
      beforeCount: "",
      afterCount: "weitere Musicals & Shows",
      count: 11,
      ariaLabel: "Zu 11 weiteren Musicals und Shows springen",
    });
  });

  it("bezeichnet die vollständige Übersicht kurz als alle Shows", () => {
    expect(getDiscoveryResultHint({ count: 20, hasNarrowingFilter: false, showCompleteCatalog: true })).toEqual({
      text: "Alle 20 Musicals & Shows",
      beforeCount: "Alle",
      afterCount: "Musicals & Shows",
      count: 20,
      ariaLabel: "Zu allen 20 Musicals und Shows springen",
    });
  });

  it("verwendet passende Showtipps nur für eine aktive Auswahl", () => {
    expect(getDiscoveryResultHint({ count: 4, hasNarrowingFilter: true, showCompleteCatalog: true })).toEqual({
      text: "4 passende Showtipps",
      beforeCount: "",
      afterCount: "passende Showtipps",
      count: 4,
      ariaLabel: "Zu 4 passenden Showtipps springen",
    });
  });

  it("behält die hervorgehobene Eins und eine korrekte Einzahl", () => {
    const hint = getDiscoveryResultHint({ count: 1, hasNarrowingFilter: true, showCompleteCatalog: true });
    expect(hint.text).toBe("1 passender Showtipp");
    expect(hint.count).toBe(1);
    expect(hint.ariaLabel).toBe("Zum passenden Showtipp springen");
    expect(getDiscoveryResultHint({ count: 1, hasNarrowingFilter: false, showCompleteCatalog: false }).text).toBe("1 weitere Show");
  });

  it("verspricht auch bei null Ergebnissen keine vorhandenen Empfehlungen", () => {
    expect(getDiscoveryResultHint({ count: 0, hasNarrowingFilter: true, showCompleteCatalog: true }).text).toBe("0 passende Showtipps");
  });
});
