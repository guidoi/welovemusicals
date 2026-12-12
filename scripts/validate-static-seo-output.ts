import { readdir, readFile } from "node:fs/promises";
import { getNewsArticles, getNewsMusicals, getNewsUrl } from "../client/src/lib/news";
import { resolve } from "node:path";
import { cities, getActiveCities, getActiveMusicalsByCity, getCityBySlug, getMusicalBySlug, hasActiveTourDateForCity } from "../client/src/lib/data";
import { getCitySeo } from "../client/src/lib/city-seo";
import { getCityProgramOverview } from "../client/src/lib/city-program-overview";
import { getMusicalSeo } from "../client/src/lib/musical-seo";
import { LEGACY_MUSICAL_REDIRECTS, RETIRED_MUSICAL_SLUGS } from "../functions/_seo-static";

const DIST_ROOT = resolve(import.meta.dirname, "..", "dist");
const SITE_ORIGIN = "https://welovemusicals.com";
const BLOCKED_MUSICAL_PATHS = new Set([
  ...Object.keys(LEGACY_MUSICAL_REDIRECTS),
  ...RETIRED_MUSICAL_SLUGS,
].map((slug) => `/musical/${slug}`));

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function assertPage(relativePath: string, expectations: string[]) {
  const html = await readFile(resolve(DIST_ROOT, relativePath, "index.html"), "utf8");
  if (!html.includes('<div id="root"><noscript>')) {
    throw new Error(`${relativePath}/index.html must keep its static SEO content inside noscript`);
  }
  for (const expectation of expectations) {
    if (!html.includes(expectation)) {
      throw new Error(`${relativePath}/index.html misses expected SEO value: ${expectation}`);
    }
  }
}

async function listHtmlFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return listHtmlFiles(path);
    return entry.isFile() && entry.name.endsWith(".html") ? [path] : [];
  }));
  return nested.flat();
}

