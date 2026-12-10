interface ExperienceResultsScrollGeometry {
  /** Viewport fallback immediately before the grid, including an empty result. */
  anchorTop: number;
  scrollY: number;
  headerBottom: number;
  reducedMotion: boolean;
  /** The committed result grid; card entry transforms must not affect the target. */
  resultGrid?: HTMLElement | null;
  /** A mounted fixed filter bar, including its entry/exit animation. */
  stickyFilterBar?: HTMLElement | null;
}

/** Layout coordinates ignore Framer Motion's translateY and opacity. */
function getLayoutTop(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    const parent = current.offsetParent as HTMLElement | null;
    if (parent) top += parent.clientTop;
    current = parent;
  }
  return top;
}

function getFirstArtworkTop(grid: HTMLElement | null | undefined): number | undefined {
  if (!grid) return undefined;
  const card = Array.from(grid.children).find((child) => child.id.startsWith("musical-")) as HTMLElement | undefined;
  if (!card) return undefined;
  const artwork = card.querySelector<HTMLElement>('[data-testid="teaser-image"]') ?? card;
  // The grid itself is not animated. Its rect also keeps ancestor scroll/layout
  // changes, while the relative layout offset excludes the card's entry motion.
  return grid.getBoundingClientRect().top + getLayoutTop(artwork) - getLayoutTop(grid);
}

function getStickyFilterBottom(bar: HTMLElement | null | undefined): number {
  if (!bar) return 0;
  const style = window.getComputedStyle(bar);
  if (style.position !== "fixed" || style.display === "none" || style.visibility === "hidden") return 0;
  // A mounted opacity-zero bar may be entering. Reserve its final layout edge,
  // not only the temporarily translated edge during AnimatePresence entry/exit.
  return Math.max(bar.getBoundingClientRect().bottom, bar.offsetTop + bar.offsetHeight);
}

/** Enter at the first artwork below every currently mounted fixed obstruction. */
export function getExperienceResultsScrollOptions({
  anchorTop,
  scrollY,
  headerBottom,
  reducedMotion,
  resultGrid,
  stickyFilterBar,
}: ExperienceResultsScrollGeometry): ScrollToOptions {
  const artworkTop = getFirstArtworkTop(resultGrid) ?? anchorTop;
  const obstructionBottom = Math.max(0, headerBottom, getStickyFilterBottom(stickyFilterBar));
  return {
    top: Math.max(0, artworkTop + scrollY - obstructionBottom - 16),
    left: 0,
    behavior: reducedMotion ? "instant" : "smooth",
  };
}
