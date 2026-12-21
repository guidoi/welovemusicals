import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import HoverVideoPreview from "./HoverVideoPreview";
import { bindHoverPreviewEvents, canPlayHoverPreview, createHoverVideoController, getInstagramPreviewImage, getInstagramPreviewVideo } from "./hover-video-preview";
import { BURLESQUE_INSTAGRAM, DRACULA_CAST_INSTAGRAM, getMusicalInstagramPosts } from "@/lib/musical-instagram";

function fixture() {
  const flags = { fineHover: true, reducedMotion: false, saveData: false, hidden: false };
  const attributes = new Map<string, string>();
  const video = { muted: false, currentTime: 5, getAttribute: (key: string) => attributes.get(key) ?? null, setAttribute: vi.fn((key: string, value: string) => { attributes.set(key, value); }), play: vi.fn(() => Promise.resolve()), pause: vi.fn() };
  const onPlaying = vi.fn();
  const environment = { matchMedia: (query: string) => ({ matches: query.includes("reduced-motion") ? flags.reducedMotion : flags.fineHover }), hidden: () => flags.hidden, saveData: () => flags.saveData };
  const controller = createHoverVideoController(video, "https://safe.test/preview.mp4", environment, onPlaying);
  return { flags, video, onPlaying, environment, controller };
}

const settle = async () => { await Promise.resolve(); await Promise.resolve(); };

