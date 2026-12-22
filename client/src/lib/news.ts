/*
 * News-Rubrik von We Love Musicals.
 *
 * Pflege: Die Redaktion (Nutzer) schickt Texte, sie werden hier eingetragen.
 * Es gibt bewusst keinen Admin-Editor. Neue Meldungen einfach oben im Array
 * ergänzen; Sortierung erfolgt automatisch nach publishedAt (neueste zuerst).
 *
 * Regeln:
 * - slug: sprechend, nur a-z, 0-9 und Bindestriche, dauerhaft stabil (URL /news/<slug>)
 * - publishedAt/updatedAt: ISO-Datum YYYY-MM-DD
 * - musicalIds: IDs aus client/src/lib/data.ts (z. B. "ziz", "dracula")
 * - cities: Stadtnamen wie in data.ts (z. B. "Hamburg", "Stuttgart")
 * - body: Absätze als einzelne Strings, keine HTML-Tags
 * - sourceName: nur als Text, Quellen werden bewusst NICHT verlinkt (Nutzervorgabe)
 */
import { getActiveMusicals, musicals, type Musical } from "./data";
import { BURLESQUE_INSTAGRAM, DRACULA_CAST_INSTAGRAM } from "./musical-instagram";

export interface NewsArticle {
  slug: string;
  title: string;
  teaser: string;
  body: string[];
  publishedAt: string;
  updatedAt?: string;
  musicalIds: string[];
  cities: string[];
  image: string;
  imageAlt: string;
  imageCredit?: string;
  imagePosition?: string;
  instagram?: { url: string; title: string; account?: string; previewImage?: string; previewAlt?: string; previewVideo?: string };
  sourceName?: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "burlesque-musical-tour-2028",
    title: "BURLESQUE – Das Musical kommt 2028 auf Tour",
    teaser: "Große Stimmen, Filmhits und ein Club voller Träume: BURLESQUE kommt 2028 als deutschsprachige Neuinszenierung auf Tour. Christina Aguilera begleitet die Show als Executive Producerin.",
    body: [
      "Ein Club voller Träume, eine junge Frau auf der Suche nach ihrer Stimme – und Songs, die sofort wieder im Ohr sind: BURLESQUE – DAS MUSICAL kommt ab Herbst 2028 als neue deutschsprachige Inszenierung nach Deutschland und Österreich. Christina Aguilera begleitet die Produktion als Executive Producerin.",
      "„Show Me How You Burlesque“, „Express“ und „You Haven’t Seen the Last of Me“ gehören zur musikalischen Welt der Show. Dazu kommen neue Songs von Todrick Hall und Jess Folley. Die Geschichte wird auf Deutsch erzählt, die Filmhits erklingen im englischen Original.",
      "Ali Rose reist aus Iowa nach New York, um ihre Mutter zu finden. In Tess’ Burlesque Lounge beginnt sie als Kellnerin – und entdeckt zwischen großen Persönlichkeiten und persönlichen Rückschlägen ihre eigene Stimme. Als die Zukunft des Clubs auf dem Spiel steht, kämpft sie nicht nur für ihren Traum, sondern auch für ihre neue Familie.",
      "Die bestätigte Tour startet am 8. September 2028 im Berliner BlueMax Theater und bleibt dort bis 1. Oktober. Es folgen München im Deutschen Theater vom 4. bis 15. Oktober, Wien in der MuseumsQuartier Halle E vom 27. bis 29. Oktober, Duisburg im Theater am Marientor vom 3. bis 5. November, Bremen im Metropol Theater vom 23. bis 25. November und Frankfurt in der myticket Jahrhunderthalle vom 1. bis 3. Dezember. Die Gastspiele umfassen ausgewählte Vorstellungen, keinen täglichen Spielbetrieb.",
      "Für München beginnt der Vorverkauf laut Pressemitteilung erst im Frühjahr 2027. Für die anderen fünf Städte werden bereits Tickets angeboten. Christina Aguilera ist nicht als Darstellerin angekündigt; die Besetzung der deutschsprachigen Tour wird gesondert bekanntgegeben. Alle Termine und Ticketinformationen findest du auf unserer Burlesque-Seite.",
      "Das Szenenfoto und die Fotos in unserer Galerie stammen von der UK-Tour 2026. Sie vermitteln einen beispielhaften Eindruck: Bühnenbild, Kostüme, Ausstattung und Besetzung der deutschsprachigen Neuproduktion 2028 werden davon abweichen. Änderungen vorbehalten.",
    ],
    publishedAt: "2026-12-22",
    musicalIds: ["burlesque"],
    cities: ["Berlin", "München", "Wien", "Duisburg", "Bremen", "Frankfurt"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top01.webp",
    imageAlt: "BURLESQUE: Ensemble vor dem goldenen Schriftzug – Szenenfoto der UK-Tour 2026",
    imageCredit: "UK-Tour 2026 · Beispielhafte Darstellung; Bühnenbild, Kostüme, Ausstattung und Besetzung der Neuproduktion 2028 werden abweichen.",
    imagePosition: "center center",
    instagram: BURLESQUE_INSTAGRAM,
    sourceName: "ShowSlot · Pressemitteilung und Tourinformationen",
  },
  {
    slug: "dracula-star-cast-borchert-ammann-strocchi-2027-2028",
    title: "DRACULA: Drei Musical-Stars für die Tour 2027/2028",
    teaser: "Thomas Borchert, Jan Ammann und Filippo Strocchi werden zum Fürsten der Finsternis: Die drei Musical-Stars übernehmen abwechselnd die Titelrolle auf der DRACULA-Tour 2027/2028.",
    body: [
      "Eine Liebe, die den Tod überdauert – und drei Stimmen, die ihr eine ganz eigene Farbe geben: Für die Tour 2027/2028 von DRACULA – Das Musical stehen Thomas Borchert, Jan Ammann und Filippo Strocchi als Titelbesetzung fest. Sie verkörpern den Grafen abwechselnd an ausgewählten Terminen in Deutschland und Österreich.",
      "Thomas Borchert ist mit der Rolle längst vertraut. Der Musicaldarsteller stand bereits mehrfach als Dracula auf der Bühne und ist unter anderem aus Jekyll & Hyde, Elisabeth, Rebecca und als Graf von Krolock bekannt. Auch mit Komponist Frank Wildhorn verbindet ihn eine besondere Geschichte: Wildhorn schrieb die Titelrolle in Der Graf von Monte Christo für ihn.",
      "Auch Jan Ammann kehrt als Dracula zurück. Ob als Ludwig II., als Graf von Krolock oder in Rebecca und Doktor Schiwago: Mit seinen großen Musicalrollen hat er sich ein treues Publikum erspielt. Nun gibt er dem unsterblichen Grafen erneut seine Stimme.",
      "Filippo Strocchi bringt internationale Bühnenerfahrung mit. Der gebürtige Italiener wurde an der Bernstein School of Musical Theater in Bologna ausgebildet und war unter anderem als Jean Valjean und Javert in Les Misérables, als Graf von Krolock und als Riff Raff in The Rocky Horror Show zu erleben.",
      "Unter der Regie von Alex Balga trifft Frank Wildhorns Musik auf eine 8-köpfige Live-Band, ein viktorianisches Bühnenbild und die düster-romantische Welt von Bram Stokers Roman. Zwischen leidenschaftlichen Balladen und kraftvollen Rocksongs erzählt die Show von Sehnsucht, Verführung und einer Liebe jenseits aller Grenzen.",
      "Die angekündigte Tour führt vom 10. September 2027 im Berliner BlueMax Theater bis zum 9. Februar 2028 in der Sporthalle Hamburg. Bestätigt sind 20 Gastspielblöcke in 18 Städten, darunter München, Köln, Wien, Frankfurt, Innsbruck und Graz. Duisburg und Wien werden jeweils zweimal besucht – mit getrennten Gastspielen statt einer durchgehenden Spielzeit.",
      "Wichtig für deine Planung: Die drei Stars stehen nicht gemeinsam als Dracula auf der Bühne. Wer die Titelrolle übernimmt, hängt von der gewählten Vorstellung ab; Besetzungsänderungen bleiben vorbehalten. Prüfe die konkrete Besetzung vor deiner Buchung. Weitere Ensemblemitglieder sollen später bekanntgegeben werden. Alle Spielorte, Termine und Ticketmöglichkeiten findest du auf unserer Dracula-Seite.",
    ],
    publishedAt: "2026-12-21",
    musicalIds: ["dracula"],
    cities: ["Berlin", "München", "Köln", "Wien", "Hamburg", "Innsbruck", "Graz"],
    image: "/images/news/dracula-szene-nico-moser.webp",
    imageAlt: "DRACULA – Das Musical: düster-romantische Bühnenszene mit zwei Darstellern",
    imageCredit: "Szenenfoto der Produktion · Foto: Nico Moser für ShowSlot",
    imagePosition: "center 38%",
    instagram: DRACULA_CAST_INSTAGRAM,
    sourceName: "ShowSlot · Pressemitteilung zur Star-Cast-Ankündigung",
  },
  {
    slug: "zurueck-in-die-zukunft-musical-stuttgart-2027",
    title: "ZURÜCK IN DIE ZUKUNFT kommt 2027 nach Stuttgart",
    teaser: "Das Musical zieht ins Stage Palladium Theater Stuttgart: Previews ab 5. Oktober 2027, Premiere am 12. Oktober 2027. Der Vorverkauf läuft bereits.",
    body: [
      "ZURÜCK IN DIE ZUKUNFT – Das Musical bekommt eine zweite Spielstätte: Ab Oktober 2027 ist die Show im Stage Palladium Theater in Stuttgart zu sehen.",
      "Die Previews beginnen am 5. Oktober 2027, die Premiere ist für den 12. Oktober 2027 angesetzt. Tickets für Stuttgart sind ab sofort im Vorverkauf erhältlich. Ein Ende der Spielzeit ist noch nicht angekündigt.",
      "In Hamburg läuft die Produktion weiterhin im Stage Operettenhaus.",
    ],
    publishedAt: "2026-11-28",
    musicalIds: ["ziz"],
    cities: ["Stuttgart", "Hamburg"],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MSKoPeryKNSFRcuH.webp",
    imageAlt: "ZURÜCK IN DIE ZUKUNFT – Das Musical",
    sourceName: "Stage Entertainment",
  },
  {
    slug: "der-kleine-lord-musical-tournee-2027-2028",
    title: "DER KLEINE LORD geht 2027/2028 auf Tour",
    teaser: "Nach der Berliner Spielzeit im BlueMax Theater tourt das Weihnachtsmusical von November 2027 bis Januar 2028 durch 20 weitere Städte, darunter Rostock, Koblenz, Leipzig und Linz.",
    body: [
      "DER KLEINE LORD – Das Musical spielt bis 30. Dezember 2026 im BlueMax Theater am Potsdamer Platz in Berlin. Für die folgende Wintersaison ist eine Tournee angekündigt.",
      "Die Tour startet am 23. November 2027 in Rostock und führt bis Mitte Januar 2028 unter anderem nach Schwerin, Koblenz, Landau, Siegen, Bremerhaven, Bremen, Kiel, Husum, Braunschweig, Wolfsburg, Halle (Saale), Linz, Leipzig, Magdeburg, Cottbus, Dresden, Ravensburg und Nürnberg. Letzte Station ist Bochum am 14. und 15. Januar 2028.",
      "Alle Termine und Spielstätten findest du auf der Detailseite zum Musical.",
    ],
    publishedAt: "2026-11-28",
    musicalIds: ["der-kleine-lord"],
    cities: ["Berlin", "Rostock", "Koblenz", "Leipzig", "Bremen", "Kiel", "Dresden", "Nürnberg", "Bochum", "Linz"],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/aHgwIjUJAAOyfhgG.webp",
    imageAlt: "DER KLEINE LORD – Das Musical",
    sourceName: "ShowSlot",
  },
  {
    slug: "dracula-musical-tour-2027-2028-termine",
    title: "DRACULA – Das Musical: Auch 2027/2028 auf Tour",
    teaser: "Das Dracula-Musical ist 2027/2028 in 18 Städten zu sehen – mit langen Spielzeiten in Berlin und München und Stationen bis Februar 2028 in Hamburg.",
    body: [
      "DRACULA – Das Musical tourt 2027 und 2028 durch Deutschland und Österreich. Längere Spielzeiten gibt es im BlueMax Theater Berlin (10. September bis 3. Oktober 2027) und im Deutschen Theater München (5. bis 24. Oktober 2027).",
      "Danach geht es unter anderem nach Köln, Bremen, Duisburg, Wien, Frankfurt, Stuttgart, Leipzig, Kiel, Braunschweig, Freiburg, Bochum und Graz. In Hamburg macht die Tour am 8. und 9. Februar 2028 in der Sporthalle Hamburg Station.",
      "Alle Termine und Spielstätten findest du auf der Detailseite zum Musical.",
    ],
    publishedAt: "2026-11-28",
    musicalIds: ["dracula"],
    cities: ["Berlin", "München", "Hamburg", "Köln", "Wien", "Stuttgart", "Leipzig", "Frankfurt", "Graz"],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/msCnlWzpUxHutzXd.webp",
    imageAlt: "DRACULA – Das Musical",
    sourceName: "ShowSlot",
  },
];

