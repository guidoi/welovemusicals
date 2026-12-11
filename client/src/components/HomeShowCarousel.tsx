import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Link } from "wouter";
import AschenbroedelHeroCities from "@/components/AschenbroedelHeroCities";
import type { Musical } from "@/lib/data";
import type { ExperienceCategoryId } from "@/lib/experience-categories";
import { getMusicalVisualThemeStyle } from "@/lib/musical-visual-theme";
import {
  canRotateHomeShows,
  getHomeShowFallbackImage,
  getHomeShowLocations,
  getHomeShowPhoto,
  getHomeShowSlideIndex,
  getHomeShowSlides,
  scheduleHomeShowAdvance,
} from "@/lib/home-show-carousel";

export interface HomeShowCarouselProps {
  musicals: readonly Musical[];
  onExperienceNavigate?: (categoryId: ExperienceCategoryId) => void;
}

type LoadedPhoto = Pick<Musical, "heroImageFit"> & { key: string; src: string; objectPosition?: string };

const controlClasses = "absolute top-1/2 z-20 inline-flex min-h-11 min-w-11 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-transparent transition-colors duration-150 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:opacity-40 md:h-14 md:w-14";

/** Only the active show is mounted; all navigation stays on the internal show route. */
export default function HomeShowCarousel({ musicals }: HomeShowCarouselProps) {
  const slides = getHomeShowSlides(musicals);
  const [index, setIndex] = useState(0);
  const activeIndex = getHomeShowSlideIndex(index, slides.length);
  const musical = slides[activeIndex];
  const [hasAdvanced, setHasAdvanced] = useState(false);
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
  const photo = musical ? getHomeShowPhoto(musical) : undefined;
  const originalSource = photo?.src || "";
  const objectPosition = musical?.id === "koenig-der-loewen" ? "100% top" : undefined;
  const next = slides[getHomeShowSlideIndex(activeIndex + 1, slides.length)];
  const nextPhotoSource = next ? getHomeShowPhoto(next).src : "";
  const originalKey = `${musical?.id}:${originalSource}`;
  const imageSource = fallback?.originalKey === originalKey ? fallback.src : originalSource;
  const imageKey = `${musical?.id}:${imageSource}`;
  const currentImageKey = useRef(imageKey);
  currentImageKey.current = imageKey;
  const imagePending = settledImageKey !== imageKey;
  const rotationState = {
    count: slides.length, paused: false, hovered, focused, hidden, offscreen, reducedMotion, imagePending,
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
    count: slides.length, paused: false, hovered, focused, hidden, offscreen, reducedMotion, imagePending,
  }), [activeIndex, imageKey, slides.length, hovered, focused, hidden, offscreen, reducedMotion, imagePending]);

  useEffect(() => {
    // Cached images can already have completed before React attaches onLoad.
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0 && musical) {
      setSettledImageKey(imageKey);
      setLoadedPhoto({ key: imageKey, src: imageSource, heroImageFit: musical.heroImageFit, objectPosition });
    }
  }, [imageKey, imageSource, musical?.heroImageFit, objectPosition]);

  useEffect(() => {
    if (hidden || offscreen || slides.length < 2 || typeof Image === "undefined") return;
    const preload = new Image();
    preload.decoding = "async";
    preload.src = nextPhotoSource;
    // No extra slide or heading is mounted for preloading.
  }, [activeIndex, hidden, offscreen, slides.length, nextPhotoSource]);

  if (!musical) return null;

  const locations = getHomeShowLocations(musical);
  const retainPreviousPhoto = imagePending && loadedPhoto && loadedPhoto.key !== imageKey;
  const arrowTone = musical.id === "koenig-der-loewen"
    ? "border-black/40 text-black hover:border-black/70 hover:bg-black/10"
    : "border-white/45 text-white hover:border-gold hover:bg-white/10 hover:text-gold";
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
      onFocusCapture={event => setFocused(event.target instanceof HTMLElement && event.target.matches(":focus-visible"))}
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
              data-photo-musical-id={loadedPhoto.key.split(":")[0]}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{ ...(loadedPhoto.heroImageFit ? { objectFit: loadedPhoto.heroImageFit } : {}), objectPosition: loadedPhoto.objectPosition }}
              decoding="async"
            />
          )}
          <img
            key={imageKey}
            ref={imageRef}
            data-testid="home-show-image"
            data-photo-musical-id={musical.id}
            src={imageSource}
            alt={photo?.alt || musical.title}
            className="absolute inset-0 w-full h-full object-cover object-top"
            style={{
              ...(musical.heroImageFit ? { objectFit: musical.heroImageFit } : {}),
              objectPosition,
              opacity: retainPreviousPhoto || failedImageKey === imageKey ? 0 : 1,
            }}
            loading={hasAdvanced ? "lazy" : "eager"}
            fetchPriority={hasAdvanced ? "auto" : "high"}
            decoding="async"
            sizes="100vw"
            onLoad={() => {
              if (currentImageKey.current !== imageKey) return;
              setSettledImageKey(imageKey);
              setLoadedPhoto({ key: imageKey, src: imageSource, heroImageFit: musical.heroImageFit, objectPosition });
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
          <div data-testid="musical-hero-overlay" className="absolute inset-0 musical-hero-overlay" style={{ background: "none" }} />
        </Link>

        <div
          id={slideId}
          role="group"
          aria-roledescription="Folie"
          aria-label={`${activeIndex + 1} von ${slides.length}`}
          className="relative z-10 container pointer-events-none pb-6 md:pb-14 pt-20 md:pt-40"
        >
          <h1
            id={headingId}
            className="font-display text-3xl md:text-[clamp(3.5rem,5.2vw,6.5rem)] font-bold text-white mb-2 leading-tight"
            style={{ color: "#FFFFFF" }}
          >
            <span className="home-show-title-backdrop" data-testid="home-show-title-backdrop">{musical.title}</span>
          </h1>
          {locations.length > 0 && (
            <div data-testid="home-show-locations" className="flex items-center gap-2 text-white/90">
              <MapPin className="w-4 h-4 shrink-0 text-current" aria-hidden="true" />
              {musical.id === "dreihaselnuesse" ? (
                <AschenbroedelHeroCities cities={musical.tourDates?.length ? musical.tourDates.map(({ city }) => city) : musical.cities ?? []} />
              ) : <span>{locations.map((location, locationIndex) => (
                <React.Fragment key={location}>
                  {locationIndex > 0 && <span> &amp; </span>}
                  {location}
                </React.Fragment>
              ))}</span>}
            </div>
          )}
        </div>

        <button type="button" className={`${controlClasses} ${arrowTone} left-2 md:left-4`} onClick={() => move(-1)} disabled={slides.length < 2} aria-label="Vorherige Empfehlung" aria-controls={slideId}>
          <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" aria-hidden="true" />
        </button>
        <button type="button" className={`${controlClasses} ${arrowTone} right-2 md:right-4`} onClick={() => move(1)} disabled={slides.length < 2} aria-label="Nächste Empfehlung" aria-controls={slideId}>
          <ChevronRight className="h-6 w-6 md:h-8 md:w-8" aria-hidden="true" />
        </button>
        <div className="absolute bottom-1 inset-x-0 z-20 hidden items-center justify-center md:flex" role="group" aria-label="Empfehlung auswählen" data-testid="home-show-indicators">
          {slides.map((show, showIndex) => (
            <button
              key={show.id}
              type="button"
              data-testid={`home-show-dot-${show.id}`}
              aria-label={`Empfehlung ${showIndex + 1} von ${slides.length}: ${show.title}`}
              aria-current={showIndex === activeIndex ? "true" : undefined}
              aria-controls={slideId}
              onClick={() => { setHasAdvanced(true); setIndex(showIndex); }}
              className="group inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold md:w-8"
            >
              <span aria-hidden="true" className={`h-[3px] w-4 rounded-full transition-colors duration-150 motion-reduce:transition-none md:w-6 ${showIndex === activeIndex ? "bg-gold" : "bg-white/40 group-hover:bg-gold/80 group-focus-visible:bg-gold/80"}`} />
            </button>
          ))}
        </div>
        {reducedMotion && <span id={`${slideId}-motion`} className="sr-only">Automatischer Wechsel ist bei reduzierter Bewegung ausgeschaltet.</span>}
        <span className="sr-only" aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          {musical.title}, Empfehlung {activeIndex + 1} von {slides.length}
        </span>
      </section>
    </div>
  );
}