describe("native editorial hover preview", () => {
  it("renders the exact local poster but no video src, sources, iframe, or autoplay before interaction", () => {
    const html = renderToStaticMarkup(<HoverVideoPreview {...DRACULA_CAST_INSTAGRAM} />);
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('alt="' + DRACULA_CAST_INSTAGRAM.previewAlt + '"');
    expect(html).toContain('preload="none"');
    const video = html.match(/<video\b[^>]*>/)?.[0] ?? "";
    expect(video).toContain("muted");
    expect(video).toContain("playsInline");
    expect(video).not.toMatch(/\bsrc=|autoplay|controls/i);
    expect(html).not.toMatch(/<source|<iframe|<script|cdninstagram|scontent/i);
  });

  it("does not set src or request play on construction; first allowed hover/focus sets src and plays silently", async () => {
    const f = fixture();
    expect(f.video.setAttribute).not.toHaveBeenCalled();
    expect(f.video.play).not.toHaveBeenCalled();
    f.controller.start();
    await settle();
    expect(f.video.setAttribute).toHaveBeenCalledOnce();
    expect(f.video.muted).toBe(true);
    expect(f.video.play).toHaveBeenCalledOnce();
    expect(f.onPlaying).toHaveBeenLastCalledWith(true);
  });

  it("returns to the poster and rewinds on leave/blur/offscreen/tab hidden/modal/unmount stop", async () => {
    const f = fixture();
    f.controller.start(); await settle();
    f.controller.stop();
    expect(f.video.pause).toHaveBeenCalledOnce();
    expect(f.video.currentTime).toBe(0);
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    f.controller.start(); await settle();
    expect(f.video.setAttribute).toHaveBeenCalledOnce();
  });

  it.each(["reducedMotion", "saveData", "hidden", "touch"])("keeps the poster and makes no source request with %s", flag => {
    const f = fixture();
    if (flag === "touch") f.flags.fineHover = false;
    else f.flags[flag as "reducedMotion" | "saveData" | "hidden"] = true;
    expect(canPlayHoverPreview(f.environment)).toBe(false);
    f.controller.start();
    expect(f.video.play).not.toHaveBeenCalled();
    expect(f.video.setAttribute).not.toHaveBeenCalled();
  });

  it("silently restores the poster on rejected autoplay and never retries a broken preview", async () => {
    const f = fixture();
    f.video.play.mockRejectedValueOnce(new Error("NotAllowedError"));
    f.controller.start(); await settle();
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    f.controller.start();
    expect(f.video.play).toHaveBeenCalledOnce();
  });

  it("does not reveal a stale play promise after stop", async () => {
    const f = fixture();
    let finish!: () => void;
    f.video.play.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
    f.controller.start(); f.controller.stop(); finish(); await settle();
    expect(f.onPlaying).not.toHaveBeenCalledWith(true);
  });

  it("fails closed after a media error", () => {
    const f = fixture(); f.controller.fail(); f.controller.start();
    expect(f.video.play).not.toHaveBeenCalled();
    expect(f.video.setAttribute).not.toHaveBeenCalled();
  });

  it("binds pointer enter/leave, keyboard focus/blur, click, hidden tab, preferences and cleanup", async () => {
    const f = fixture();
    const target = new EventTarget();
    const video = new EventTarget();
    const doc = new EventTarget();
    const preference = new EventTarget();
    let enabled = true;
    let keyboard = true;
    const cleanup = bindHoverPreviewEvents({ target, video, documentTarget: doc, preferences: [preference], controller: f.controller, canStart: () => enabled, focusIsVisible: () => keyboard, hidden: () => f.flags.hidden });
    const enter = (pointerType: string) => target.dispatchEvent(Object.assign(new Event("pointerenter"), { pointerType }));
    enter("touch");
    expect(f.video.setAttribute).not.toHaveBeenCalled();
    keyboard = false; target.dispatchEvent(new Event("focusin"));
    expect(f.video.play).not.toHaveBeenCalled();
    enter("mouse"); await settle();
    expect(f.onPlaying).toHaveBeenLastCalledWith(true);
    target.dispatchEvent(new Event("pointerleave"));
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    keyboard = true; target.dispatchEvent(new Event("focusin")); await settle();
    expect(f.onPlaying).toHaveBeenLastCalledWith(true);
    target.dispatchEvent(new Event("focusout"));
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    enter("mouse"); await settle(); target.dispatchEvent(new Event("click"));
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    enter("mouse"); await settle(); f.flags.hidden = true; doc.dispatchEvent(new Event("visibilitychange"));
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    f.flags.hidden = false; enter("mouse"); await settle(); preference.dispatchEvent(new Event("change"));
    expect(f.onPlaying).toHaveBeenLastCalledWith(false);
    enabled = false; const count = f.video.play.mock.calls.length; enter("mouse");
    expect(f.video.play).toHaveBeenCalledTimes(count);
    enabled = true; video.dispatchEvent(new Event("error")); enter("mouse");
    expect(f.video.play).toHaveBeenCalledTimes(count);
    cleanup(); enter("mouse");
    expect(f.video.play).toHaveBeenCalledTimes(count);
  });

  it("uses verified exact reels with matching own CDN poster and preview, not an invented feed", () => {
    expect(DRACULA_CAST_INSTAGRAM.url).toBe("https://www.instagram.com/reel/DhN9zThBxl6/");
    expect(BURLESQUE_INSTAGRAM.url).toBe("https://www.instagram.com/reel/Dgu3OxZxm0u/");
    for (const post of [DRACULA_CAST_INSTAGRAM, BURLESQUE_INSTAGRAM]) {
      expect(getInstagramPreviewImage(post.previewImage)).toBe(post.previewImage);
      expect(getInstagramPreviewVideo(post.previewVideo)).toBe(post.previewVideo);
      expect(post.previewVideo).toMatch(/\.mp4$/);
    }
    expect(getMusicalInstagramPosts("burlesque")).toEqual([BURLESQUE_INSTAGRAM]);
    expect(getMusicalInstagramPosts("unknown")).toEqual([]);
  });

  it.each(["https://www.instagram.com/poster.webp", "https://scontent-lhr11-1.cdninstagram.com/reel.mp4", "https://files.manuscdn.com.evil.test/a.webp", "//files.manuscdn.com/a.webp", "javascript:alert(1)", "/images/../x.webp"])("rejects unapproved media %s", value => {
    expect(getInstagramPreviewImage(value)).toBeNull();
    expect(getInstagramPreviewVideo(value)).toBeNull();
  });
});
