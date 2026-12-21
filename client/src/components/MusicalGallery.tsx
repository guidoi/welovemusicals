import type { MusicalGalleryImage } from "@/lib/data";
import type { MusicalInstagramPost } from "@/lib/musical-instagram";
import { parseInstagramUrl } from "@/lib/instagram";
import { useConsent } from "@/contexts/ConsentContext";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, Instagram, Play, X } from "lucide-react";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import InstagramEmbed from "./InstagramEmbed";
import HoverVideoPreview from "./HoverVideoPreview";
import { getInstagramPreviewImage } from "./hover-video-preview";
import "./MusicalGallery.css";

interface MusicalGalleryProps {
  images: MusicalGalleryImage[];
  notice?: string;
  // Bestehende Aufrufe bleiben kompatibel; Originalformat gilt in der Großansicht.
  preserveAspectRatio?: boolean;
  instagramPosts?: readonly MusicalInstagramPost[];
}

const EMPTY_INSTAGRAM_POSTS: readonly MusicalInstagramPost[] = [];

function GalleryInstagramDialog({ post, onClose, openerRef }: {
  post: MusicalInstagramPost;
  onClose: () => void;
  openerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const { settingsOpen } = useConsent();

  // Die Datenschutzeinstellungen haben ihren eigenen Fokusbereich. Solange sie
  // offen sind, darf kein zweiter modaler Dialog den Fokus zurückziehen.
  return (
    <Dialog.Root open={!settingsOpen} onOpenChange={open => { if (!open && !settingsOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="musical-gallery-lightbox-overlay" />
        <Dialog.Content
          className="musical-gallery-lightbox musical-gallery-instagram-dialog"
          data-testid="gallery-instagram-lightbox"
          onCloseAutoFocus={event => {
            event.preventDefault();
            if (!settingsOpen) openerRef.current?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">{post.title}</Dialog.Title>
          <Dialog.Description className="sr-only">Instagram-Einblick. Der Beitrag wird erst nach Zustimmung zu externen Medien und einem zusätzlichen Ladeklick geladen. Mit Escape schließen.</Dialog.Description>
          <div className="musical-gallery-lightbox-toolbar">
            <span className="musical-gallery-instagram-label"><Instagram size={18} aria-hidden="true" /> Instagram-Reel</span>
            <Dialog.Close className="musical-gallery-arrow" aria-label="Instagram-Ansicht schließen"><X size={24} /></Dialog.Close>
          </div>
          <div className="musical-gallery-instagram-content">
            <InstagramEmbed {...post} previewVideo={undefined} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function MusicalGallery({ images, notice, instagramPosts = EMPTY_INSTAGRAM_POSTS }: MusicalGalleryProps) {
  const photos = images ?? [];
  const posts = useMemo(() => instagramPosts.filter(post => parseInstagramUrl(post.url)), [instagramPosts]);
  const total = photos.length + posts.length;
  const railRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeInstagramIndex, setActiveInstagramIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? undefined : photos[activeIndex];
  const activeInstagram = activeInstagramIndex === null ? undefined : posts[activeInstagramIndex];

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail || rail.children.length === 0) return;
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
  }, [total, updateScrollState]);

  // Verhindert einen offenen Dialog mit veralteten Medien beim Showwechsel.
  useEffect(() => {
    setActiveIndex(null);
    setActiveInstagramIndex(null);
    setCurrent(0);
    swipeStart.current = null;
    railRef.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [images, instagramPosts]);

  const scrollToItem = (index: number) => {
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

  if (total === 0) return null;

  return (
    <section data-visual-surface="gallery" data-testid="musical-gallery" className="musical-tone-section musical-gallery py-12 mb-8 md:py-16 md:mb-0">
      <div className="container max-w-6xl px-4">
        <h2 className="text-3xl font-bold mb-8 text-foreground text-center">Einblicke in die Show</h2>
        {notice && <p className="text-sm leading-relaxed text-white text-center max-w-3xl mx-auto mb-6">{notice}</p>}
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
          {posts.map((post, index) => (
            <button
              key={post.url}
              type="button"
              className={`musical-gallery-card musical-gallery-instagram-card${getInstagramPreviewImage(post.previewImage) ? " musical-gallery-instagram-card--preview" : ""}`}
              data-testid="gallery-instagram"
              aria-label={`Instagram-Reel ansehen: ${post.title}`}
              aria-haspopup="dialog"
              onClick={event => {
                openerRef.current = event.currentTarget;
                setActiveInstagramIndex(index);
              }}
            >
              <HoverVideoPreview {...post} disabled={Boolean(activePhoto || activeInstagram)} />
              <span className="musical-gallery-instagram-label"><Instagram size={18} aria-hidden="true" /> Instagram-Reel</span>
              <span className="musical-gallery-instagram-play" aria-hidden="true"><Play size={32} /></span>
              <span className="musical-gallery-instagram-copy">
                <span className="musical-gallery-instagram-title">{post.title}</span>
                <span className="musical-gallery-instagram-account">{post.account}</span>
                <span className="musical-gallery-instagram-note">{post.previewVideo ? "Kurze stumme Vorschau · Instagram erst nach Zustimmung und Ladeklick" : "Erst nach deiner Zustimmung laden"}</span>
              </span>
            </button>
          ))}
        </div>
        {total > 1 && (
          <div className="musical-gallery-navigation">
            <button type="button" className="musical-gallery-arrow" disabled={!canScrollLeft} onClick={() => scrollToItem(Math.max(0, current - 1))} aria-label={posts.length ? "Vorheriger Einblick" : "Vorheriges Bild"}><ChevronLeft size={24} /></button>
            <div className="musical-gallery-dots" aria-label={posts.length ? "Einblick auswählen" : "Bild auswählen"}>
              {Array.from({ length: total }, (_, index) => (
                <button key={index} type="button" className="musical-gallery-dot" aria-label={index < photos.length ? `Bild ${index + 1}` : `Instagram-Beitrag ${index - photos.length + 1}`} aria-current={current === index ? "true" : undefined} onClick={() => scrollToItem(index)}><span /></button>
              ))}
            </div>
            <span className="sr-only" aria-live="polite">{current + 1} / {total}</span>
            <button type="button" className="musical-gallery-arrow" disabled={!canScrollRight} onClick={() => scrollToItem(Math.min(total - 1, current + 1))} aria-label={posts.length ? "Nächster Einblick" : "Nächstes Bild"}><ChevronRight size={24} /></button>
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
      {activeInstagram && <GalleryInstagramDialog post={activeInstagram} onClose={() => setActiveInstagramIndex(null)} openerRef={openerRef} />}
    </section>
  );
}
