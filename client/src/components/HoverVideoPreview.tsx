import React, { useEffect, useRef, useState } from "react";
import { bindHoverPreviewEvents, createHoverVideoController, getInstagramPreviewImage, getInstagramPreviewVideo } from "./hover-video-preview";
import "./HoverVideoPreview.css";

export interface HoverVideoPreviewProps {
  previewImage?: string;
  previewAlt?: string;
  previewVideo?: string;
  disabled?: boolean;
}

/** Own editorial CDN copy, not an Instagram embed. Parent owns its click action. */
export default function HoverVideoPreview({ previewImage, previewAlt = "", previewVideo, disabled = false }: HoverVideoPreviewProps) {
  const image = getInstagramPreviewImage(previewImage);
  const source = image ? getInstagramPreviewVideo(previewVideo) : null;
  return image ? <PreviewMedia key={`${image}-${source}`} image={image} alt={previewAlt} source={source} disabled={disabled} /> : null;
}

function PreviewMedia({ image, alt, source, disabled }: { image: string; alt: string; source: string | null; disabled: boolean }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const target = root?.parentElement;
    const video = videoRef.current;
    if (!root || !target || !video || !source) return;
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const environment = {
      matchMedia: (query: string) => window.matchMedia(query),
      hidden: () => document.hidden,
      saveData: () => connection?.saveData === true,
    };
    const controller = createHoverVideoController(video, source, environment, setPlaying);
    let visible = true;
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0);
      if (!visible) controller.stop();
    });
    observer?.observe(target);
    const unbind = bindHoverPreviewEvents({
      target,
      video,
      documentTarget: document,
      preferences: connection ? [hover, reducedMotion, connection] : [hover, reducedMotion],
      controller,
      canStart: () => !disabled && visible,
      // Touch/click focus is not keyboard focus, even on hybrid fine-pointer devices.
      focusIsVisible: () => document.activeElement?.matches(":focus-visible") === true,
      hidden: () => document.hidden,
    });
    if (disabled) controller.stop();
    return () => { unbind(); observer?.disconnect(); };
  }, [source, disabled]);

  return (
    <span ref={rootRef} className="hover-video-preview" data-playing={playing ? "true" : "false"}>
      <img className="hover-video-preview__poster" src={image} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
      {source && <video ref={videoRef} className="hover-video-preview__video" muted playsInline loop preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture disableRemotePlayback />}
    </span>
  );
}
