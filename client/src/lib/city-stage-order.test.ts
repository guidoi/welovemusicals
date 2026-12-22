import { describe, expect, it } from "vitest";
import {
  cities,
  getActiveMusicalsByCity,
  getAdditionalMusicals,
  getFeaturedMusicals,
  isStageEntertainmentMusical,
} from "./data";

// Nutzerwunsch 29.11.2026: Auf Städteseiten IMMER zuerst Stage-Shows in Startseitenreihenfolge.
const homeOrder = [...getFeaturedMusicals(), ...getAdditionalMusicals()].map((m) => m.id);

describe("Städteseiten: Stage Entertainment zuerst in Startseitenreihenfolge", () => {
  it.each(cities.map((city) => [city.name]))("%s", (cityName) => {
    const list = getActiveMusicalsByCity(cityName);
    const stageFlags = list.map((m) => isStageEntertainmentMusical(m));
    const firstNonStage = stageFlags.indexOf(false);
    if (firstNonStage >= 0) expect(stageFlags.slice(firstNonStage)).not.toContain(true);
    const stage = list.filter(isStageEntertainmentMusical).map((m) => homeOrder.indexOf(m.id));
    const rest = list.filter((m) => !isStageEntertainmentMusical(m)).map((m) => homeOrder.indexOf(m.id));
    expect(stage).toEqual([...stage].sort((a, b) => a - b));
    expect(rest).toEqual([...rest].sort((a, b) => a - b));
  });
  it("Hamburg und Stuttgart konkret", () => {
    expect(getActiveMusicalsByCity("Hamburg").map((m) => m.id)).toEqual([
      "koenig-der-loewen", "mj-musical", "teufel-traegt-prada", "ziz", "weihnachten-mit-bibi-tina", "tina-das-musical",
      "dreihaselnuesse", "moulinrouge", "dracula", "titanic",
    ]);
    expect(getActiveMusicalsByCity("Stuttgart").slice(0, 3).map((m) => m.id)).toEqual(["eiskoenigin", "tanz-der-vampire", "und-julia"]);
  });
});
