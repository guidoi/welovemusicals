export function getScrollRestorationMode(pathname: string, hash: string): ScrollRestoration {
  return pathname === "/" && !hash ? "auto" : "manual";
}

export function didRouteChange(previousLocation: string | null, nextLocation: string): boolean {
  return previousLocation !== null && previousLocation !== nextLocation;
}

export function getScrollToTopOptions(): ScrollToOptions {
  // "auto" inherits CSS smooth scrolling and can animate against the first wheel gesture.
  return { top: 0, left: 0, behavior: "instant" };
}

export function resetScrollToTop(scrollTo: (options: ScrollToOptions) => void): void {
  scrollTo(getScrollToTopOptions());
}

export interface ScrollResetScheduler {
  requestFrame: (callback: () => void) => number;
  cancelFrame: (frameId: number) => void;
  setDelay: (callback: () => void, delay: number) => number;
  clearDelay: (timeoutId: number) => void;
}

export function scheduleScrollToTop(
  scrollTo: (options: ScrollToOptions) => void,
  scheduler: ScrollResetScheduler,
  interactionTarget: Pick<EventTarget, "addEventListener" | "removeEventListener"> | undefined =
    typeof window === "undefined" ? undefined : window,
): () => void {
  let cancelled = false;
  let frameId: number | undefined;
  let timeoutId: number | undefined;
  const interactionEvents = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

  const cancel = () => {
    if (cancelled) return;
    cancelled = true;
    if (frameId !== undefined) scheduler.cancelFrame(frameId);
    if (timeoutId !== undefined) scheduler.clearDelay(timeoutId);
    interactionEvents.forEach((event) => interactionTarget?.removeEventListener(event, cancel));
  };
  const reset = () => {
    if (!cancelled) resetScrollToTop(scrollTo);
  };

  // User input always wins over delayed frame/layout restoration; never prevent scrolling.
  interactionEvents.forEach((event) => interactionTarget?.addEventListener(event, cancel, { passive: true }));
  reset();
  frameId = scheduler.requestFrame(reset);
  timeoutId = scheduler.setDelay(() => {
    reset();
    cancel();
  }, 120);

  return cancel;
}
