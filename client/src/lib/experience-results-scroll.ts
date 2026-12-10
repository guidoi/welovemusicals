interface ExperienceResultsScrollGeometry {
  /** Viewport position of the unanimated anchor immediately before the cards. */
  anchorTop: number;
  scrollY: number;
  headerBottom: number;
  reducedMotion: boolean;
}

/** Enter at the first artwork, not at the filter panel or its sticky-bar reserve. */
export function getExperienceResultsScrollOptions({
  anchorTop,
  scrollY,
  headerBottom,
  reducedMotion,
}: ExperienceResultsScrollGeometry): ScrollToOptions {
  return {
    top: Math.max(0, anchorTop + scrollY - headerBottom - 16),
    left: 0,
    behavior: reducedMotion ? "instant" : "smooth",
  };
}
