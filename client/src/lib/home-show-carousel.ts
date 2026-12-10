import { getFeaturedMusicals, type Musical } from "./data";

export const HOME_SHOW_SLIDE_DURATION_MS = 5_000;

/** Keep the editorial ordering, including when the managed catalogue is reordered. */
export function getHomeShowSlides(musicals: readonly Musical[]): Musical[] {
  return getFeaturedMusicals([...musicals]);
}

export function getHomeShowSlideIndex(index: number, count: number): number {
  return count > 0 ? ((index % count) + count) % count : 0;
}

/** Home-only selection: KDL uses the user's Rafiki gallery photo, detail data stays untouched. */
export function getHomeShowPhoto(musical: Musical): { src: string; alt: string } {
  const rafiki = musical.id === "koenig-der-loewen"
    ? musical.gallery?.find(photo => /rafiki/i.test(photo.alt))
    : undefined;
  return {
    src: rafiki?.url || musical.heroImage || musical.image,
    alt: rafiki?.alt || musical.heroImageAlt || musical.title,
  };
}

export interface HomeShowRotationState {
  count: number;
  paused: boolean;
  hovered: boolean;
  focused: boolean;
  hidden: boolean;
  offscreen: boolean;
  reducedMotion: boolean;
  imagePending: boolean;
}

export function canRotateHomeShows(state: HomeShowRotationState): boolean {
  return state.count > 1 && !state.paused && !state.hovered && !state.focused &&
    !state.hidden && !state.offscreen && !state.reducedMotion && !state.imagePending;
}

/** One cancellable dwell; the component schedules the next after the next image settles. */
export function scheduleHomeShowAdvance(
  advance: () => void,
  state: HomeShowRotationState,
): () => void {
  if (!canRotateHomeShows(state)) return () => {};
  const timer = setTimeout(advance, HOME_SHOW_SLIDE_DURATION_MS);
  return () => clearTimeout(timer);
}

/** Never substitute another show's image when a photo fails. */
export function getHomeShowFallbackImage(musical: Musical, failedSource: string): string | undefined {
  return failedSource !== musical.image && musical.image ? musical.image : undefined;
}

/** Same venue precedence as the detail header, without printing missing map entries. */
export function getHomeShowLocations(musical: Musical): string[] {
  const compactTour = musical.headerCities && musical.cities &&
    musical.headerCities.length < musical.cities.length;
  if (musical.id === "der-kleine-lord" && compactTour) {
    return [
      ...musical.headerCities!.map(city => musical.venuePerCity?.[city]
        ? `${city} (${musical.venuePerCity[city]})` : city),
      `und ${musical.cities!.length - musical.headerCities!.length} weitere Tourneestädte`,
    ];
  }
  if (musical.venuePerCity && musical.cities?.length) {
    return musical.cities.map(city => musical.venuePerCity?.[city]
      ? `${city} (${musical.venuePerCity[city]})` : city);
  }
  if (musical.city && musical.venue && (!musical.cities || musical.cities.length === 1)) {
    return [`${musical.city} (${musical.venue})`];
  }
  if (compactTour && musical.id !== "gloeckner-von-notre-dame") {
    return [
      ...musical.headerCities!,
      `und ${musical.cities!.length - musical.headerCities!.length} weitere Tourneestädte`,
    ];
  }
  return musical.cities?.length ? musical.cities : musical.city ? [musical.city] : [];
}
