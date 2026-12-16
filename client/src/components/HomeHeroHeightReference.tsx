import { useLayoutEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import NewsTicker from "@/components/NewsTicker";
import { getLatestNews } from "@/lib/news";
import "@/pages/Home.first-screen.css";
import "./HomeHeroHeightReference.css";

/** Invisible layout reference, including wrapping news and the device safe area. */
export default function HomeHeroHeightReference() {
  const photoRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const photo = photoRef.current;
    const detail = photo?.closest<HTMLElement>('[data-testid="musical-detail-page"]');
    if (!photo || !detail) return;
    const update = () => {
      const height = photo.getBoundingClientRect().height;
      if (height > 0) detail.style.setProperty("--home-reference-hero-height", `${height}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(photo);
    return () => {
      observer.disconnect();
      detail.style.removeProperty("--home-reference-hero-height");
    };
  }, []);

  return (
    <div className="home-first-screen home-hero-height-reference" aria-hidden="true" inert>
      <div ref={photoRef} className="home-hero-height-reference__photo" />
      <NewsTicker articles={getLatestNews(3)} />
      <div className="home-first-screen__scroll">
        <ChevronDown size={28} strokeWidth={2} aria-hidden="true" />
        <span>MUSICALS ENTDECKEN</span>
      </div>
    </div>
  );
}
