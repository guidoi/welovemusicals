import { useState, type CSSProperties } from "react";
import { Heart, Pause, Play } from "lucide-react";
import { Link } from "wouter";
import { getNewsUrl, type NewsArticle } from "@/lib/news";

/** Eine durchgehende Top-3-Laufschrift; Wiederholung nur für den nahtlosen Übergang. */
export default function NewsTicker({ articles }: { articles: NewsArticle[] }) {
  const [paused, setPaused] = useState(false);
  const headlines = articles.slice(0, 3);
  if (headlines.length === 0) return null;

  // Längere Schlagzeilen erhalten mehr Zeit: ruhig lesbar statt hektisch laufend.
  const duration = Math.max(40, headlines.map((article) => article.title).join(" ").length * 0.3);
  const style = { "--news-ticker-duration": `${duration}s` } as CSSProperties;

  return (
    <nav
      aria-label="Musical-News"
      data-testid="home-news-ticker"
      data-paused={paused}
      className="news-marquee"
      style={style}
    >
      <div
        className="news-marquee__viewport"
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            event.currentTarget.scrollLeft = 0;
          }
        }}
      >
        <div className="news-marquee__track">
          {[false, true].map((duplicate) => (
            <div
              key={String(duplicate)}
              className="news-marquee__group"
              aria-hidden={duplicate ? true : undefined}
            >
              {headlines.map((article) => (
                <span key={article.slug} className="news-marquee__item">
                  <Link
                    href={getNewsUrl(article)}
                    className="news-marquee__link"
                    tabIndex={duplicate ? -1 : undefined}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
                      }
                    }}
                  >
                    {article.title}
                  </Link>
                  <Heart className="news-marquee__separator" size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="news-marquee__toggle"
        aria-label={paused ? "Newsticker fortsetzen" : "Newsticker pausieren"}
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </nav>
  );
}
