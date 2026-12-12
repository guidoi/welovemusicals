import type { Musical } from "./data";
import { getCityCardProgram, type CityCardPerformance } from "./city-card-program";

type CityProgramMusical = Pick<Musical, "title" | "tourDates" | "seasonAnnouncements">;
export interface CityProgramOverviewEntry extends CityCardPerformance {
  title: string;
}

/** A separate overview is useful only for multiple runs at multiple local venues. */
export function getCityProgramOverview(
  cityName: string,
  musicals: CityProgramMusical[],
  today = new Date().toISOString().slice(0, 10),
): CityProgramOverviewEntry[] {
  const program = musicals
    .flatMap((musical) => getCityCardProgram(musical, cityName, today)
      .map((entry) => ({ ...entry, title: musical.title })))
    .sort((first, second) => first.startDate.localeCompare(second.startDate));
  const venues = new Set(program
    .map((entry) => entry.venue.trim().toLocaleLowerCase("de-DE"))
    .filter(Boolean));
  if (program.length <= 1 || venues.size <= 1) return [];
  return program.slice(0, 6);
}