function getInternalMusicalTargets(html: string): string[] {
  const hrefs = html.matchAll(/\bhref=(["'])(.*?)\1/g);
  const targets: string[] = [];

  for (const [, , href] of hrefs) {
    const target = new URL(href, SITE_ORIGIN);
    if (target.origin !== SITE_ORIGIN || !target.pathname.startsWith("/musical/")) continue;
    targets.push(target.pathname.replace(/\/$/, ""));
  }

  return targets;
}

async function assertStaticHtmlHasNoBlockedInternalLinks() {
  const htmlFiles = await listHtmlFiles(DIST_ROOT);
  const violations: string[] = [];

  for (const filePath of htmlFiles) {
    const html = await readFile(filePath, "utf8");
    const forbiddenTargets = getInternalMusicalTargets(html).filter((target) => BLOCKED_MUSICAL_PATHS.has(target));
    if (forbiddenTargets.length > 0) {
      violations.push(`${filePath.replace(`${DIST_ROOT}/`, "")}: ${[...new Set(forbiddenTargets)].join(", ")}`);
    }
  }

  if (violations.length > 0) {
    throw new Error(`Static HTML links must never point to redirected or retired musical pages:\n${violations.join("\n")}`);
  }
}

async function assertHomePageStaticContent() {
  const html = await readFile(resolve(DIST_ROOT, "index.html"), "utf8");
  const expectations = [
    '<title>Musicals &amp; Shows 2026/2027 ❤️ Termine &amp; Tickets</title>',
    '<div id="root"><noscript><main class="seo-static-fallback"',
    '<h1>Musicals 2026/2027: Termine, Städte und Tickets</h1>',
    '<h2>Top Musical-Empfehlungen</h2>',
    '<h2>Alle aktuellen Musicals und Shows</h2>',
    '<h2>Musical-Städte</h2>',
    'href="/musical/starlight-express"',
    'href="/stadt/hamburg"',
  ];

  for (const expectation of expectations) {
    if (!html.includes(expectation)) {
      throw new Error(`index.html misses expected static home SEO value: ${expectation}`);
    }
  }
}

async function assertLlmsFile() {
  const content = await readFile(resolve(DIST_ROOT, "llms.txt"), "utf8");
  const expectations = [
    "# We Love Musicals",
    "https://welovemusicals.com/sitemap.xml",
    "Aktuelle Spieltermine, feste Standorte und Tourneestopps.",
    "Preise und Aktionen können sich ändern.",
  ];

  for (const expectation of expectations) {
    if (!content.includes(expectation)) {
      throw new Error(`llms.txt misses expected value: ${expectation}`);
    }
  }
}

async function main() {
  const hamburg = getCityBySlug("hamburg");
  const berlin = getCityBySlug("berlin");
  const graz = getCityBySlug("graz");
  const fackJuGoehte = getMusicalBySlug("fack-ju-goehte");
  const derKleineLord = getMusicalBySlug("der-kleine-lord");
  const mj = getMusicalBySlug("mj-das-michael-jackson-musical");
  if (!hamburg || !berlin || !graz || !fackJuGoehte || !derKleineLord || !mj) throw new Error("Expected reference pages are not active");

  const hamburgSeo = getCitySeo(hamburg, 6);
  const berlinSeo = getCitySeo(berlin, 5);
  const mjSeo = getMusicalSeo(mj);

  await Promise.all([
    assertHomePageStaticContent(),
    assertLlmsFile(),
    assertPage("impressum", [
      "<title>Impressum ❤️ We Love Musicals</title>",
      'href="https://welovemusicals.com/impressum"',
      "<h1>Impressum</h1>",
      'id="site-schema"',
    ]),
    assertPage("datenschutz", [
      "<title>Datenschutzerklärung ❤️ We Love Musicals</title>",
      'href="https://welovemusicals.com/datenschutz"',
      "<h1>Datenschutzerklärung</h1>",
      'id="site-schema"',
    ]),
    assertPage("news", [
      "<title>Musical-News: Premieren, Tourneen &amp; Spielpläne ❤️ We Love Musicals</title>",
      'href="https://welovemusicals.com/news"',
      "<h1>Was gerade auf den Bühnen passiert</h1>",
      '"@type":"ItemList"',
      ...getNewsArticles().map((article) => `href="${getNewsUrl(article)}"`),
    ]),
    ...getNewsArticles().map((article) => assertPage(`news/${article.slug}`, [
      `href="https://welovemusicals.com/news/${article.slug}"`,
      `<h1>${escapeHtml(article.title)}</h1>`,
      '"@type":"NewsArticle"',
      `"datePublished":"${article.publishedAt}"`,
      '"@type":"BreadcrumbList"',
      'href="/news"',
      ...getNewsMusicals(article).map((show) => `href="/musical/${show.slug}"`),
    ])),
    assertPage("stadt/hamburg", [
      `<title>${escapeHtml(hamburgSeo.title)}</title>`,
      'href="https://welovemusicals.com/stadt/hamburg"',
      'id="site-schema"',
      '"@type":"ItemList"',
      '<h1>Musicals in Hamburg: Termine 2026/2027</h1>',
      '<h2>Termine &amp; Spielstätten in Hamburg</h2>',
      'data-testid="travelcircus-offer-box"',
      '119,00 €',
      '>ab 145,00 €</del>',
      'awinmid=9151&amp;awinaffid=2865727',
      'href="/musical/mj-das-michael-jackson-musical"',
    ]),
    assertPage("musical/mj-das-michael-jackson-musical", [
      `<title>${escapeHtml(mjSeo.title)}</title>`,
      `href="${mjSeo.canonicalUrl}"`,
      'id="site-schema"',
      'data-schema-page="musical"',
      '"@type":"CreativeWork"',
      '"@type":"BreadcrumbList"',
      '"name":"Musicals & Shows"',
      '"@type":"FAQPage"',
      '"name":"Wo wird MJ – Das Michael Jackson Musical gespielt?"',
      '"text":"Das Musical läuft im Stage Theater an der Elbe, Norderelbstraße 8, 20457 Hamburg."',
      '"@type":"MusicEvent"',
      '"startDate":"2024-12-01"',
      '"name":"Stage Theater an der Elbe"',
      '"priceCurrency":"EUR"',
      '"url":"https://welovemusicals.com/musical/mj-das-michael-jackson-musical"',
      `<h1>${escapeHtml(mj.title)}</h1>`,
      '<h2>Termine &amp; Spielstätten</h2>',
      'href="/stadt/hamburg"',
    ]),
    assertPage("stadt/berlin", [
      `<title>${escapeHtml(berlinSeo.title)}</title>`,
      'href="/musical/wir-sind-am-leben"',
      'href="/musical/der-kleine-lord"',
    ]),
    assertPage("stadt/graz", [
      `<title>${escapeHtml(getCitySeo(graz, 3).title)}</title>`,
      '<h2>Aktuelle Musicals in Graz</h2>',
      'Helmut List Halle',
      'FACK JU GÖHTE',
    ]),
    assertPage("musical/der-kleine-lord", [
      `<h1>${escapeHtml(derKleineLord.title)}</h1>`,
      'data-schema-page="musical"',
      'href="/stadt/berlin"',
      'BlueMax Theater am Potsdamer Platz',
      '2026-11-13',
      '2026-12-30',
      'Uwe Kröger',
    ]),
    assertPage("musical/fack-ju-goehte", [
      `<h1>${escapeHtml(fackJuGoehte.title)}</h1>`,
      'aria-label="Musical-Städte"',
      // Ortslinks werden nach Ablauf der vorhandenen Termine bewusst ausgeblendet.
      // Der Buildcheck prüft weiterhin die tatsächlich aktiven Stadtverknüpfungen.
      ...cities.filter((city) => hasActiveTourDateForCity(fackJuGoehte, city.name))
        .map((city) => `href="/stadt/${city.slug}"`),
    ]),
  ]);

  await assertStaticHtmlHasNoBlockedInternalLinks();

  const activeCities = getActiveCities();
  const activeSlugs = new Set(activeCities.map((city) => city.slug));
  const generatedCities = await readdir(resolve(DIST_ROOT, "stadt"));
  if (generatedCities.some((slug) => !activeSlugs.has(slug))) {
    throw new Error("Ausgeblendete Stadtseiten dürfen nicht statisch erzeugt werden");
  }
  for (const filePath of await listHtmlFiles(DIST_ROOT)) {
    const html = await readFile(filePath, "utf8");
    for (const [, slug] of html.matchAll(/href="\/stadt\/([^"/#?]+)"/g)) {
      if (!activeSlugs.has(slug)) throw new Error(`Link zu ausgeblendeter Stadt: ${slug}`);
    }
  }

  for (const city of activeCities) {
    const html = await readFile(resolve(DIST_ROOT, "stadt", city.slug, "index.html"), "utf8");
    const program = getCityProgramOverview(city.name, getActiveMusicalsByCity(city.name));
    const overviewIndex = html.indexOf('data-testid="city-program-overview"');
    const showsIndex = html.indexOf(`<h2>Aktuelle Musicals in ${escapeHtml(city.name)}</h2>`);
    if (program.length > 0) {
      if (overviewIndex < 0 || showsIndex < 0 || overviewIndex >= showsIndex) {
        throw new Error(`${city.slug}: Terminübersicht muss vor den Show-Teasern stehen`);
      }
    } else if (overviewIndex >= 0) {
      throw new Error(`${city.slug}: bei nur einem Termin oder einer Spielstätte darf kein Zusatzkasten erscheinen`);
    }
    if (/<h2>[^<]*planen<\/h2>|city-guide-heading/.test(html)) {
      throw new Error(`${city.slug}: entfernte Planungssequenz darf nicht im statischen HTML verbleiben`);
    }
    if (html.includes('data-testid="travelcircus-offer-box"') !== (city.slug === "hamburg")) {
      throw new Error(`${city.slug}: Stadt-Reisebox ist ausschließlich für Hamburg freigegeben`);
    }
  }

  console.log("Static SEO output assertions passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
