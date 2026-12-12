import type { Musical } from "./data";

type CityCardMusical = Pick<Musical, "tourDates" | "seasonAnnouncements">;

export interface CityCardPerformance {
  venue: string;
  startDate: string;
  endDate?: string;
  label: string;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

function formatRun(startDate: string, endDate: string | undefined, today: string): string {
  if (startDate === endDate) return formatDate(startDate);
  if (!endDate) return `Ab ${formatDate(startDate)}`;
  if (startDate < today) return `Bis ${formatDate(endDate)}`;
  return `${formatDate(startDate)} – ${formatDate(endDate)}`;
}

/** Only the selected city's current/future runs; never merge separate guest performances. */
export function getCityCardProgram(
  musical: CityCardMusical,
  cityName: string,
  today = new Date().toISOString().slice(0, 10),
): CityCardPerformance[] {
  const runs: CityCardPerformance[] = (musical.tourDates ?? [])
    .filter((date) => date.city === cityName && (!date.endDate || date.endDate >= today))
    .map((date) => ({
      venue: date.venue,
      startDate: date.startDate,
      endDate: date.endDate,
      label: date.displayLabel || formatRun(date.startDate, date.endDate, today),
    }));
  const announcements: CityCardPerformance[] = (musical.seasonAnnouncements ?? [])
    .filter((season) => season.city === cityName)
    .map((season) => ({
      venue: season.venue,
      startDate: season.startDate,
      label: season.displayLabel,
    }));
  const seen = new Set<string>();
  return [...runs, ...announcements]
    .sort((first, second) => first.startDate.localeCompare(second.startDate))
    .filter((entry) => {
      const key = JSON.stringify([entry.venue, entry.startDate, entry.endDate, entry.label]);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}
