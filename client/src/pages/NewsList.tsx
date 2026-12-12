/*
 * News-Landingpage: Direkte Übersicht aller Meldungen ohne Filter.
 */
import { useEffect, useMemo } from "react";
import { ArrowLeft, Newspaper } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NewsCard } from "@/components/NewsTeaserSection";
import { useSEO } from "@/hooks/useSEO";
import { withSeoTitleHeart } from "@/lib/seo-title";
import {
  getNewsArticles,
  NEWS_LIST_IMAGE,
  NEWS_LIST_SEO,
} from "@/lib/news";

export default function NewsList() {
  useSEO({
    title: withSeoTitleHeart(NEWS_LIST_SEO.title),
    description: NEWS_LIST_SEO.description,
    image: NEWS_LIST_IMAGE,
    url: NEWS_LIST_SEO.canonicalUrl,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articles = useMemo(() => getNewsArticles(), []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-20 md:pt-24">
        <div data-testid="news-list-hero" className="relative h-[60vh] min-h-[26rem] overflow-hidden md:h-[70vh] md:min-h-[32rem] xl:h-[clamp(44rem,46vw,60rem)] xl:max-h-[calc(100svh-5rem-1px)]">
          <img src={NEWS_LIST_IMAGE} alt="" aria-hidden="true" className="h-full w-full object-cover" decoding="async" sizes="100vw" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <span data-testid="news-backstage-label" className="news-backstage-label mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
              <Newspaper className="h-3.5 w-3.5" aria-hidden="true" /> {NEWS_LIST_SEO.eyebrow}
            </span>
            <h1 className="text-3xl font-extrabold tracking-wider text-white md:text-5xl">{NEWS_LIST_SEO.heading}</h1>
          </div>
        </div>

        <div data-testid="news-list-content" className="container pt-6 pb-10 md:pt-8 md:pb-14">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-gold transition-colors hover:text-gold-light">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Zurück zur Startseite</span>
          </Link>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-foreground/85">
            Neue Shows, große Premieren und Bühnenmomente, die dein Herz berühren – dazu aktuelle Tourtermine und wichtige Spielplanänderungen. Entdecke, was die Musicalwelt bewegt.
          </p>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="news-list">
              {articles.map((article) => (
                <NewsCard key={article.slug} article={article} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-gold/15 bg-card/50 p-6 text-foreground/85" data-testid="news-empty">
              Hier erscheinen in Kürze die ersten Musical-News.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