function compareNews(a: NewsArticle, b: NewsArticle): number {
  if (a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? 1 : -1;
  return NEWS_ARTICLES.indexOf(a) - NEWS_ARTICLES.indexOf(b);
}

/** Neueste zuerst; redaktioneller Platztausch Dracula/Burlesque auf Nutzerwunsch22.12.2026. */
export function getNewsArticles(catalog: NewsArticle[] = NEWS_ARTICLES): NewsArticle[] {
  const articles = [...catalog].sort(compareNews);
  const dracula = articles.findIndex(({ slug }) => slug === "dracula-star-cast-borchert-ammann-strocchi-2027-2028");
  const burlesque = articles.findIndex(({ slug }) => slug === "burlesque-musical-tour-2028");
  // Nur diese zwei Plätze tauschen; andere Meldungen und echte Publikationsdaten bleiben erhalten.
  if (burlesque >= 0 && dracula > burlesque) {
    [articles[burlesque], articles[dracula]] = [articles[dracula], articles[burlesque]];
  }
  return articles;
}

export function getNewsBySlug(slug: string, catalog: NewsArticle[] = NEWS_ARTICLES): NewsArticle | undefined {
  return catalog.find((article) => article.slug === slug);
}

export function getLatestNews(limit = 3, catalog: NewsArticle[] = NEWS_ARTICLES): NewsArticle[] {
  return getNewsArticles(catalog).slice(0, limit);
}

/**
 * Nur Meldungen, die der Show zugeordnet sind (Nutzerwunsch 28.11.2026).
 * Gibt es keine, ist die Liste leer und der Bereich entfällt auf der Detailseite.
 */
export function getNewsForMusical(
  musicalId: string,
  limit = 3,
  catalog: NewsArticle[] = NEWS_ARTICLES,
): NewsArticle[] {
  return getNewsArticles(catalog)
    .filter((article) => article.musicalIds.includes(musicalId))
    .slice(0, limit);
}

/** Nur aktive Shows werden verlinkt (TARZAN o. Ä. bleiben deaktiviert). */
export function getNewsMusicals(article: NewsArticle, catalog: Musical[] = musicals): Musical[] {
  const active = getActiveMusicals(catalog);
  return article.musicalIds
    .map((id) => active.find((musical) => musical.id === id))
    .filter((musical): musical is Musical => Boolean(musical));
}

export function getNewsFilterOptions(catalog: NewsArticle[] = NEWS_ARTICLES) {
  const musicalsInNews = new Map<string, Musical>();
  const citiesInNews = new Set<string>();
  for (const article of catalog) {
    for (const musical of getNewsMusicals(article)) musicalsInNews.set(musical.id, musical);
    for (const city of article.cities) citiesInNews.add(city);
  }
  return {
    musicals: Array.from(musicalsInNews.values()).sort((a, b) => a.title.localeCompare(b.title, "de")),
    cities: Array.from(citiesInNews).sort((a, b) => a.localeCompare(b, "de")),
  };
}

export function filterNews(
  articles: NewsArticle[],
  filters: { musicalId?: string; city?: string },
): NewsArticle[] {
  return articles.filter((article) => (
    (!filters.musicalId || article.musicalIds.includes(filters.musicalId))
    && (!filters.city || article.cities.includes(filters.city))
  ));
}

export function formatNewsDate(value: string): string {
  const [year, month, day] = value.split("-");
  return `${day}.${month}.${year}`;
}

export function getNewsUrl(article: Pick<NewsArticle, "slug">): string {
  return `/news/${article.slug}`;
}

export const NEWS_BASE_URL = "https://welovemusicals.com";
export const NEWS_LIST_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/hero-stage-LExvJcmcPP3dpbDQunFpAD.webp";

export const NEWS_LIST_SEO = {
  eyebrow: "Backstage-Ticker",
  heading: "Was gerade auf den Bühnen passiert",
  title: "Musical-News: Premieren, Tourneen & Spielpläne | We Love Musicals",
  description: "Aktuelle Musical-News aus Deutschland, Österreich und der Schweiz: neue Produktionen, Premieren, Tourdaten und Spielplanänderungen – mit Links zu Terminen und Tickets.",
  canonicalUrl: `${NEWS_BASE_URL}/news`,
};

export function getNewsArticleSeo(article: NewsArticle) {
  return {
    title: `${article.title} | We Love Musicals`,
    description: article.teaser.length > 160 ? `${article.teaser.slice(0, 157).replace(/\s+\S*$/, "")} …` : article.teaser,
    canonicalUrl: `${NEWS_BASE_URL}${getNewsUrl(article)}`,
  };
}

/** schema.org NewsArticle für eine Meldung. */
export function getNewsArticleSchema(article: NewsArticle) {
  const seo = getNewsArticleSeo(article);
  const shows = getNewsMusicals(article);
  return {
    "@type": "NewsArticle",
    "@id": `${seo.canonicalUrl}#article`,
    headline: article.title,
    description: article.teaser,
    image: [new URL(article.image, NEWS_BASE_URL).href],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: "de-DE",
    mainEntityOfPage: seo.canonicalUrl,
    author: { "@type": "Organization", name: "We Love Musicals", url: NEWS_BASE_URL },
    publisher: { "@type": "Organization", name: "We Love Musicals", url: NEWS_BASE_URL },
    ...(shows.length > 0 ? {
      about: shows.map((show) => ({
        "@type": "CreativeWork",
        name: show.title,
        url: `${NEWS_BASE_URL}/musical/${show.slug}`,
      })),
    } : {}),
    ...(article.cities.length > 0 ? {
      contentLocation: article.cities.map((city) => ({ "@type": "Place", name: city })),
    } : {}),
  };
}
