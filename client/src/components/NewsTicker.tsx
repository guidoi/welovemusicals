import { ArrowRight, Newspaper } from "lucide-react";
import { Link } from "wouter";
import type { NewsArticle } from "@/lib/news";

/** Drei redaktionelle Schlagzeilen statt großflächiger Startseiten-News. */
export default function NewsTicker({ articles }: { articles: NewsArticle[] }) {
  const headlines = articles.slice(0, 3);
  if (headlines.length === 0) return null;

  const newsLinkClass = "min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

  return (
    <nav aria-label="Backstage-Ticker" data-testid="home-news-ticker" className="border-b border-gold/20 bg-card/30">
      <div className="container flex flex-wrap items-center gap-x-5 gap-y-1 py-2 lg:flex-nowrap">
        <div className="flex w-full shrink-0 items-center justify-between gap-4 lg:w-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            Backstage-Ticker
          </span>
          <Link href="/news" className={`inline-flex lg:hidden ${newsLinkClass}`}>
            Alle News <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ol className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto lg:w-auto lg:min-w-0 lg:flex-1">
          {headlines.map((article) => (
            <li key={article.slug} className="w-[75vw] max-w-[20rem] shrink-0 snap-start lg:w-0 lg:max-w-none lg:flex-1">
              <Link href="/news" title={article.title} className="flex min-h-11 items-center border-l border-gold/25 pl-3 text-sm font-medium leading-5 text-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <span className="line-clamp-2">{article.title}</span>
              </Link>
            </li>
          ))}
        </ol>
        <Link href="/news" className={`hidden lg:inline-flex ${newsLinkClass}`}>
          Alle News <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
