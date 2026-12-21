import { getInstagramPreviewImage as getLocalInstagramPreviewImage } from "@/lib/instagram";

// Only editorial copies on this site's image paths or the explicitly approved
// storage CDN may load. Never accept Instagram/Meta or arbitrary remote URLs.
export function getInstagramPreviewImage(value?: string): string | null {
  return getLocalInstagramPreviewImage(value) ?? getEditorialCdnAsset(value, "image");
}

export function getInstagramPreviewVideo(value?: string): string | null {
  return getEditorialCdnAsset(value, "video");
}

function getEditorialCdnAsset(value: string | undefined, kind: "image" | "video"): string | null {
  if (!value || /[\s\\\u0000-\u001f\u007f]/.test(value)) return null;
  // Scope to this project's verified permanent editorial copies, not the entire CDN.
  const ownCdnPrefix = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
        !value.startsWith(ownCdnPrefix) || /%|(?:^|\/)\.{1,2}(?:\/|$)/.test(value)) return null;
    const extension = kind === "video" ? /\.mp4$/i : /\.(?:webp|avif|jpe?g|png)$/i;
    return extension.test(url.pathname) ? value : null;
  } catch {
    return null;
  }
}

export interface PreviewEnvironment {
  matchMedia: (query: string) => { matches: boolean };
  hidden: () => boolean;
  saveData: () => boolean;
}

export function canPlayHoverPreview(environment: PreviewEnvironment): boolean {
  return !environment.hidden() && !environment.saveData() &&
    environment.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !environment.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface PreviewVideo {
  muted: boolean;
  currentTime: number;
  getAttribute: (name: string) => string | null;
  setAttribute: (name: string, value: string) => void;
  play: () => Promise<void>;
  pause: () => void;
}

/** No src assignment (and therefore no video request) until an allowed interaction. */
export function createHoverVideoController(
  video: PreviewVideo,
  source: string,
  environment: PreviewEnvironment,
  onPlaying: (playing: boolean) => void,
) {
  let revision = 0;
  let failed = false;
  const stop = () => {
    revision += 1;
    video.pause();
    try { video.currentTime = 0; } catch { /* Not loaded yet. */ }
    onPlaying(false);
  };
  const fail = () => { failed = true; stop(); };
  const start = () => {
    if (failed || !canPlayHoverPreview(environment)) return;
    const attempt = ++revision;
    video.muted = true;
    if (video.getAttribute("src") !== source) video.setAttribute("src", source);
    try {
      Promise.resolve(video.play()).then(() => {
        if (revision === attempt && canPlayHoverPreview(environment)) onPlaying(true);
        else if (revision === attempt) stop();
      }).catch(() => { if (revision === attempt) fail(); });
    } catch { fail(); }
  };
  return { start, stop, fail };
}

/** Browser event wiring kept independent of React so behavior is regression-tested. */
export function bindHoverPreviewEvents({ target, video, documentTarget, preferences, controller, canStart, focusIsVisible, hidden }: {
  target: EventTarget;
  video: EventTarget;
  documentTarget: EventTarget;
  preferences: EventTarget[];
  controller: ReturnType<typeof createHoverVideoController>;
  canStart: () => boolean;
  focusIsVisible: () => boolean;
  hidden: () => boolean;
}) {
  const start = () => { if (canStart()) controller.start(); };
  const pointerEnter = (event: Event) => { if ((event as PointerEvent).pointerType !== "touch") start(); };
  const focus = () => { if (focusIsVisible()) start(); };
  const visibility = () => { if (hidden()) controller.stop(); };
  target.addEventListener("pointerenter", pointerEnter);
  target.addEventListener("pointerleave", controller.stop);
  target.addEventListener("focusin", focus);
  target.addEventListener("focusout", controller.stop);
  target.addEventListener("click", controller.stop, true);
  video.addEventListener("error", controller.fail);
  documentTarget.addEventListener("visibilitychange", visibility);
  preferences.forEach(preference => preference.addEventListener("change", controller.stop));
  return () => {
    controller.stop();
    target.removeEventListener("pointerenter", pointerEnter);
    target.removeEventListener("pointerleave", controller.stop);
    target.removeEventListener("focusin", focus);
    target.removeEventListener("focusout", controller.stop);
    target.removeEventListener("click", controller.stop, true);
    video.removeEventListener("error", controller.fail);
    documentTarget.removeEventListener("visibilitychange", visibility);
    preferences.forEach(preference => preference.removeEventListener("change", controller.stop));
  };
}
