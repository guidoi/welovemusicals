import { describe, expect, it, vi } from "vitest";
import {
  didRouteChange,
  getScrollRestorationMode,
  getScrollToTopOptions,
  resetScrollToTop,
  scheduleScrollToTop,
} from "./route-scroll";

describe("route scroll helpers", () => {
  it.each([
    ["/", "", "auto"],
    ["/", "#more-musicals", "manual"],
    ["/", "#", "manual"],
    ["/musical/der-kleine-lord", "", "manual"],
    ["/musical/der-kleine-lord", "#tickets", "manual"],
    ["/stadt/graz", "", "manual"],
    ["/stadt/hamburg", "#musicals", "manual"],
  ] as const)("wählt für %s%s den Wiederherstellungsmodus %s", (pathname, hash, mode) => {
    expect(getScrollRestorationMode(pathname, hash)).toBe(mode);
  });

  it.each(["/?category=shows", "/?city=hamburg&view=list"])(
    "belässt die Home-Wiederherstellung mit Query %s beim Browser",
    (value) => {
      const url = new URL(value, "https://welovemusicals.com");
      expect(getScrollRestorationMode(url.pathname, url.hash)).toBe("auto");
    },
  );

  it("scrollt nicht beim ersten Render, aber bei jedem echten internen Routenwechsel", () => {
    expect(didRouteChange(null, "/")).toBe(false);
    expect(didRouteChange(null, "/musical/der-kleine-lord")).toBe(false);
    expect(didRouteChange(null, "/stadt/graz")).toBe(false);
    expect(didRouteChange("/", "/stadt/graz")).toBe(true);
    expect(didRouteChange("/stadt/graz", "/")).toBe(true);
    expect(didRouteChange("/stadt/graz", "/stadt/graz")).toBe(false);
  });

  it("liefert eine unmittelbare, positionsneutrale Scrollkorrektur zum Seitenanfang", () => {
    expect(getScrollToTopOptions()).toEqual({ top: 0, left: 0, behavior: "instant" });
  });

  it("setzt den Scrollstand synchron zurück, bevor eine Städtekarte die Route wechselt", () => {
    const scrollTo = (options: ScrollToOptions) => calls.push(options);
    const calls: ScrollToOptions[] = [];

    resetScrollToTop(scrollTo);

    expect(calls).toEqual([{ top: 0, left: 0, behavior: "instant" }]);
  });

  it("sichert den Stadtseiten-Start zusätzlich nach Frame und Layoutverzögerung ab", () => {
    const calls: ScrollToOptions[] = [];
    let frameCallback: (() => void) | undefined;
    let delayCallback: (() => void) | undefined;
    const cancelled: number[] = [];
    const cleared: number[] = [];
    const cleanup = scheduleScrollToTop(
      (options) => calls.push(options),
      {
        requestFrame: (callback) => {
          frameCallback = callback;
          return 7;
        },
        cancelFrame: (id) => cancelled.push(id),
        setDelay: (callback, delay) => {
          expect(delay).toBe(120);
          delayCallback = callback;
          return 11;
        },
        clearDelay: (id) => cleared.push(id),
      },
    );

    frameCallback?.();
    delayCallback?.();
    cleanup();

    expect(calls).toEqual([
      { top: 0, left: 0, behavior: "instant" },
      { top: 0, left: 0, behavior: "instant" },
      { top: 0, left: 0, behavior: "instant" },
    ]);
    expect(cancelled).toEqual([7]);
    expect(cleared).toEqual([11]);
  });
});

function createInteractiveReset(target = new EventTarget()) {
  const calls: ScrollToOptions[] = [];
  let frameCallback: (() => void) | undefined;
  let delayCallback: (() => void) | undefined;
  const cancelFrame = vi.fn();
  const clearDelay = vi.fn();
  const addListener = vi.spyOn(target, "addEventListener");
  const removeListener = vi.spyOn(target, "removeEventListener");
  const cleanup = scheduleScrollToTop(
    (options) => calls.push(options),
    {
      requestFrame: (callback) => { frameCallback = callback; return 7; },
      cancelFrame,
      setDelay: (callback, delay) => { expect(delay).toBe(120); delayCallback = callback; return 11; },
      clearDelay,
    },
    target,
  );
  return { target, calls, cancelFrame, clearDelay, addListener, removeListener, cleanup,
    frame: () => frameCallback?.(), delay: () => delayCallback?.() };
}

describe("User input wins over route restoration", () => {
  it.each(["wheel", "touchstart", "pointerdown", "keydown"])("respects %s before the next frame without preventing the native action", (type) => {
    const reset = createInteractiveReset();
    const event = new Event(type, { cancelable: true });
    reset.target.dispatchEvent(event);
    reset.frame();
    reset.delay();
    reset.cleanup();
    expect(event.defaultPrevented).toBe(false);
    expect(reset.calls).toEqual([{ top: 0, left: 0, behavior: "instant" }]);
    expect(reset.cancelFrame).toHaveBeenCalledTimes(1);
    expect(reset.cancelFrame).toHaveBeenCalledWith(7);
    expect(reset.clearDelay).toHaveBeenCalledTimes(1);
    expect(reset.clearDelay).toHaveBeenCalledWith(11);
    expect(reset.removeListener).toHaveBeenCalledTimes(4);
    reset.addListener.mock.calls.forEach(([, , options]) => expect(options).toEqual({ passive: true }));
  });

  it("never resets an already started wheel movement at the delayed layout correction", () => {
    const reset = createInteractiveReset();
    reset.frame();
    reset.target.dispatchEvent(new Event("wheel"));
    reset.delay();
    expect(reset.calls).toHaveLength(2);
    reset.cleanup();
  });

  it("keeps all three immediate corrections when the user has not interacted and then releases listeners", () => {
    const reset = createInteractiveReset();
    reset.frame();
    reset.delay();
    expect(reset.calls).toHaveLength(3);
    expect(reset.removeListener).toHaveBeenCalledTimes(4);
    reset.target.dispatchEvent(new Event("wheel"));
    reset.cleanup();
    expect(reset.cancelFrame).toHaveBeenCalledTimes(1);
    expect(reset.clearDelay).toHaveBeenCalledTimes(1);
  });

  it("prevents already queued callbacks after unmount and makes cleanup idempotent", () => {
    const reset = createInteractiveReset();
    reset.cleanup();
    reset.cleanup();
    reset.frame();
    reset.delay();
    expect(reset.calls).toHaveLength(1);
    expect(reset.cancelFrame).toHaveBeenCalledTimes(1);
    expect(reset.clearDelay).toHaveBeenCalledTimes(1);
    expect(reset.removeListener).toHaveBeenCalledTimes(4);
  });

  it("uses the browser window for existing callers without changing their integration", () => {
    const target = new EventTarget();
    vi.stubGlobal("window", target);
    const calls: ScrollToOptions[] = [];
    let delayed: (() => void) | undefined;
    try {
      const cleanup = scheduleScrollToTop((options) => calls.push(options), {
        requestFrame: () => 7, cancelFrame: vi.fn(),
        setDelay: (callback) => { delayed = callback; return 11; }, clearDelay: vi.fn(),
      });
      target.dispatchEvent(new Event("wheel"));
      delayed?.();
      cleanup();
      expect(calls).toEqual([{ top: 0, left: 0, behavior: "instant" }]);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
