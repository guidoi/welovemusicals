import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play, Tag } from "lucide-react";
import { Link } from "wouter";
import type { Musical } from "@/lib/data";
import {
  getExperienceCategory,
  getMusicalExperienceCategories,
  type ExperienceCategoryId,
} from "@/lib/experience-categories";
import { getMusicalVisualThemeStyle } from "@/lib/musical-visual-theme";
import {
  canRotateHomeShows,
  getHomeShowFallbackImage,
  getHomeShowLocations,
  getHomeShowSlideIndex,
  getHomeShowSlides,
  scheduleHomeShowAdvance,
} from "@/lib/home-show-carousel";

export interface HomeShowCarouselProps {
  musicals: readonly Musical[];
  onExperienceNavigate?: (categoryId: ExperienceCategoryId) => void;
}

type LoadedPhoto = Pick<Musical, "heroImageFit"> & { key: string; src: string };

const controlClasses = "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/60 bg-black/70 px-3 text-sm font-medium text-white backdrop-blur-sm hover:bg-black/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40";
const categoryClasses = "inline-flex items-center gap-2 rounded-full border border-gold bg-transparent px-3 py-1.5 text-sm font-medium text-gold";

/** Only the active show is mounted; all navigation stays on the internal show route. */
export default function HomeShowCarousel({ musicals, onExperienceNavigate }: HomeShowCarouselProps) {
  const slides = getHomeShowSlides(musicals);
  const [index, setIndex] = useState(0);
  const activeIndex = getHomeShowSlideIndex(index, slides.length);
  const musical = slides[activeIndex];
  const [hasAdvanced, setHasAdvanced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Autoplay is opt-in to the actual client environment, never an SSR assumption.
  const [hidden, setHidden] = useState(true);
  const [offscreen, setOffscreen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [settledImageKey, setSettledImageKey] = useState<string | null>(null);
  const [failedImageKey, setFailedImageKey] = useState<string | null>(null);
  const [fallback, setFallback] = useState<{ originalKey: string; src: string } | null>(null);
  const [loadedPhoto, setLoadedPhoto] = useState<LoadedPhoto | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const headingId = useId();
  const slideId = useId();
  const originalSource = musical ? musical.heroImage || musical.image : "";
  const originalKey = `${musical?.id}:${originalSource}`;
  const imageSource = fallback?.originalKey === originalKey ? fallback.src : originalSource;
  const imageKey = `${musical?.id}:${imageSource}`;
  const currentImageKey = useRef(imageKey);
  currentImageKey.current = imageKey;
  const imagePending = settledImageKey !== imageKey;
  const rotationState = {
    count: slides.length, paused, hovered, focused, hidden, offscreen, reducedMotion, imagePending,
  };
  const rotating = canRotateHomeShows(rotationState);

  useEffect(() => {
    const updateVisibility = () => setHidden(document.visibilityState === "hidden");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(query?.matches ?? false);
    updateMotion();
    query?.addEventListener?.("change", updateMotion);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      query?.removeEventListener?.("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setOffscreen(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setOffscreen(!entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [slides.length > 0]);

  useEffect(() => {
    // Normalize when managed data changes, and restart a full dwell after manual navigation.
    setIndex(activeIndex);
  }, [activeIndex]);

  useEffect(() => scheduleHomeShowAdvance(() => {
    setHasAdvanced(true);
    setIndex(previous => getHomeShowSlideIndex(previous + 1, slides.length));
  }, {
    count: slides.length, paused, hovered, focused, hidden, offscreen, reducedMotion, imagePending,
  }), [activeIndex, imageKey, slides.length, paused, hovered, focused, hidden, offscreen, reducedMotion, imagePending]);

  useEffect(() => {
    // Cached images can already have completed before React attaches onLoad.
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0 && musical) {
      setSettledImageKey(imageKey);
      setLoadedPhoto({ key: imageKey, src: imageSource, heroImageFit: musical.heroImageFit });
    }
  }, [imageKey, imageSource, musical?.heroImageFit]);

  useEffect(() => {
    if (hidden || offscreen || slides.length < 2 || typeof Image === "undefined") return;
    const next = slides[getHomeShowSlideIndex(activeIndex + 1, slides.length)];
    const preload = new Image();
    preload.decoding = "async";
    preload.src = next.heroImage || next.image;
    // No extra slide or heading is mounted for preloading.
  }, [activeIndex, hidden, offscreen, slides.length, slides[getHomeShowSlideIndex(activeIndex + 1, slides.length)]?.heroImage, slides[getHomeShowSlideIndex(activeIndex + 1, slides.length)]?.image]);

  if (!musical) return null;

  const categories = getMusicalExperienceCategories(musical)
    .map(getExperienceCategory)
    .filter(category => category !== undefined);
  const locations = getHomeShowLocations(musical);
  const retainPreviousPhoto = imagePending && loadedPhoto && loadedPhoto.key !== imageKey;
  const move = (direction: number) => {
    setHasAdvanced(true);
    setIndex(getHomeShowSlideIndex(activeIndex + direction, slides.length));
  };

  return (
    <div
      ref={rootRef}
      data-testid="home-show-carousel"
      data-musical-id={musical.id}
      data-autoplay={rotating ? "running" : "paused"}
      className="musical-detail-page"
      style={getMusicalVisualThemeStyle(musical.id)}
      role="region"
      aria-roledescription="Karussell"
      aria-label="Top-Empfehlungen"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <section
        data-visual-surface="hero"
        className="musical-detail-hero relative mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)] h-[60vh] md:h-[70vh] min-h-[26rem] md:min-h-[32rem] flex items-end overflow-hidden"
        onTouchStart={event => {
          suppressClick.current = false;
          const target = event.target as HTMLElement;
          if (target.closest("button")) return;
          const touch = event.touches[0];
          if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          const touch = event.changedTouches[0];
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && slides.length > 1) {
            suppressClick.current = true;
            move(dx < 0 ? 1 : -1);
          }
        }}
        onClickCapture={event => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {/* The photo link covers the entire hero. Overlay text lets pointer events pass
            through; category buttons and rotation controls are separate siblings. */}
        <Link
          href={`/musical/${musical.slug}`}
          aria-labelledby={headingId}
          className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          data-testid="home-show-link"
        >
          {retainPreviousPhoto && (
            <img
              src={loadedPhoto.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={loadedPhoto.heroImageFit ? { objectFit: loadedPhoto.heroImageFit } : undefined}
              decoding="async"
            />
          )}
          <img
            key={imageKey}
            ref={imageRef}
            data-testid="home-show-image"
            src={imageSource}
            alt={musical.heroImageAlt || musical.title}
            className="absolute inset-0 w-full h-full object-cover object-top"
            style={{
              ...(musical.heroImageFit ? { objectFit: musical.heroImageFit } : {}),
              opacity: retainPreviousPhoto || failedImageKey === imageKey ? 0 : 1,
            }}
            loading={hasAdvanced ? "lazy" : "eager"}
            fetchPriority={hasAdvanced ? "auto" : "high"}
            decoding="async"
            sizes="100vw"
            onLoad={() => {
              if (currentImageKey.current !== imageKey) return;
              setSettledImageKey(imageKey);
              setLoadedPhoto({ key: imageKey, src: imageSource, heroImageFit: musical.heroImageFit });
            }}
            onError={() => {
              if (currentImageKey.current !== imageKey) return;
              const source = getHomeShowFallbackImage(musical, imageSource);
              if (source) {
                setFallback({ originalKey, src: source });
              } else {
                setFailedImageKey(imageKey);
                setSettledImageKey(imageKey);
                setLoadedPhoto(null);
              }
            }}
          />
          <div data-testid="musical-hero-overlay" className="absolute inset-0 musical-hero-overlay" />
        </Link>

        <div
          id={slideId}
          role="group"
          aria-roledescription="Folie"
          aria-label={`${activeIndex + 1} von ${slides.length}`}
          className="relative z-10 container pointer-events-none pb-6 md:pb-10 pt-20 md:pt-40"
        >
          {categories.length > 0 && (
            <div data-testid="home-show-experience-categories" className="mb-4 flex flex-wrap gap-2">
              {categories.map(category => onExperienceNavigate ? (
                <button
                  type="button"
                  key={category.id}
                  data-testid="detail-experience-category"
                  data-experience-category={category.id}
                  className={`${categoryClasses} pointer-events-auto min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current`}
                  onClick={() => onExperienceNavigate(category.id)}
                  aria-label={`Erlebniswelt ${category.label} entdecken`}
                >
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  {category.shortLabel}
                </button>
              ) : (
                <span
                  key={category.id}
                  data-testid="detail-experience-category"
                  data-experience-category={category.id}
                  className={categoryClasses}
                >
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  {category.shortLabel}
                </span>
              ))}
            </div>
          )}
          <h1 id={headingId} className="font-display text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
            {musical.title}
          </h1>
          {locations.length > 0 && (
            <div data-testid="home-show-locations" className="flex items-center gap-2 text-cream/70">
              <MapPin className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{locations.map((location, locationIndex) => (
                <React.Fragment key={location}>
                  {locationIndex > 0 && <span className="text-gold"> &amp; </span>}
                  {location}
                </React.Fragment>
              ))}</span>
            </div>
          )}
        </div>

        <div className="absolute right-4 top-4 z-20 flex flex-wrap items-center justify-end gap-2" role="group" aria-label="Karussell-Steuerung">
          <button type="button" className={controlClasses} onClick={() => move(-1)} disabled={slides.length < 2} aria-label="Vorherige Empfehlung" aria-controls={slideId}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={controlClasses}
            onClick={() => setPaused(previous => !previous)}
            disabled={reducedMotion || slides.length < 2}
            aria-label={paused || reducedMotion ? "Automatischen Wechsel fortsetzen" : "Automatischen Wechsel pausieren"}
            aria-describedby={reducedMotion ? `${slideId}-motion` : undefined}
          >
            {paused || reducedMotion ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            <span>{reducedMotion ? "Auto aus" : paused ? "Fortsetzen" : "Pause"}</span>
          </button>
          <span className="rounded-full bg-black/70 px-3 py-2 text-xs tabular-nums text-white" aria-label={`Empfehlung ${activeIndex + 1} von ${slides.length}`}>
            {activeIndex + 1} / {slides.length}
          </span>
          <button type="button" className={controlClasses} onClick={() => move(1)} disabled={slides.length < 2} aria-label="Nächste Empfehlung" aria-controls={slideId}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {reducedMotion && <span id={`${slideId}-motion`} className="sr-only">Automatischer Wechsel ist bei reduzierter Bewegung ausgeschaltet.</span>}
        <span className="sr-only" aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          {musical.title}, Empfehlung {activeIndex + 1} von {slides.length}
        </span>
      </section>
    </div>
  );
}
