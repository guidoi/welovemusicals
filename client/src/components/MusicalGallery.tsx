import type { MusicalGalleryImage } from "@/lib/data";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import "./MusicalGallery.css";

interface MusicalGalleryProps {
  images: MusicalGalleryImage[];
  // Bestehende Aufrufe bleiben kompatibel; Originalformat gilt in der Großansicht.
  preserveAspectRatio?: boolean;
}

export default function MusicalGallery({ images }: MusicalGalleryProps) {
  const photos = images ?? [];
  const railRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? undefined : photos[activeIndex];

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const slides = Array.from(rail.children) as HTMLElement[];
    const nearest = slides.reduce((best, slide, index) =>
      Math.abs(slide.offsetLeft - rail.scrollLeft) < Math.abs(slides[best].offsetLeft - rail.scrollLeft) ? index : best, 0);
    setCurrent(nearest);
    setCanScrollLeft(rail.scrollLeft > 4);
    setCanScrollRight(rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 4);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateScrollState();
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [photos.length, updateScrollState]);

  // Verhindert einen offenen Dialog mit veralteten Bildern beim Showwechsel.
  useEffect(() => {
    setActiveIndex(null);
    setCurrent(0);
    railRef.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [images]);

  const scrollToPhoto = (index: number) => {
    const rail = railRef.current;
    const slide = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !slide) return;
    rail.scrollTo({
      left: slide.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const changePhoto = (direction: -1 | 1) => {
    setActiveIndex(index => index === null ? null : (index + direction + photos.length) % photos.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <section data-visual-surface="gallery" data-testid="musical-gallery" className="musical-tone-section musical-gallery py-12 mb-8 md:py-16 md:mb-0">
      <div className="container max-w-6xl px-4">
        <h2 className="text-3xl font-bold mb-8 text-foreground text-center">Einblicke in die Show</h2>
        <div ref={railRef} onScroll={updateScrollState} className="musical-gallery-rail" data-testid="gallery-rail">
          {photos.map((image, index) => (
            <button
              key={`${index}-${image.url}`}
              type="button"
              className="musical-gallery-card"
              data-testid="gallery-photo"
              aria-label={`Foto ${index + 1} vollständig anzeigen: ${image.alt}`}
              aria-haspopup="dialog"
              onClick={event => {
                openerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
            >
              <img src={image.url} alt={image.alt} className="musical-gallery-preview" loading="lazy" decoding="async" sizes="(min-width: 768px) 360px, 86vw" />
              <span className="musical-gallery-expand" aria-hidden="true"><Expand size={20} /></span>
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="musical-gallery-navigation">
            <button type="button" className="musical-gallery-arrow" disabled={!canScrollLeft} onClick={() => scrollToPhoto(Math.max(0, current - 1))} aria-label="Vorheriges Bild"><ChevronLeft size={24} /></button>
            <div className="musical-gallery-dots" aria-label="Bild auswählen">
              {photos.map((_, index) => (
                <button key={index} type="button" className="musical-gallery-dot" aria-label={`Bild ${index + 1}`} aria-current={current === index ? "true" : undefined} onClick={() => scrollToPhoto(index)}><span /></button>
              ))}
            </div>
            <span className="sr-only" aria-live="polite">{current + 1} / {photos.length}</span>
            <button type="button" className="musical-gallery-arrow" disabled={!canScrollRight} onClick={() => scrollToPhoto(Math.min(photos.length - 1, current + 1))} aria-label="Nächstes Bild"><ChevronRight size={24} /></button>
          </div>
        )}
      </div>
      <Dialog.Root open={Boolean(activePhoto)} onOpenChange={open => { if (!open) setActiveIndex(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="musical-gallery-lightbox-overlay" />
          <Dialog.Content
            className="musical-gallery-lightbox"
            data-testid="gallery-lightbox"
            onCloseAutoFocus={event => { event.preventDefault(); openerRef.current?.focus({ preventScroll: true }); }}
            onKeyDown={event => {
              if (photos.length < 2) return;
              if (event.key === "ArrowLeft") { event.preventDefault(); changePhoto(-1); }
              if (event.key === "ArrowRight") { event.preventDefault(); changePhoto(1); }
            }}
          >
            <Dialog.Title className="sr-only">Einblicke in die Show</Dialog.Title>
            <Dialog.Description className="sr-only">Vollständige Fotoansicht. Mit den Pfeiltasten oder Wischen zum nächsten Foto wechseln. Mit Escape schließen.</Dialog.Description>
            <div className="musical-gallery-lightbox-toolbar">
              <span aria-live="polite">{(activeIndex ?? 0) + 1} / {photos.length}</span>
              <Dialog.Close className="musical-gallery-arrow" aria-label="Fotoansicht schließen"><X size={24} /></Dialog.Close>
            </div>
            <figure
              className="musical-gallery-original-frame"
              onTouchStart={event => {
                if (event.touches.length !== 1) { swipeStart.current = null; return; }
                const touch = event.touches[0];
                swipeStart.current = { x: touch.clientX, y: touch.clientY };
              }}
              onTouchEnd={event => {
                const start = swipeStart.current;
                const touch = event.changedTouches[0];
                swipeStart.current = null;
                if (!start || !touch || photos.length < 2 || event.touches.length > 0) return;
                const dx = touch.clientX - start.x;
                const dy = touch.clientY - start.y;
                if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) changePhoto(dx < 0 ? 1 : -1);
              }}
              onTouchCancel={() => { swipeStart.current = null; }}
            >
              {activePhoto && <img key={activePhoto.url} src={activePhoto.url} alt={activePhoto.alt} className="musical-gallery-original" decoding="async" data-testid="gallery-original" />}
              <figcaption className="musical-gallery-caption" aria-live="polite">{activePhoto?.alt}</figcaption>
            </figure>
            {photos.length > 1 && (
              <div className="musical-gallery-lightbox-navigation">
                <button type="button" className="musical-gallery-arrow" aria-label="Vorheriges vollständiges Foto" onClick={() => changePhoto(-1)}><ChevronLeft size={24} /></button>
                <span>Weitere Fotos</span>
                <button type="button" className="musical-gallery-arrow" aria-label="Nächstes vollständiges Foto" onClick={() => changePhoto(1)}><ChevronRight size={24} /></button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
