/**
 * Design: Theatrical Noir – Art Deco trifft Film Noir
 * Zentrale Datendatei für alle Musical-Produktionen, Anbieter und Tourneestädte
 * AWIN Merchant 11388 = Eventim (Deeplink-Format)
 */
import type { ExperienceCategoryId } from "./experience-categories";

export interface MusicalTourDate {
  city: string;
  venue: string;
  startDate: string; // Format: "YYYY-MM-DD"
  endDate?: string; // Format: "YYYY-MM-DD" (optional – wenn nicht gesetzt, kein Enddatum anzeigen)
  premiereDate?: string; // Format: "YYYY-MM-DD" (optional – Premiere-Datum für Icon-Anzeige in der Box)
  eventimUrl: string;
  oeticketUrl?: string;
  badge?: string; // z.B. "5 Wochen Gastspiel"
  displayLabel?: string; // Optionaler Anzeigetext statt Datum, z.B. "Spielzeit 2026/2027"
  confirmationPending?: boolean; // Bestandsdatum ohne aktuelle Bestätigung; kein bestätigtes Event-Schema.
  bookingAvailable?: boolean; // false: bestätigtes Gastspiel, dessen Vorverkauf noch nicht gestartet ist.
  priceFrom?: string; // Optionaler belegter Ab-Preis dieses Gastspiels statt des allgemeinen Showpreises.
}

export interface MusicalSeasonAnnouncement {
  city: string;
  venue: string;
  startDate: string;
  premiereDate?: string;
  displayLabel: string;
  note: string;
  campaignGroupId: string; // Nur das freigegebene Banner; kein erfundener Text-CTA.
}

export interface MusicalQuote {
  text: string;
  source: string; // z.B. "Die Welt", "Der Spiegel"
}

export interface MusicalGalleryImage {
  url: string;
  alt: string;
}

export interface MusicalShowFact {
  label: string;
  value: string;
}

export interface MusicalFAQ {
  question: string;
  answer: string;
}

export interface MusicalSale {
  label: string;
  discount: string;
  note?: string;
  validFrom?: string; // Format: "YYYY-MM-DD"; ohne Datum ist der Sale sofort aktiv
  validUntil?: string; // Format: "YYYY-MM-DD"; ohne Datum bleibt der Sale aktiv
}

export interface Musical {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  provider: string;
  category: "ensuite" | "fester-standort" | "tournee" | "kinder"; // Legacy, wird durch categories ersetzt
  categories?: Array<"fester-standort" | "tournee" | "erwachsene" | "familie" | "kinder">;
  experienceCategory?: ExperienceCategoryId;
  additionalExperienceCategories?: ExperienceCategoryId[]; // Zusätzliche redaktionelle Filterzuordnungen
  city?: string;
  cities?: string[];
  headerCities?: string[]; // Die wichtigsten Städte für die Header-Anzeige (z.B. die 10 größten)
  venue?: string;
  venuePerCity?: Record<string, string>; // Venue-Name pro Stadt, z.B. { "Hamburg": "Theater am Großmarkt", "Köln": "Musical Dome Köln" }
  description: string;
  detailHeadline?: string; // Headline auf der Detail-Seite (z.B. "DER GRAF KEHRT ZURÜCK")
  detailDescription?: string; // Ausführliche Beschreibung auf der Detail-Seite
  image: string;
  homepageArtworkImage?: string; // Optionales offizielles Artwork ausschließlich für die Startseitenkarte
  homepageArtworkObjectPosition?: string; // Sichere Bildposition für vollflächige Startseiten-Artworks
  heroImage?: string; // Alternatives Hero-Bild für die Detailseite (z.B. Galerie-Bild statt Teaser)
  heroImageAlt?: string; // Konkrete Szenenbeschreibung und bestätigter Bildnachweis
  heroImageFit?: "contain"; // Vollständiges Pressefoto ohne abgeschnittene Darsteller
  mobileHeroBelowHeader?: boolean; // Verhindert, dass wichtige Bildbereiche unter dem mobilen Fix-Header verschwinden
  keyvisual?: string; // Quadratisches Bild für Detail-Seite
  keyvisualLandscape?: boolean; // Querformat-Keyvisual vollständig statt beschnitten darstellen
  keyvisualLink?: string; // Optionaler eigener Link für das Keyvisual (überschreibt den Standard-Ticket-Link)
  ticketCtaUrl?: string; // Optionaler eigener Link für den roten "Tickets sichern"-Button
  ticketUrlsByCity?: Record<string, string>; // Freigegebene Textlinks für Produktionen mit mehreren Spielorten
  defaultTicketCity?: string; // Vorausgewählter Spielort für die stadtbezogenen Ticket-CTAs
  awinHeroUrl?: string; // Awin-Link für den Gold-Ghost-Button oben (mit clickref=...-hero)
  awinStickyUrl?: string; // Awin-Link für den Sticky-Footer-Button (mit clickref=...-sticky)
  awinBoxUrl?: string; // Awin-Link für den roten CTA-Kasten (mit clickref=...-box)
  priceFrom?: string; // Mindestpreis z.B. "40,40"
  youtubeTrailerId?: string; // YouTube Video ID (z.B. "dQw4w9WgXcQ")
  eventimUrl: string;
  featured?: boolean;
  tags: string[];
  sale?: MusicalSale; // Optionaler Angebots-Störer auf Teaser-Karten
  // Neue Felder für Detail-Seite
  tourDates?: MusicalTourDate[];
  seasonAnnouncements?: MusicalSeasonAnnouncement[]; // Neue Spielzeiten mit eigenem Banner, solange ein Textlink noch fehlt.
  quotes?: MusicalQuote[];
  gallery?: MusicalGalleryImage[];
  galleryPreserveAspectRatio?: boolean; // Neue Pressefotos in ihrem vollständigen Originalformat zeigen
  galleryNotice?: string; // Sichtbarer Hinweis zur abgebildeten Produktion, etwa bei UK-Tourfotos.
  inlineDetailImage?: MusicalGalleryImage; // Einzelnes Pressefoto innerhalb des oberen Fließtexts
  inlineDetailImageAfterParagraphIndex?: number; // 0-basiert nach welchem Beschreibungsabsatz es erscheint
  showFacts?: MusicalShowFact[];
  storyHeadline?: string; // Headline für Story-Bereich
  storyText?: string; // Story-Text für Detail-Seite
  faqItems?: MusicalFAQ[];
  uspItems?: Array<{ icon: string; title: string; text: string }>;
  seoTitle?: string; // Individueller <title> für die Detailseite
  seoDescription?: string; // Individuelle <meta description> für die Detailseite
}

export interface City {
  slug: string;
  name: string;
  image: string;
  description: string;
  musicalCount: number;
  hotelSearchUrl: string;
}

export interface Provider {
  name: string;
  slug: string;
  description: string;
  website: string;
  logo?: string; // Logo URL
}

// AWIN Deeplink-Funktion: Merchant ID 11388 (Eventim)
// Format: https://www.awin1.com/cread.php?awinmid=11388&awinaffid=YOUR_ID&ued=ENCODED_URL
// Hinweis: Publisher-ID muss nach AWIN-Registrierung eingesetzt werden
export const AWIN_MERCHANT_ID = "11388";
export const AWIN_PUBLISHER_ID = "2865727"; // Awin Publisher-ID
export const AWIN_OETICKET_MERCHANT_ID = "13859"; // Nutzerfreigabe 22.12.2026: sieben bestehende Oeticket-Termine

// Offizielle Stage-Show-Landingpages für die als zusätzliche Information
// anklickbaren Keyvisuals. Aus den zuvor gelieferten TradeDoubler-Snippets
// abgeleitet; externe JavaScript- und document.write-Snippets werden nie ausgeführt.
export const KOENIG_DER_LOEWEN_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149398";
export const MJ_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149402";
export const ZIZ_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149410";
export const TINA_STAGE_SHOW_PAGE_URL = "https://visit.stage-entertainment.de/click?p=394206&a=3492604&g=26204074";
export const UND_JULIA_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149394";
export const TARZAN_STAGE_SHOW_PAGE_URL = "https://visit.stage-entertainment.de/click?p=394206&a=3492604&g=26149408";
export const PRADA_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149414";
export const EISKOENIGIN_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149418";
export const TANZ_DER_VAMPIRE_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149426";
export const WIR_SIND_AM_LEBEN_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149434";
export const SALON_ROSIE_STAGE_SHOW_PAGE_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149438";

// Direkte Stage-Shop-Deeplinks für sichtbare Ticket-CTAs, Angebote und Termine.
// MJ, KDL, ZIZ, Tarzan, TINA, Der Teufel trägt Prada, Tanz der Vampire, & JULIA, Salon Rosie, Eiskönigin und Wir sind am Leben sind die bewusst freigegebenen Ausnahmen: Auch ihre Textlinks
// führen über die bereitgestellten, getrackten Stage-Produktseiten.
export const MJ_STAGE_TEXT_LINK_URL = MJ_STAGE_SHOW_PAGE_URL;
export const EISKOENIGIN_STAGE_TEXT_LINK_URL = EISKOENIGIN_STAGE_SHOW_PAGE_URL;
export const KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL = KOENIG_DER_LOEWEN_STAGE_SHOW_PAGE_URL;
export const ZIZ_STAGE_TEXT_LINK_URL = ZIZ_STAGE_SHOW_PAGE_URL;
export const TINA_STAGE_TEXT_LINK_URL = TINA_STAGE_SHOW_PAGE_URL;
export const UND_JULIA_STAGE_TEXT_LINK_URL = UND_JULIA_STAGE_SHOW_PAGE_URL;
export const TARZAN_STAGE_TEXT_LINK_URL = TARZAN_STAGE_SHOW_PAGE_URL;
export const PRADA_STAGE_TEXT_LINK_URL = PRADA_STAGE_SHOW_PAGE_URL;
export const TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL = TANZ_DER_VAMPIRE_STAGE_SHOW_PAGE_URL;
export const WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL = WIR_SIND_AM_LEBEN_STAGE_SHOW_PAGE_URL;
export const SALON_ROSIE_STAGE_TEXT_LINK_URL = SALON_ROSIE_STAGE_SHOW_PAGE_URL;

// Vom Projektinhaber am 22.11.2026 ausdrücklich freigegebene WBT-Textproduktseiten.
// Keine Banner-g-IDs oder nicht bestätigte weitere Städte als Textlink verwenden.
export const WBT_STAGE_BERLIN_TEXT_LINK_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26149442";
export const WBT_STAGE_HAMBURG_TEXT_LINK_URL = "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26175768";

export const AWIN_TEXT_LINKS = {
  moulinRouge: { gid: "597568", merchantId: "111888", linkId: "4845203" },
  starlightExpress: { gid: "508544", merchantId: "111888", linkId: "3861476" },
  phantomDerOper: { gid: "602812", merchantId: "111888", linkId: "4890799" },
  gloecknerTourDates: {
    "München": { gid: "614926", merchantId: "111888", linkId: "4890803" },
    "Düsseldorf": { gid: "614926", merchantId: "111888", linkId: "4890804" },
    "Frankfurt": { gid: "614926", merchantId: "111888", linkId: "4890805" },
    "Leipzig": { gid: "614926", merchantId: "111888", linkId: "4890806" },
    "Bremen": { gid: "614926", merchantId: "111888", linkId: "4890807" },
    "Duisburg": { gid: "614926", merchantId: "111888", linkId: "4890808" },
    "Berlin": { gid: "614926", merchantId: "111888", linkId: "4890809" },
  },
  fackJuGoehte: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "4568988" },
  derKleineLord: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "3666159" },
  schoeneUndDasBiest: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "3737237" },
  dracula: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "3889201" },
  burlesque: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "3694861" },
  titanic: { gid: "492097", merchantId: AWIN_MERCHANT_ID, linkId: "3910536" },
} as const;

// Von ATG bereitgestellt; erst verwenden, wenn Romeo & Julia mit bestätigten Terminen angelegt wird.
export const ATG_PENDING_TOUR_TEXT_LINK_IDS = {
  "romeo-und-julia": {
    "München": "4890800",
    "Düsseldorf": "4890801",
    "Frankfurt": "4890802",
  },
} as const;

const DIRECT_AFFILIATE_HOSTS = new Set([
  "www.awin1.com",
  "visit.stage-entertainment.de",
  "clk.tradedoubler.com",
]);

export function createAwinLink(destinationUrl: string): string {
  try {
    if (DIRECT_AFFILIATE_HOSTS.has(new URL(destinationUrl).hostname.toLocaleLowerCase("en"))) {
      return destinationUrl;
    }
  } catch {
    // Existing editorial URLs continue through the standard affiliate wrapper.
  }

  const encodedUrl = encodeURIComponent(destinationUrl);
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_MERCHANT_ID}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodedUrl}`;
}

export function createAwinTextLink(
  creative: { gid: string; merchantId: string; linkId: string },
  clickRef: string
): string {
  return `https://www.awin1.com/awclick.php?gid=${creative.gid}&mid=${creative.merchantId}&awinaffid=${AWIN_PUBLISHER_ID}&linkid=${creative.linkId}&clickref=${encodeURIComponent(clickRef)}`;
}

/** Eigene Oeticket-Deeplinks: bestehende Show-/Stadtziele statt allgemeiner Startseite. */
export function createOeticketAwinLink(destinationUrl: string, clickRef: string): string {
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_OETICKET_MERCHANT_ID}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent(destinationUrl)}&clickref=${encodeURIComponent(clickRef)}`;
}

export const providers: Provider[] = [
  {
    name: "Stage Entertainment",
    slug: "stage-entertainment",
    description: "Europas führender Musical-Produzent mit festen Spielstätten in Hamburg, Stuttgart und Berlin.",
    website: "https://www.stage-entertainment.de",
    logo: "https://www.stage-entertainment.de/assets/logo.png",
  },
  {
    name: "ShowSlot",
    slug: "showslot",
    description: "Produzent und Veranstalter von Tournee-Musicals und Shows in Deutschland, Österreich und der Schweiz.",
    website: "https://showslot.com",
    logo: "https://showslot.com/assets/logo.png",
  },
  {
    name: "Limelight Live Entertainment",
    slug: "limelight",
    description: "Produzent und Veranstalter von Musical- und Showformaten auf großer Tournee.",
    website: "https://limelight-live.de",
    logo: "https://limelight-live.de/assets/logo.png",
  },
  {
    name: "ATG Entertainment",
    slug: "atg",
    description: "Internationaler Live-Entertainment-Konzern mit Theatern in Europa und den USA.",
    website: "https://atgentertainment.de",
    logo: "https://atgentertainment.de/assets/logo.png",
  },
  {
    name: "Semmel Concerts",
    slug: "semmel-concerts",
    description: "Einer der größten deutschen Konzert- und Showveranstalter mit Musical-Events.",
    website: "https://semmel.de",
    logo: "https://semmel.de/assets/logo.png",
  },
  {
    name: "Theater Liberi",
    slug: "theater-liberi",
    description: "Spezialist für hochwertige Familien-Musicals auf Deutschlandtournee.",
    website: "https://theater-liberi.de",
    logo: "https://theater-liberi.de/assets/logo.png",
  },
  {
    name: "Schmidts Tivoli",
    slug: "schmidts-tivoli",
    description: "Legendäre Spielstätte in Hamburg mit Musicals, Shows und Revuen.",
    website: "https://www.schmidts-tivoli.de",
    logo: "https://www.schmidts-tivoli.de/assets/logo.png",
  },
  {
    name: "Trinity Concerts",
    slug: "trinity-concerts",
    description: "Spezialist für große Musical-Tournéen und Klassiker-Produktionen in Deutschland und Europa.",
    website: "https://www.trinityconcerts.de",
    logo: "https://www.trinityconcerts.de/assets/logo.png",
  },
  {
    name: "ATG Touring",
    slug: "atg-touring",
    description: "Tourneesparte der ATG Entertainment mit modernen Musical-Produktionen.",
    website: "https://atgentertainment.de",
    logo: "https://atgentertainment.de/assets/logo.png",
  },
];

export const musicals: Musical[] = [
  {
    id: "titanic",
    slug: "titanic",
    title: "TITANIC – DIE LETZTE NACHT",
    subtitle: "Das Musical",
    provider: "ShowSlot",
    experienceCategory: "besondere-geschichten",
    category: "tournee",
    categories: ["tournee", "erwachsene"],
    cities: ["Berlin", "Wien", "Frankfurt", "Köln", "Bremen", "Dresden", "Duisburg", "Hannover", "Bochum", "Hamburg", "Düsseldorf", "Nürnberg", "Kiel"],
    headerCities: ["Berlin", "Hamburg", "Wien", "Köln"],
    description: "New York nach dem Untergang der Titanic: Angehörige warten auf Antworten, Überlebende ringen mit ihren Erinnerungen. TITANIC – Die letzte Nacht erzählt eine neue Geschichte von Liebe, Schuld und der Suche nach Wahrheit. Die deutschsprachige Weltpremiere geht 2028 mit Musik von Marian Lux auf Tour durch Deutschland und Österreich.",
    detailHeadline: "WAS BLEIBT, WENN EINE WELT UNTERGEHT?",
    detailDescription: "Die Titanic ist gesunken – doch für die Menschen an Land beginnt das Warten erst. In New York kehren Überlebende zurück, während Angehörige nach ihren Liebsten suchen und die Frage nach der Verantwortung immer drängender wird. TITANIC – DIE LETZTE NACHT blickt auf die Tage nach der Katastrophe und führt in Rückblenden an Bord des Ozeanriesen.\n\n**Eine neue Perspektive auf die letzte Nacht**\n\nIm Mittelpunkt steht Anne, die auf ihren Verlobten Aaron wartet. Als Tom mit der CARPATHIA allein zurückkehrt und über das Geschehene schweigt, macht sie sich auf die Suche nach der Wahrheit. Ihre Spur führt von Pier 54 über die White Star Line bis zu den Anhörungen des amerikanischen Senats im New Yorker Waldorf Astoria.\n\n**Ein neuer Soundtrack für große Gefühle**\n\nMarian Lux komponiert die Musik, Dominik Hafner schreibt das Buch und Hans Rose die Liedtexte. Leonie Webb begleitet das Creative Development. Alle Songs und Dialoge werden auf Deutsch gespielt; ein aufwendiges Bühnenbild begleitet die Geschichte.\n\n**Weltpremiere und Tour 2028**\n\nDie Tour beginnt am 14. Januar 2028 im Berliner BlueMax Theater und führt bis Anfang Mai durch dreizehn Städte in Deutschland und Österreich. Die aufgeführten Zeiträume sind Gastspielblöcke mit ausgewählten Vorstellungen, keine tägliche Spielzusage.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/titanic-2026-12-22/titanic-keyvisual-landscape.webp",
    homepageArtworkImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/titanic-2026-12-22/titanic-keyvisual-square.webp",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/titanic-2026-12-22/titanic-keyvisual-landscape.webp",
    heroImageAlt: "TITANIC – Die letzte Nacht: offizielles Keyvisual mit Schiff vor dunkelblauem Sternenhimmel",
    heroImageFit: "contain",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/titanic-2026-12-22/titanic-keyvisual-landscape.webp",
    keyvisualLandscape: true,
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.titanic, "titanic-keyvisual"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.titanic, "titanic-ticket"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.titanic, "titanic-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.titanic, "titanic-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.titanic, "titanic-box"),
    priceFrom: "39,99",
    featured: false,
    tags: ["Tournee", "Drama", "Weltpremiere"],
    tourDates: [
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2028-01-14", endDate: "2028-02-06", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?calendarview=1&cityname=berlin")}&clickref=titanic-berlin-dates`, priceFrom: "59,99" },
      { city: "Wien", venue: "MuseumsQuartier Halle E", startDate: "2028-02-18", endDate: "2028-02-20", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/titanic-die-letzte-nacht-das-musical/?cityname=wien", "titanic-wien-dates"), priceFrom: "39,99" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2028-02-25", endDate: "2028-02-27", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=frankfurt")}&clickref=titanic-frankfurt-dates`, priceFrom: "39,99" },
      { city: "Köln", venue: "Motorworld", startDate: "2028-03-03", endDate: "2028-03-05", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=k%C3%B6ln")}&clickref=titanic-koeln-dates`, priceFrom: "59,99" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2028-03-10", endDate: "2028-03-12", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=bremen")}&clickref=titanic-bremen-dates`, priceFrom: "49,99" },
      { city: "Dresden", venue: "MESSE DRESDEN, HALLE 1", startDate: "2028-03-14", endDate: "2028-03-15", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=dresden")}&clickref=titanic-dresden-dates`, priceFrom: "39,99" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2028-03-17", endDate: "2028-03-19", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=duisburg")}&clickref=titanic-duisburg-dates`, priceFrom: "39,99" },
      { city: "Hannover", venue: "Swiss Life Hall", startDate: "2028-03-26", endDate: "2028-03-27", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=hannover")}&clickref=titanic-hannover-dates`, priceFrom: "39,99" },
      { city: "Bochum", venue: "RuhrCongress Bochum", startDate: "2028-04-04", endDate: "2028-04-05", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=bochum")}&clickref=titanic-bochum-dates`, priceFrom: "39,99" },
      { city: "Hamburg", venue: "Sporthalle Hamburg", startDate: "2028-04-07", endDate: "2028-04-08", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=hamburg")}&clickref=titanic-hamburg-dates`, priceFrom: "39,99" },
      { city: "Düsseldorf", venue: "Capitol Theater", startDate: "2028-04-15", endDate: "2028-04-17", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=d%C3%BCsseldorf")}&clickref=titanic-duesseldorf-dates`, priceFrom: "39,99" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2028-04-21", endDate: "2028-04-23", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=n%C3%BCrnberg")}&clickref=titanic-nuernberg-dates`, priceFrom: "39,99" },
      { city: "Kiel", venue: "MERKUR Ostseehalle", startDate: "2028-05-04", endDate: "2028-05-05", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/titanic-die-letzte-nacht-das-musical/?cityname=kiel")}&clickref=titanic-kiel-dates`, priceFrom: "39,99" },
    ],
    showFacts: [{"label": "Auf Tour", "value": "Januar bis Mai 2028 · Deutschland und Österreich"}, {"label": "Showdauer", "value": "Ca. 2 Stunden 30 Minuten inklusive einer Pause"}, {"label": "Sprache", "value": "Songs und Dialoge auf Deutsch"}, {"label": "Altersempfehlung", "value": "Ab 6 Jahren; kein Einlass unter 3 Jahren"}, {"label": "Musik", "value": "Marian Lux"}, {"label": "Buch und Liedtexte", "value": "Dominik Hafner · Hans Rose"}],
    storyHeadline: "AUF DER SUCHE NACH DER WAHRHEIT",
    storyText: "April 1912: Anne wartet in New York auf ihren Verlobten Aaron. Als die Nachricht vom Untergang der Titanic die Stadt erreicht, wird Hoffnung zur Ungewissheit. Tom kehrt mit der CARPATHIA allein zurück – und schweigt.\n\nAnne folgt den Spuren der Katastrophe von den wartenden Menschen an Pier 54 bis in die Anhörungen im Waldorf Astoria. Während sich die Stadt zwischen Trauer, Wut und Schuldzuweisungen verliert, sucht sie nach Aarons Schicksal und einem Weg zu Tom.",
    uspItems: [{"icon": "Sparkles", "title": "Eine neue Weltpremiere", "text": "Eine eigene Musicalgeschichte über die Tage nach dem Untergang"}, {"icon": "Music", "title": "Musik von Marian Lux", "text": "Ein neuer Soundtrack mit deutschen Songs und Dialogen"}, {"icon": "Heart", "title": "Liebe und Verantwortung", "text": "Anne sucht zwischen Hoffnung, Schweigen und Schuld nach der Wahrheit"}, {"icon": "MapPin", "title": "Dreizehn Tourstädte", "text": "Von Berlin bis Kiel, mit einem Gastspiel in Wien"}],
    faqItems: [{"question": "Wann und wo spielt TITANIC – Die letzte Nacht?", "answer": "Die Tour 2028 beginnt am 14. Januar im BlueMax Theater in Berlin und führt bis 5. Mai durch dreizehn Städte in Deutschland und Österreich. Alle bestätigten Gastspielblöcke stehen unter Spielorte & Termine; gespielt wird an ausgewählten Tagen, nicht täglich."}, {"question": "Wie lange dauert die Vorstellung?", "answer": "ShowSlot nennt ungefähr zweieinhalb Stunden einschließlich einer Pause."}, {"question": "In welcher Sprache wird gespielt?", "answer": "Alle Songs und Dialoge des Musicals sind auf Deutsch."}, {"question": "Ab welchem Alter wird das Musical empfohlen?", "answer": "Die Altersempfehlung liegt bei sechs Jahren. Kinder unter drei Jahren erhalten laut Veranstalter keinen Einlass."}, {"question": "Wer hat das Musical geschrieben?", "answer": "Die Musik stammt von Marian Lux, das Buch von Dominik Hafner und die Liedtexte von Hans Rose. Leonie Webb ist für das Creative Development genannt."}, {"question": "Was kosten die Tickets?", "answer": "Offiziell werden Tickets ab 39,99 Euro angeboten, in Bremen ab 49,99 Euro sowie in Berlin und Köln ab 59,99 Euro. Preise hängen von Spielort, Vorstellung und Kategorie ab; gegebenenfalls kommen Gebühren hinzu."}],
    seoTitle: "Titanic – Die letzte Nacht: Musical-Tour 2028 | We Love Musicals",
    seoDescription: "TITANIC – Die letzte Nacht: neues deutschsprachiges Musical mit Musik von Marian Lux. Tour 2028 in 13 Städten, Termine und Tickets ab 39,99 €.",
  },
  {
    id: "burlesque",
    youtubeTrailerId: "N8YANNLQwAM",
    slug: "burlesque",
    title: "BURLESQUE",
    subtitle: "Das Musical",
    provider: "ShowSlot",
    experienceCategory: "pop-rock-filmhits",
    additionalExperienceCategories: ["blockbuster-spektakel"],
    category: "tournee",
    categories: ["tournee", "erwachsene"],
    cities: ["Berlin", "München", "Wien", "Duisburg", "Bremen", "Frankfurt"],
    headerCities: ["Berlin", "München", "Wien", "Frankfurt"],
    description: "Glamour, große Stimmen und der Mut, den eigenen Weg zu gehen: BURLESQUE – Das Musical bringt den Kultfilm ab Herbst 2028 als deutschsprachige Neuinszenierung auf Tour. Christina Aguilera begleitet die Produktion als Executive Producerin. Die Filmhits erklingen im englischen Original.",
    detailHeadline: "GLAMOUR, SEHNSUCHT UND DEINE EIGENE STIMME",
    detailDescription: "Willkommen in der Burlesque Lounge: Hier treffen große Träume auf eine Bühne voller Glanz. BURLESQUE – DAS MUSICAL erzählt von Ali Rose, die ihre Stimme entdeckt und für ein Leben nach ihren eigenen Vorstellungen kämpft. Ab Herbst 2028 kommt die Neuinszenierung nach Deutschland und Österreich.\n\n**Filmhits und neue Songs**\n\nMit „Show Me How You Burlesque“, „Express“ und „You Haven’t Seen the Last of Me“ kehren die großen Songs des Films zurück. Dazu kommen neue Songs von Todrick Hall und Jess Folley. Gespielt wird auf Deutsch, die Filmhits bleiben im englischen Original.\n\n**Christina Aguilera als Executive Producerin**\n\nChristina Aguilera begleitet das Musical hinter den Kulissen als Executive Producerin. Ein Bühnenauftritt von ihr ist nicht angekündigt; die Besetzung der deutschsprachigen Tour wird gesondert bekanntgegeben. Das Buch stammt von Steven Antin, die deutsche Übersetzung von Katharina Carl und Dominik Hafner.\n\n**Sechs Städte, ein Club voller Träume**\n\nDie bestätigten Gastspiele führen 2028 nach Berlin, München, Wien, Duisburg, Bremen und Frankfurt. München ist für den 4. bis 15. Oktober im Deutschen Theater angekündigt; der Vorverkauf beginnt dort laut Veranstalter erst im Frühjahr 2027. Die genannten Zeiträume sind Gastspiele mit ausgewählten Vorstellungen, keine tägliche Spielzusage.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-keyvisual-landscape.webp",
    homepageArtworkImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-keyvisual-square.webp",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top01.webp",
    heroImageAlt: "BURLESQUE – Ensemble vor dem goldenen BURLESQUE-Schriftzug, UK-Tour 2026; beispielhafte Darstellung",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-keyvisual-landscape.webp",
    keyvisualLandscape: true,
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-keyvisual"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-ticket"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-box"),
    priceFrom: "39,99",
    featured: true,
    tags: ["Tournee", "Erwachsene", "Filmhits"],
    tourDates: [
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2028-09-08", endDate: "2028-10-01", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/burlesque-das-musical/?cityname=berlin")}&clickref=burlesque-berlin-dates`, priceFrom: "59,99" },
      { city: "München", venue: "Deutsches Theater", startDate: "2028-10-04", endDate: "2028-10-15", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.burlesque, "burlesque-muenchen-dates"), bookingAvailable: false, displayLabel: "04.10.2028 – 15.10.2028 · Vorverkauf ab Frühjahr 2027" },
      { city: "Wien", venue: "MuseumsQuartier Halle E", startDate: "2028-10-27", endDate: "2028-10-29", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/noapp/event/burlesque-das-musical-museumsquartier-wien-22402374/", "burlesque-wien-dates"), priceFrom: "39,99" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2028-11-03", endDate: "2028-11-05", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/burlesque-das-musical/?cityname=duisburg")}&clickref=burlesque-duisburg-dates`, priceFrom: "39,99" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2028-11-23", endDate: "2028-11-25", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/burlesque-das-musical/?cityname=bremen")}&clickref=burlesque-bremen-dates`, priceFrom: "39,99" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2028-12-01", endDate: "2028-12-03", eventimUrl: `${createAwinLink("https://www.eventim.de/artist/burlesque-das-musical/?cityname=frankfurt")}&clickref=burlesque-frankfurt-dates`, priceFrom: "39,99" },
    ],
    galleryNotice: "Fotos der UK-Tour 2026. Beispielhafte Darstellung: Bühnenbild, Kostüme, Ausstattung und Besetzung der deutschsprachigen Neuproduktion 2028 werden von den gezeigten Aufnahmen abweichen. Änderungen vorbehalten.",
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top01.webp", alt: "BURLESQUE – Ensemble vor dem goldenen BURLESQUE-Schriftzug, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top02.webp", alt: "BURLESQUE – Ensemble in der Burlesque Lounge, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top04.webp", alt: "BURLESQUE – Sängerin auf einem Podest, umgeben vom Ensemble, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top05.webp", alt: "BURLESQUE – Tanzensemble in roten Kostümen, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top07.webp", alt: "BURLESQUE – Zwei Darstellende im Duett, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top08.webp", alt: "BURLESQUE – Ensemble in pink-blauer Lichtstimmung, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top11.webp", alt: "BURLESQUE – Porträt einer Darstellerin in Corsage, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top12.webp", alt: "BURLESQUE – Darstellerin mit weiß-goldenem Federfächer, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top13.webp", alt: "BURLESQUE – Solist im blauen Bühnenlicht, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top16.webp", alt: "BURLESQUE – Männerensemble in einer Bühnenszene, UK-Tour 2026" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/burlesque-2026-12-21/burlesque-uk-tour-top18.webp", alt: "BURLESQUE – Tanzensemble vor der BURLESQUE-Lichtwand, UK-Tour 2026" },
    ],
    showFacts: [
      { label: "Auf Tour", value: "Ab Herbst 2028 · Deutschland und Österreich" },
      { label: "Showdauer", value: "Ca. 2 Stunden 30 Minuten inklusive einer Pause" },
      { label: "Sprache", value: "Deutsch; Filmhits im englischen Original" },
      { label: "Altersempfehlung", value: "Ab 12 Jahren; kein Einlass unter 3 Jahren" },
      { label: "Executive Producerin", value: "Christina Aguilera" },
      { label: "Buch", value: "Steven Antin" },
    ],
    storyHeadline: "FINDE DEINE STIMME",
    storyText: "Ali Rose lässt Iowa hinter sich und reist nach New York, um ihre Mutter zu finden. Ihre Spur führt sie in die Burlesque Lounge von Tess – einen Club, dessen Zukunft auf dem Spiel steht. Als Kellnerin taucht Ali in eine Welt aus Außenseitern, Träumern und großen Gefühlen ein.\n\nZwischen Scheinwerfern und persönlichen Rückschlägen entdeckt sie ihre eigene Stimme und eine neue Familie. Doch während sie um den Club kämpft, kommt sie auch dem Geheimnis ihrer Herkunft immer näher.",
    uspItems: [
      { icon: "Music", title: "Die großen Filmhits", text: "Express, Show Me How You Burlesque und weitere Songs im englischen Original" },
      { icon: "Sparkles", title: "Eine neue Inszenierung", text: "Deutschsprachige Produktion mit neuen Songs von Todrick Hall und Jess Folley" },
      { icon: "Heart", title: "Mut zum eigenen Weg", text: "Alis Geschichte zwischen Sehnsucht, Freundschaft und einer Stimme, die gehört werden will" },
      { icon: "MapPin", title: "Tour 2028", text: "Sechs bestätigte Gastspiele in Deutschland und Österreich" },
    ],
    faqItems: [
      { question: "Wo und wann ist BURLESQUE – Das Musical zu sehen?", answer: "Ab 8. September 2028 in Berlin, anschließend in München, Wien, Duisburg, Bremen und Frankfurt. Die genauen Gastspielzeiträume stehen unter Spielorte & Termine. Es wird an ausgewählten Tagen gespielt, nicht täglich." },
      { question: "Wann startet der Vorverkauf für München?", answer: "Für das Gastspiel vom 4. bis 15. Oktober 2028 im Deutschen Theater beginnt der Vorverkauf laut Pressemitteilung im Frühjahr 2027. Ein genauer Starttag ist noch nicht genannt." },
      { question: "In welcher Sprache wird gespielt?", answer: "Das Musical wird auf Deutsch gespielt. Die großen Hits des Films erklingen im englischen Original." },
      { question: "Wie lange dauert die Vorstellung?", answer: "ShowSlot nennt ungefähr zweieinhalb Stunden inklusive einer Pause." },
      { question: "Ab welchem Alter wird die Show empfohlen?", answer: "Die Altersempfehlung liegt bei zwölf Jahren. Kinder unter drei Jahren erhalten laut Veranstalter keinen Einlass." },
      { question: "Steht Christina Aguilera selbst auf der Bühne?", answer: "Christina Aguilera ist Executive Producerin. Ein Bühnenauftritt von ihr ist nicht angekündigt. Die Besetzung der deutschsprachigen Neuproduktion wird gesondert bekanntgegeben." },
      { question: "Zeigen die Galeriefotos die neue Tourbesetzung?", answer: "Nein. Die Fotos stammen von der UK-Tour 2026 und zeigen beispielhaft die Bühnenwelt. Bühnenbild, Kostüme, Ausstattung und Besetzung der deutschsprachigen Neuproduktion 2028 werden davon abweichen. Änderungen vorbehalten." },
      { question: "Was kosten die Tickets?", answer: "Laut ShowSlot gibt es Tickets ab 39,99 Euro, in Berlin ab 59,99 Euro. Die Preise hängen von Spielort, Vorstellung und Kategorie ab. Für München ist noch kein Preis veröffentlicht." },
    ],
    seoTitle: "Burlesque – Das Musical: Tour 2028 | We Love Musicals",
    seoDescription: "BURLESQUE – Das Musical: Tour 2028 in Berlin, München, Wien, Duisburg, Bremen und Frankfurt. Termine, Bilder der UK-Tour und Ticketinfos ab 39,99 €.",
  },
  {
    id: "weihnachten-mit-bibi-tina",
    slug: "weihnachten-mit-bibi-tina",
    title: "WEIHNACHTEN MIT BIBI & TINA",
    subtitle: "Das Musical",
    provider: "Stage Entertainment",
    priceFrom: "12,50",
    category: "kinder",
    categories: ["fester-standort", "familie", "kinder"],
    experienceCategory: "weihnachten",
    additionalExperienceCategories: ["familie-maerchen-magie"],
    cities: ["Berlin", "Hamburg"],
    venuePerCity: {
      Berlin: "Stage Theater des Westens",
      Hamburg: "Stage Operettenhaus",
    },
    description: "Bibi Blocksberg und Tina Martin erleben ein winterliches Abenteuer auf dem Martinshof. Das Familienmusical spielt zur Weihnachtszeit 2026 in Berlin und Hamburg – mit bekannten Bibi-&-Tina-Songs und Weihnachtsliedern.",
    detailHeadline: "HEX-HEX! WEIHNACHTSZAUBER AUF DEM MARTINSHOF",
    detailDescription: "Bibi Blocksberg und Tina Martin bringen ihre Freundschaft zur Weihnachtszeit auf die Bühne: Auf dem winterlichen Martinshof geraten die beiden in ein neues Abenteuer. Mut, Zusammenhalt und Bibis Hexenkraft helfen ihnen dabei, die Herausforderungen gemeinsam zu meistern.\n\n**Bekannte Hits und festliche Musik**\n\nDie Show verbindet Songs aus der Welt von Bibi & Tina mit Weihnachtsliedern. Hinter der Musik und der Produktion stehen Peter Plate und Ulf Leo Sommer. Farbenfrohe Kostüme, ein gestaltetes Bühnenbild und eine lebhafte Inszenierung begleiten die erzählte Geschichte – es handelt sich um ein Musical, nicht um ein reines Konzert.\n\n**Ein gemeinsamer Ausflug in der Weihnachtszeit**\n\n2026 kehrt Weihnachten mit Bibi & Tina ins Berliner Stage Theater des Westens zurück und ist erstmals auch im Hamburger Stage Operettenhaus zu sehen. Die Berliner Spielzeit läuft vom 14. November 2026 bis 3. Januar 2027, die Hamburger vom 21. November 2026 bis 3. Januar 2027. An ausgewählten Spieltagen gibt es mehrere Vorstellungen; nicht an jedem Tag wird gespielt.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/YqlpbjvubQJLnLqO.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/YqlpbjvubQJLnLqO.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/VnOoWhZMdWLXybYP.webp",
    mobileHeroBelowHeader: true,
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/YqlpbjvubQJLnLqO.webp",
    keyvisualLandscape: true,
    eventimUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    keyvisualLink: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    ticketCtaUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    awinHeroUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    awinStickyUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    awinBoxUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL,
    ticketUrlsByCity: {
      Berlin: WBT_STAGE_BERLIN_TEXT_LINK_URL,
      Hamburg: WBT_STAGE_HAMBURG_TEXT_LINK_URL,
    },
    defaultTicketCity: "Berlin",
    featured: true,
    tags: ["Weihnachten", "Familie", "Kinder"],
    // BF-Rabatt aus dem gelieferten Originalcreative; globales Aktionsende bereits bestätigt.
    // Einstiegspreis 12,50 € vom Projektinhaber am 22.11.2026 freigegeben.
    sale: { label: "BLACK FRIDAY", discount: "BIS 30 %", validUntil: "2026-11-30" },
    tourDates: [
      { city: "Berlin", venue: "Stage Theater des Westens", startDate: "2026-11-14", endDate: "2027-01-03", eventimUrl: WBT_STAGE_BERLIN_TEXT_LINK_URL },
      { city: "Hamburg", venue: "Stage Operettenhaus", startDate: "2026-11-21", endDate: "2027-01-03", eventimUrl: WBT_STAGE_HAMBURG_TEXT_LINK_URL },
    ],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/bBsTfSbBsVAxjgow.webp", alt: "Weihnachten mit Bibi & Tina – Ensemble in der Bühnenküche, © Jörn Hartmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/PEYnYBwtFrCpcLJU.webp", alt: "Weihnachten mit Bibi & Tina – Ensemble auf der Bühne, © Jörn Hartmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/FGAMZthjKvvvRZoK.webp", alt: "Weihnachten mit Bibi & Tina – gemeinsame Backszene, © Jörn Hartmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/VnOoWhZMdWLXybYP.webp", alt: "Weihnachten mit Bibi & Tina – Blick auf die Bühne, © Jörn Hartmann" },
    ],
    showFacts: [
      { label: "Berlin", value: "Stage Theater des Westens · 14.11.2026 – 03.01.2027" },
      { label: "Hamburg", value: "Stage Operettenhaus · 21.11.2026 – 03.01.2027" },
      { label: "Tickets ab", value: "12,50 €" },
      { label: "Showdauer", value: "Laut Stage ca. 70 Minuten, ohne Pause" },
      { label: "Einlassalter", value: "Ab 3 Jahren; kein Einlass unter 3 Jahren" },
      { label: "Musik", value: "Peter Plate und Ulf Leo Sommer" },
      { label: "Veranstalter", value: "Stage Entertainment Produktionsgesellschaft mbH" },
    ],
    storyHeadline: "FREUNDSCHAFT, MUSIK UND EIN WINTERLICHES ABENTEUER",
    storyText: "Bibi und Tina erleben auf dem Martinshof eine winterliche Geschichte voller Abenteuer und Hexerei. Im Mittelpunkt stehen die Freundschaft der beiden Mädchen und ihr Zusammenhalt. Vertraute Lieder und festliche Songs begleiten die Handlung – für einen gemeinsamen Musicalbesuch mit Kindern, Eltern und Großeltern.",
    faqItems: [
      { question: "Wo und wann wird Weihnachten mit Bibi & Tina gespielt?", answer: "In Berlin läuft das Musical vom 14. November 2026 bis 3. Januar 2027 im Stage Theater des Westens. In Hamburg ist es vom 21. November 2026 bis 3. Januar 2027 im Stage Operettenhaus zu sehen. Es wird an ausgewählten Spieltagen gespielt, nicht täglich." },
      { question: "Ab welchem Alter dürfen Kinder die Show besuchen?", answer: "Stage erlaubt den Einlass ab drei Jahren; Kinder unter drei Jahren werden nicht eingelassen. Laut Produktions-FAQ müssen Kinder unter 14 Jahren von einem Erziehungsberechtigten begleitet werden." },
      { question: "Wie lange dauert die Vorstellung und gibt es eine Pause?", answer: "Stage gibt etwa 70 Minuten ohne Pause an. Die Produktionswebsite nennt etwa 65 Minuten, ebenfalls ohne Pause. Plant für die Show ungefähr 70 Minuten ein; die Angaben zur ungefähren Dauer unterscheiden sich leicht." },
      { question: "Ist Weihnachten mit Bibi & Tina ein Konzert oder ein Musical?", answer: "Es ist ein Musical mit einer erzählten Abenteuerhandlung. Bekannte Bibi-&-Tina-Hits und Weihnachtslieder gehören zur Show." },
      { question: "Sind die Vorstellungen bestuhlt?", answer: "Ja. Laut Produktions-FAQ sind alle Vorstellungen vollständig bestuhlt und die Plätze nummeriert." },
      { question: "Dürfen wir eine Sitzerhöhung mitbringen?", answer: "Ja. Die Produktions-FAQ erlaubt handelsübliche Sitzerhöhungen für Kinder." },
      { question: "Wer veranstaltet Weihnachten mit Bibi & Tina?", answer: "Veranstalter ist die Stage Entertainment Produktionsgesellschaft mbH. Für die Produktion zeichnen Peter Plate und Ulf Leo Sommer verantwortlich." },
    ],
    uspItems: [
      { icon: "Users", title: "Gemeinsam mit der Familie", text: "Ein Weihnachtsmusical für Kinder ab drei Jahren und ihre Begleitung" },
      { icon: "Music", title: "Bibi-&-Tina-Hits", text: "Vertraute Songs treffen auf festliche Weihnachtslieder" },
      { icon: "Sparkles", title: "Winterliches Abenteuer", text: "Freundschaft und Hexenkraft auf dem Martinshof" },
      { icon: "MapPin", title: "Berlin und Hamburg", text: "Zwei Stage-Spielstätten in der Weihnachtszeit 2026" },
    ],
    seoTitle: "Weihnachten mit Bibi & Tina 2026/2027 | Berlin & Hamburg",
    seoDescription: "Weihnachten mit Bibi & Tina: Termine in Berlin und Hamburg bis 3. Januar 2027. Spielstätten, Familieninfos, Bilder und Hinweise zum Besuch ab drei Jahren.",
  },

  {
    id: "dracula",
    experienceCategory: "kult-klassiker",
    slug: "dracula",
    title: "DRACULA",
    subtitle: "Das Musical",
    provider: "ShowSlot",
    priceFrom: "40,40",
    category: "tournee",
    categories: ["tournee", "erwachsene"],
    cities: ["Berlin", "Bochum", "Braunschweig", "Bremen", "Duisburg", "Frankfurt", "Freiburg", "Graz", "Halle (Saale)", "Hamburg", "Innsbruck", "Kiel", "Köln", "Leipzig", "München", "Nürnberg", "Stuttgart", "Wien"],
    description: "Drei Stars, ein unsterblicher Graf: Thomas Borchert, Jan Ammann und Filippo Strocchi übernehmen 2027/2028 abwechselnd die Titelrolle in DRACULA – Das Musical. Erlebe Frank Wildhorns düster-romantische Liebesgeschichte mit einer 8-köpfigen Live-Band. Die Besetzung wechselt je nach Vorstellung.",
    detailHeadline: "DER GRAF KEHRT ZURÜCK – TOURNEE 2026–2028",
    detailDescription: "Große Nachfrage, neue Tour: Aufgrund der sensationellen Nachfrage nach Tickets und zahlreicher ausverkaufter Shows kehrt DRACULA – DAS MUSICAL zurück. Der legendäre Vampirmythos um die Macht von Liebe, Verführung und ewiger Nacht geht von Ende 2026 bis 2028 als packendes Broadway-Musical auf große Tournee durch Deutschland und Österreich.\n\n**Die unsterbliche Liebesgeschichte**\n\nDie unsterbliche Liebesgeschichte rund um Graf Dracula fasziniert seit Generationen und entfaltet live auf der Bühne eine ganz besondere Sogwirkung. Bram Stokers weltberühmter Vampirroman erwacht dabei mit einem epischen Soundtrack von Star-Komponist Frank Wildhorn zu neuem Leben. Seine Musik – geprägt von emotionalen Balladen und kraftvollen Rocksongs – verleiht der Geschichte eine moderne, dramatische Intensität.\n\n**Star-Cast für 2027/2028**\n\nThomas Borchert, Jan Ammann und Filippo Strocchi verkörpern Graf Dracula abwechselnd an ausgewählten Terminen. Borchert und Ammann kehren in die Titelrolle zurück; Strocchi bringt internationale Musicalerfahrung mit. Die drei Stars spielen nicht gemeinsam den Grafen: Die Besetzung hängt von der gewählten Vorstellung ab und kann sich ändern. Bitte prüfe sie vor deiner Buchung. Weitere Ensemblemitglieder werden später bekanntgegeben.\n\n**Atmosphäre und Inszenierung**\n\nBegleitet von einer 8-köpfigen Live-Band taucht das Publikum ein in die romantisch-düstere Welt Transsilvaniens und Londons. Spektakuläre Bilder in viktorianischem Bühnenbild, ein atmosphärisches Lichtdesign sowie schaurig-schöne Kostüme schaffen eine eindrucksvolle Szenerie, die die ewige Jagd nach Blut und Liebe eindringlich erlebbar macht.\n\nUnter der Regie von Alex Balga wird DRACULA – DAS MUSICAL zu einem fesselnden Gesamterlebnis voller Emotion, Spannung und Gänsehaut.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/dracula_hero_9cb3c050.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/HCsqYSJSQxfUCgbR.webp",
    homepageArtworkObjectPosition: "right center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/msCnlWzpUxHutzXd.webp",
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.dracula, "dracula-ticket"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.dracula, "dracula-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.dracula, "dracula-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.dracula, "dracula-box"),
    featured: false,
    tags: ["Tournee", "Romantik", "Schaurigschön"],
    youtubeTrailerId: "9lJc0EM-jBo",
    uspItems: [
      { icon: "Skull", title: "Bram Stokers Romanvorlage", text: "Schaurige Geschichte um den unsterblichen Grafen" },
      { icon: "Music", title: "Mitreißende Rockmusik", text: "Packende Songs von Don Black & Christopher Hampton" },
      { icon: "MapPin", title: "Tournee 2026–2028", text: "Live in Deutschland und Österreich" },
      { icon: "Star", title: "Spektakuläre Bühneneffekte", text: "Atemberaubende Licht- und Nebelshow" },
    ],
    seoTitle: "Dracula – Das Musical: Termine 2026–2028 | We Love Musicals",
    seoDescription: "Dracula – Das Musical: Termine 2026–2028 in Nürnberg, Innsbruck, Köln, Bremen, Wien und weiteren Städten. Tickets ab 40,40 €.",
    tourDates: [
      { city: "Bochum", venue: "RuhrCongress", startDate: "2028-01-18", endDate: "2028-01-19", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-bochum-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DBochum" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2027-11-11", endDate: "2027-11-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-bremen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DBremen" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2027-11-18", endDate: "2027-11-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-duisburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DDuisburg" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2027-12-03", endDate: "2027-12-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-frankfurt-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dfrankfurt" },
      { city: "Halle (Saale)", venue: "Händel Halle", startDate: "2027-11-02", endDate: "2027-11-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-halle-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dhalle+saale" },
      { city: "Köln", venue: "Motorworld", startDate: "2027-10-29", endDate: "2027-10-31", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-koeln-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DK%C3%B6ln" },
      { city: "Stuttgart", venue: "Liederhalle (Hegel-Saal)", startDate: "2027-12-22", endDate: "2027-12-25", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-stuttgart-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DStuttgart" },
      { city: "Wien", venue: "MuseumsQuartier Halle E", startDate: "2027-11-23", endDate: "2027-11-28", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/dracula-das-musical/?cityname=Wien", "dracula-wien-2027-11-23-dates") },
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2027-09-10", endDate: "2027-10-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-berlin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DBerlin" },
      { city: "Braunschweig", venue: "Volkswagen Halle", startDate: "2028-01-05", endDate: "2028-01-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-braunschweig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dbraunschweig" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2028-01-14", endDate: "2028-01-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-duisburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DDuisburg" },
      { city: "Freiburg", venue: "SICK-ARENA, Messe Freiburg", startDate: "2028-01-08", endDate: "2028-01-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-freiburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dfreiburg%2Bim%2Bbreisgau" },
      { city: "Graz", venue: "Helmut List Halle", startDate: "2028-01-21", endDate: "2028-01-22", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/dracula-das-musical/?cityname=Graz", "dracula-graz-dates") },
      { city: "Hamburg", venue: "Sporthalle Hamburg", startDate: "2028-02-08", endDate: "2028-02-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-hamburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dhamburg" },
      { city: "Innsbruck", venue: "Congress Innsbruck (Dogana)", startDate: "2027-12-10", endDate: "2027-12-11", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/dracula-das-musical/?cityname=Innsbruck", "dracula-innsbruck-dates") },
      { city: "Kiel", venue: "MERKUR Ostseehalle", startDate: "2028-01-01", endDate: "2028-01-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-kiel-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dkiel" },
      { city: "Leipzig", venue: "QUARTERBACK Immobilien ARENA", startDate: "2027-12-14", endDate: "2027-12-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-leipzig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3Dleipzig" },
      { city: "München", venue: "Deutsches Theater", startDate: "2027-10-05", endDate: "2027-10-24", eventimUrl: "https://www.deutsches-theater.de/dracula/" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2027-11-06", endDate: "2027-11-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dracula-nuernberg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdracula-das-musical%2F%3Fcityname%3DN%C3%BCrnberg" },
      { city: "Wien", venue: "MuseumsQuartier Halle E", startDate: "2028-01-27", endDate: "2028-01-30", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/dracula-das-musical/?cityname=Wien", "dracula-wien-2028-01-27-dates") },
    ],
    quotes: [
      { text: "Dieser Dracula geht unter die Haut.", source: "Rhein Neckar Zeitung" },
      { text: "Mitreißend und auch provokativ zugleich.", source: "Abendzeitung" },
      { text: "Daumen hoch für diesen Dracula!", source: "Münchner Merkur" },
    ],
    keyvisual: "/images/dracula/dracula-keyvisual-2027.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.dracula, "dracula-keyvisual"),
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/msCnlWzpUxHutzXd.webp", alt: "Dracula Pressefoto 1" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/lqjIytBXBILCWTHQ.webp", alt: "Dracula Pressefoto 2" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/mEkPKAXqtLpkeXnX.webp", alt: "Dracula Pressefoto 3" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/lKKwRsOYlbvsqeJv.webp", alt: "Dracula Pressefoto 4" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/FHgxESsoSVhkpzwZ.webp", alt: "Dracula Pressefoto 5" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/BdBLKNdUwXXbYOiw.webp", alt: "Dracula Pressefoto 6" },
    ],
    showFacts: [
      { label: "Showdauer", value: "2 Stunden 30 Minuten (inkl. Pause)" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "2026–2028" },
    ],
    storyHeadline: "VERFÜHRT, GEBISSEN, VERLOREN",
    storyText: "Für den jungen Anwalt Jonathan Harker wird eine Geschäftsreise zum Albtraum: Graf Dracula lädt ihn nach Transsilvanien ein, um ein Anwesen in London zu erwerben. Doch als der Vampir das Porträt von Jonathans Verlobter Mina entdeckt, verfällt er in eine gefährliche Faszination und das Schicksal nimmt eine unheilvolle Wendung.\n\nDracula verlässt sein Schloss in Transsilvanien, um Mina in London zu finden – und hinterlässt eine Spur aus Blut, Sehnsucht und Verzweiflung. Selbst der legendäre Vampirjäger Van Helsing scheint machtlos gegen diese dunkle Leidenschaft. Im Schatten der Nacht entscheidet sich Minas Schicksal: Wählt sie das Licht – oder das ewige Leben an Draculas Seite?",
    faqItems: [
      { question: "Wo wird das Musical gespielt?", answer: "Das Musical gastiert an verschiedenen Spielstätten in Deutschland und Österreich." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim und Oeticket erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Die Preise variieren je nach Spieltag und Preiskategorie und beginnen ab 40,40 Euro pro Ticket." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert etwa 2 Stunden 30 Minuten inklusive Pause." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Das Musical ist ab 12 Jahren empfohlen." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine 15-minütige Pause nach dem ersten Akt." },
      { question: "Gibt es eine Live-Band?", answer: "Ja, das Musical wird von einer 8-köpfigen Live-Band begleitet: Musikalische Leitung, Keyboard, Geige, Cello, Reed, Gitarre, Bass, Drums." },
    ],
  },

  {
    id: "moulinrouge",
    experienceCategory: "blockbuster-spektakel",
    slug: "moulin-rouge",
    title: "MOULIN ROUGE!",
    subtitle: "Das Musical",
    provider: "ATG Entertainment",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Hamburg",
    venue: "Theater am Großmarkt Hamburg",
    cities: ["Hamburg"],
    venuePerCity: { "Hamburg": "Theater am Großmarkt" },
    description: "Baz Luhrmanns oscarprämierter Filmklassiker als atemberaubendes Musical-Spektakel: Liebe, Leidenschaft und 75 unvergessliche Songs von Lady Gaga bis Beyoncé – seit Herbst 2026 im Theater am Großmarkt Hamburg.",
    detailHeadline: "10 TONY AWARDS. 12 MILLIONEN ZUSCHAUER. JETZT IN HAMBURG.",
    detailDescription: "Der meistausgezeichnete Broadway-Hit aller Zeiten hat in Hamburg seine deutsche Heimat: Seit Herbst 2026 präsentiert ATG Entertainment MOULIN ROUGE! DAS MUSICAL im eigens umgebauten Theater am Großmarkt. Baz Luhrmanns oscarprämierter Filmklassiker ist damit als spektakuläres Live-Erlebnis in der Hansestadt zu sehen.\n\n**75 Songs. 160 Jahre Popmusik. Eine Liebesgeschichte für die Ewigkeit.**\n\nVon Offenbach bis Lady Gaga, von Édith Piaf bis Beyoncé: MOULIN ROUGE! DAS MUSICAL vereint 75 Songs aus 160 Jahren Musikgeschichte zu einem einzigartigen Klangerlebnis. Legendäre Hits wie \"Lady Marmalade\", \"Roxanne\", \"Your Song\" und das eigens für den Film komponierte \"Come What May\" werden ergänzt durch Ohrwürmer von Adele, Katy Perry und Rihanna – live gespielt von einer mitreißenden Band.\n\n**Das Theater, das sich verwandelt.**\n\nFür MOULIN ROUGE! wurde das Theater am Großmarkt von Grund auf neu gestaltet: Üppige rote Vorhänge, funkelnde Kronleuchter und das ikonische Herzrahmen-Bühnenbild verwandeln den Saal in den legendären Nachtclub von Montmartre. Wer das Haus betritt, betritt Paris 1899 – und verlässt es als Fan fürs Leben.\n\nSeit der Weltpremiere 2018 haben über 12 Millionen Zuschauer weltweit diese Show erlebt. Mit 10 Tony Awards – darunter Bestes Musical – ist MOULIN ROUGE! DAS MUSICAL die meistprämierte Broadway-Produktion des Jahres 2020. Jetzt ist Hamburg dran.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/mIYGgCjKwguACpBm.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/QmjrNGYBmOnuvRUG.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-01_751f70f4.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/uxWVLZytjkfmPxIS.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-keyvisual"),
    priceFrom: "59,90",
    ticketCtaUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-cta"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-box"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-ticket"),
    featured: true,
    tags: ["Fester Standort", "Romantik", "Weltklasse"],
    youtubeTrailerId: "BN8RYBCYPVM",
    uspItems: [
      { icon: "Music2", title: "Über 70 Welthits", text: "u.a. von Adele, Lady Gaga, Elton John & Beyoncé" },
      { icon: "Sparkles", title: "Atemberaubende Ausstattung", text: "Kulissen, Kostüme & Choreografien auf Broadway-Niveau" },
      { icon: "Heart", title: "Gänsehautgarantie", text: "Emotionales Entertainment, das unter die Haut geht" },
      { icon: "Gift", title: "Perfektes Geschenk", text: "Das Highlight für einen unvergeßlichen Abend in Hamburg" },
    ],
    seoTitle: "Moulin Rouge! Das Musical Tickets – Hamburg | We Love Musicals",
    seoDescription: "Moulin Rouge! Das Musical – seit Herbst 2026 im Theater am Großmarkt Hamburg. Tickets ab 59,99 € über ATG Tickets!",
    tourDates: [
      { city: "Hamburg", venue: "Theater am Großmarkt Hamburg", startDate: "2026-10-28", endDate: "2027-12-31", displayLabel: "bis 31.12.2027", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.moulinRouge, "moulinrouge-hamburg-dates") },
    ],
    quotes: [
      { text: "Hereinspaziert, Platz nehmen, Welt vergessen.", source: "Süddeutsche Zeitung" },
      { text: "Moulin Rouge ist ein Triumph.", source: "Kölner Stadtanzeiger" },
      { text: "Eine phänomenale Hommage an die Popkultur.", source: "ntv" },
    ],
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-01_751f70f4.webp", alt: "Moulin Rouge! – Showszene" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-02_0295db80.webp", alt: "Moulin Rouge! – Harold Zidler und die Tänzerinnen" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-03_0eaf80e9.webp", alt: "Moulin Rouge! – Der prächtige Theatersaal" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-04_7686dc38.webp", alt: "Moulin Rouge! – Die Bühne mit Neonschriftzug" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-05_83e6cdde.webp", alt: "Moulin Rouge! – Ensemble Can-Can" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/PfbFxExClvwHjTpa.webp", alt: "Moulin Rouge! – Harold Zidler" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-07_a372f019.webp", alt: "Moulin Rouge! – Tanzensemble" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-08_b1203d9d.webp", alt: "Moulin Rouge! – Satine" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-09_8224e309.webp", alt: "Moulin Rouge! – Marina Maniglio" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/mr-10_b49a4df6.webp", alt: "Moulin Rouge! – Christian und Toulouse-Lautrec" },
    ],
    showFacts: [
      { label: "Showdauer", value: "Ca. 3 Stunden (inkl. 25-minütiger Pause)" },
      { label: "Sprache", value: "Erstmals in deutscher Sprache – Songtexte teilweise auf Englisch" },
      { label: "Vorstellungen", value: "Mi–So (Wochenende: Nachmittags- & Abendvorstellung)" },
      { label: "Spielort Hamburg", value: "Theater am Großmarkt Hamburg" },
      { label: "Tickets ab", value: "59,90 EUR" },
      { label: "Altersempfehlung", value: "Ab 12 Jahren empfohlen. Kinder unter 3 Jahren nicht zugelassen." },
    ],
    storyHeadline: "LIEBE, LEIDENSCHAFT UND DER TRAUM VON FREIHEIT",
    storyText: "Paris 1899. Der junge Schriftsteller Christian kommt in die Stadt der Liebe und trifft auf die schillernde Welt des Moulin Rouge. Er verliebt sich in Satine, den strahlenden Star des Nachtclubs – doch ihre Liebe steht unter einem schlechten Stern.\n\nDer einflussreiche Duke of Monroth will das finanziell angeschlagene Moulin Rouge übernehmen und hat dabei ein Auge auf Satine geworfen. Gemeinsam mit Clubbesitzer Harold Zidler sowie den schillerndsten Bohemians von ganz Paris – dem brillanten Künstler Toulouse-Lautrec und dem feurigen Tangotänzer Santiago – inszeniert Christian ein musikalisches Schauspiel, um das Moulin Rouge zu retten und für seine Liebe zu kämpfen.\n\nEin Feuerwerk aus 75 unvergesslichen Songs, atemberaubenden Kostümen und spektakulären Choreografien – Moulin Rouge! Das Musical ist eine Ode an die Werte der Bohème: Wahrheit, Schönheit, Freiheit und – vor allem – die Liebe.",
    faqItems: [
      { question: "Wo wird das Musical gespielt?", answer: "Moulin Rouge! Das Musical wird im Theater am Großmarkt Hamburg gespielt." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online unter moulin-rouge-musical.de sowie über shop.atgtickets.de erhältlich." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert insgesamt etwa drei Stunden, inklusive einer 25-minütigen Pause." },
      { question: "In welcher Sprache wird das Musical aufgeführt?", answer: "Moulin Rouge! Das Musical wird erstmalig in deutscher Sprache aufgeführt. Die Songtexte sind teilweise in englischer Sprache." },
      { question: "Wann finden die Vorstellungen statt?", answer: "Die Vorstellungen finden von Mittwoch bis einschließlich Sonntagabend statt. Am Wochenende gibt es sowohl eine Nachmittags- als auch eine Abendvorstellung." },
      { question: "Ab welchem Preis sind Tickets erhältlich?", answer: "Tickets sind ab 59,90 EUR erhältlich." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Wir empfehlen den Besuch ab 12 Jahren. Kindern unter 3 Jahren ist der Theaterbesuch untersagt." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine 25-minütige Pause nach dem ersten Akt." },
      { question: "Gibt es eine Live-Band?", answer: "Ja, das Musical wird von einer Live-Band begleitet." },
      { question: "Was macht Moulin Rouge! besonders?", answer: "Mit 10 Tony Awards ist Moulin Rouge! Das Musical die meistprämierte Broadway-Produktion des Jahres 2020. Das Musical vereint über 75 Songs aus 160 Jahren Popmusikgeschichte – von Offenbach bis Lady Gaga, Adele und Beyoncé." },
    ],
  },

  {
    id: "phantom-der-oper",
    experienceCategory: "kult-klassiker",
    slug: "phantom-der-oper",
    title: "DAS PHANTOM DER OPER",
    subtitle: "Das Musical",
    provider: "ATG Entertainment",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Köln",
    venue: "Musical Dome",
    description: "Cameron Mackintoshs spektakuläre Neuinszenierung von Andrew Lloyd Webbers Welterfolg – ab November 2026 erstmals in Deutschland: im Musical Dome Köln. Tickets ab 59,99 EUR.",
    detailHeadline: "DAS GRÖSSTE MUSICAL ALLER ZEITEN. JETZT IN KÖLN.",
    detailDescription: "Cameron Mackintoshs umjubelte Neuinszenierung von Andrew Lloyd Webbers Das Phantom der Oper kommt erstmals nach Deutschland – und feiert im November 2026 seine Deutschlandpremiere im Musical Dome Köln. Seit seiner Uraufführung 2012 begeisterte diese spektakuläre Produktion bereits in Großbritannien, Nordamerika und Australien, wo sie im legendären Sydney Opera House Premiere feierte. Es folgte die Europapremiere in Wien, wo das Musical bald eine ausverkaufte dreijährige Spielzeit abschließen wird.\n\n**Die Musik der Nacht: Andrew Lloyd Webbers unsterbliche Partitur**\n\nDie Musik der Nacht, Denk an mich, Mehr will ich nicht von dir, Maskenball und der ikonische Titelsong zählen zu den bekanntesten und beliebtesten Musicalhits aller Zeiten. Andrew Lloyd Webbers romantische und mitreißende Musik hat seit der Uraufführung 1986 Generationen von Zuschauer*innen in ihren Bann gezogen. Mit über 160 Millionen Besucher*innen in 217 Städten auf 23 Sprachen und mehr als 70 internationalen Theaterpreisen – darunter Olivier Awards, Tony Awards und Drama Desk Awards – gilt Das Phantom der Oper als einer der größten Bühnenerfolge aller Zeiten.\n\n**Eine Neuproduktion, die Maßstäbe setzt**\n\nUnter der Regie von Seth Sklar-Heyn, basierend auf der Originalinszenierung von Laurence Connor, unter der künstlerischen Leitung von Matthew Bourne und Cameron Mackintosh, haucht diese Inszenierung Andrew Lloyd Webbers phänomenaler Partitur berauschendes neues Leben ein. Paul Browns schillerndes Bühnenbild lässt einen brandneuen Kronleuchter eindrucksvoll zum Leben erwachen, während die gefeierten Kostümentwürfe der verstorbenen Maria Björnson erhalten bleiben. Mit Choreografie von Scott Ambler und dem Sounddesign des herausragenden Mick Potter ist diese Produktion ein Fest für alle Sinne.\n\nAnlässlich des 40-jährigen Jubiläums der Londoner Originalproduktion kehrt dieses fabelhafte Musical erstmals seit über zehn Jahren auf eine deutsche Bühne zurück. 2026 feiert der Musical Dome außerdem sein 30-jähriges Bestehen – ein doppelter Grund zum Feiern.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/foto-treppe_a010547a.webp",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tbtGIwcJwWJQDtge.webp",
    heroImageAlt: "Das Phantom der Oper – Christine und das maskierte Phantom im Versteck (Foto 08) © Julian Huke Photography",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/aTKqAeutTXsmNBmb.webp",
    homepageArtworkObjectPosition: "center center",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UPYhaZtVKAyWRHIF.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-keyvisual"),
    ticketCtaUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-cta"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-box"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-ticket"),
    priceFrom: "59,99",
    youtubeTrailerId: "A02SZ71tgRI",
    featured: true,
    tags: ["Fester Standort", "Romantik", "Weltklasse"],
    uspItems: [
      { icon: "Crown", title: "Deutschlandpremiere 2026", text: "Erstmals in Deutschland – exklusiv im Musical Dome Köln" },
      { icon: "Globe", title: "160 Mio. Zuschauer weltweit", text: "Das meistgesehene Musical aller Zeiten in 23 Sprachen" },
      { icon: "Star", title: "40 Jahre Weltklasse", text: "Jubiläumsproduktion von Cameron Mackintosh & Andrew Lloyd Webber" },
      { icon: "CalendarDays", title: "Premiere: 15. November 2026", text: "Jetzt Tickets sichern – ab 59,99 € über ATG Tickets" },
    ],
    seoTitle: "Das Phantom der Oper Tickets 2026 – Köln | We Love Musicals",
    seoDescription: "Das Phantom der Oper – Jubiläumsproduktion 2026 im Musical Dome Köln. Premiere: 15. November 2026. Tickets ab 59,99 € über ATG Tickets sichern!",
    tourDates: [
      { city: "Köln", venue: "Musical Dome Köln", startDate: "2026-11-05", premiereDate: "2026-11-15", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.phantomDerOper, "phantom-der-oper-koeln-dates") },
    ],
    // quotes: [] – vorübergehend ausgeblendet, bis Pressestimmen vorliegen
    galleryPreserveAspectRatio: true,
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/lKnceScuMLUSeKNo.webp", alt: "Das Phantom der Oper – Die Generalprobe von Hannibal (Foto 01) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/PcehAxXaszOSzwcN.webp", alt: "Das Phantom der Oper – Maskenball (Foto 02) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/IOEBtvPChumWGtNm.webp", alt: "Das Phantom der Oper – Don Juan, der Sieger (Foto 03) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/dIFWdwTxbTcczPfh.webp", alt: "Das Phantom der Oper – Der Spiegel (Foto 04) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/pCncqFWlpIVUoSMc.webp", alt: "Das Phantom der Oper – Das Dach des Opernhauses mit dem Phantom (Foto 05) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/cxZRpQOfnbxCZVCL.webp", alt: "Das Phantom der Oper – Christine auf dem Friedhof von Perros (Foto 06) © Brinkhoff/Mögenburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/LIOCqeQwScqddZzs.webp", alt: "Das Phantom der Oper – Christine und Raoul auf dem Dach des Opernhauses (Foto 07) © Julian Huke Photography" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tbtGIwcJwWJQDtge.webp", alt: "Das Phantom der Oper – Christine und das maskierte Phantom im Versteck (Foto 08) © Julian Huke Photography" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/khLGiWWGctoJeSgD.webp", alt: "Das Phantom der Oper – Das unterirdische Labyrinth (Foto 09) © Brinkhoff/Mögenburg" },
    ],
    showFacts: [
      { label: "Showdauer", value: "Ca. 2,5 Stunden (inkl. Pause)" },
      { label: "Sprache", value: "Deutsch (Übersetzung: Michael Kunze)" },
      { label: "Vorstellungen", value: "Di 19:00 · Mi–Fr 19:30 · Sa & So 14:30 und 19:30 Uhr" },
      { label: "Spielort", value: "Musical Dome Köln (ab 5. November 2026)" },
      { label: "Tickets ab", value: "59,99 EUR" },
    ],
    storyHeadline: "OBSESSION, EIFERSUCHT UND UNSTERBLICHE LIEBE",
    storyText: "Das Phantom der Oper erzählt die spannende Geschichte von Christine Daaé, einer jungen Sopranistin, deren außergewöhnliche Stimme eine mysteriöse, maskierte Gestalt in ihren Bann zieht: das Phantom. Als brillantes, doch zugleich gequältes musikalisches Genie lebt es verborgen in den Tiefen der Pariser Oper und versetzt alle, die dort arbeiten, in Angst und Schrecken.\n\nAngezogen von Christines außergewöhnlichem Talent, wird das Phantom heimlich zu ihrem Mentor. Es ist überzeugt, dass nur sie seine Musik wirklich zum Leben erwecken kann – und verliebt sich dabei immer tiefer und gefährlicher in sie. Als Christine jedoch ihrem Jugendfreund Raoul, der inzwischen Förderer der Oper ist, wiederbegegnet, gerät sie zwischen zwei Welten.\n\nGefangen in einem intensiven Liebesdreieck muss sie sich zwischen Sicherheit und Leidenschaft entscheiden. Die wachsende Besessenheit des Phantoms führt schließlich zu dramatischen Ereignissen, in denen Hingabe, Eifersucht und Leidenschaft aufeinanderprallen.",
    faqItems: [
      { question: "Wo wird Das Phantom der Oper gespielt?", answer: "Das Phantom der Oper spielt ab November 2026 im Musical Dome Köln." },
      { question: "Wann ist Premiere?", answer: "Die erste Vorstellung findet am 5. November 2026 statt. Die offizielle Premiere wird am 15. November 2026 gefeiert." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online unter www.phantom-der-oper.de sowie über www.atgtickets.de erhältlich." },
      { question: "Ab welchem Preis sind Tickets erhältlich?", answer: "Tickets sind ab 59,99 EUR erhältlich." },
      { question: "Wann finden die Vorstellungen statt?", answer: "Dienstag 19:00 Uhr, Mittwoch bis Freitag 19:30 Uhr, Samstag und Sonntag jeweils 14:30 Uhr und 19:30 Uhr." },
      { question: "In welcher Sprache wird das Musical aufgeführt?", answer: "Das Phantom der Oper wird auf Deutsch aufgeführt. Die Übersetzung stammt von Michael Kunze." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert ca. 2,5 Stunden inklusive Pause." },
      { question: "Was macht diese Inszenierung besonders?", answer: "Cameron Mackintoshs Neuinszenierung wurde seit ihrer Uraufführung 2012 weltweit gefeiert – in Großbritannien, Nordamerika, Australien und Wien. Paul Browns Bühnenbild und die Originalkostüme von Maria Björnson machen diese Produktion zu einem einzigartigen Theatererlebnis." },
    ],
  },

  {
    id: "sisteract",
    slug: "sister-act",
    title: "SISTER ACT",
    subtitle: "Das himmlische Musical",
    provider: "ShowSlot",
    priceFrom: "50,40",
    category: "tournee",
    categories: ["tournee", "erwachsene"],
    cities: ["Berlin", "Bremen", "Dresden", "Frankfurt", "Linz", "Ludwigsburg", "München", "Nürnberg", "Wetzlar", "Wien"],
    description: "Halleluja! Nach über 100.000 begeisterten Besuchern sind die Nonnen derzeit wieder auf Tour durch Deutschland und Österreich und präsentieren ein mitreißendes Show-Erlebnis nach dem gleichnamigen Kultfilm.",
    detailHeadline: "GÖTTLICHER SPASS GARANTIERT!",
    detailDescription: "Halleluja! Nach über 100.000 begeisterten Besuchern sind die Nonnen derzeit wieder auf Tour durch Deutschland und Österreich und präsentieren ein mitreißendes Show-Erlebnis nach dem gleichnamigen Kultfilm.\n\nAls die Disco-Diva Deloris plötzlich im Kloster untertauchen muss, treffen zwei Welten aufeinander: Mit ihrem Groove wirbelt sie den Kirchenchor auf, schlägt ganz neue Töne aus der Feder vom 8-fachen Oscar-Preisträger Alan Menken (u. a. Disneys ALADDIN & DIE SCHÖNE UND DAS BIEST) an und sorgt für göttliches Chaos.\n\nErlebe Glitzer, Gospel und Feel-Good Entertainment voller Humor, Herz und himmlischer Hits. SISTER ACT – DAS HIMMLISCHE MUSICAL ist ein göttliches Spektakel mit liebgewonnen Charakteren und einem mitreißenden Soundtrack, das den Staub von den Gesangsbüchern fegt und garantiert jedes Publikum aus den Sitzen reißt.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top1_43bcfe49.webp",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top6_80777fec.webp",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SISTERACT-2026-KV-1080x1080_60e7e49f.jpg",
    keyvisualLink: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-keyvisual&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F",
    eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-eventim&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F",
    awinHeroUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-hero&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F",
    awinStickyUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-sticky&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F",
    awinBoxUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-box&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F",
    featured: false,
    tags: ["Tournee", "Emotion", "Feel-Good Entertainment"],
    youtubeTrailerId: "9LJMaLj8Ino",
    uspItems: [
      { icon: "Music", title: "Mitreißende Gospelmusik", text: "Himmlische Songs, die direkt ins Herz gehen" },
      { icon: "Laugh", title: "Großartige Komödie", text: "Humor, Herz und Halleluja – für die ganze Familie" },
      { icon: "MapPin", title: "Tournee durch D-A", text: "Live in österreichischen und deutschen Städten" },
      { icon: "Star", title: "Kult-Musical nach dem Kinofilm", text: "Mit Whoopi Goldbergs unvergesslicher Geschichte" },
    ],
    tourDates: [
      { city: "Linz", venue: "TipsArena", startDate: "2026-04-23", endDate: "2026-04-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-linz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DLinz" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2026-04-30", endDate: "2026-05-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-bremen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DBremen" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2026-05-05", endDate: "2026-05-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-frankfurt-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DFrankfurt" },
      { city: "Dresden", venue: "Messe", startDate: "2026-05-15", endDate: "2026-05-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-dresden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DDresden" },
      { city: "Wetzlar", venue: "Buderus Arena", startDate: "2026-05-20", endDate: "2026-05-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-wetzlar-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DWetzlar" },
      { city: "Wien", venue: "Stadthalle F", startDate: "2026-05-23", endDate: "2026-05-25", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-wien-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DWien" },
      { city: "Ludwigsburg", venue: "Forum am Schlosspark", startDate: "2026-05-29", endDate: "2026-06-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-ludwigsburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DLudwigsburg" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2026-06-11", endDate: "2026-06-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-nuernberg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DN%C3%BCrnberg" },
      { city: "München", venue: "Deutsches Theater", startDate: "2026-06-17", endDate: "2026-06-27", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-muenchen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DM%C3%BCnchen" },
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2026-07-31", endDate: "2026-09-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=sisteract-berlin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fsister-act-das-himmlische-musical%2F%3Fcityname%3DBerlin", badge: "5 Wochen Gastspiel" },
    ],
    quotes: [
      { text: "Die Show ist lustig und glänzt vor allem mit ihrem komödiantischen Timing.", source: "WAZ" },
      { text: "Herausragende Stimmen und beeindruckende Inszenierung!", source: "BUNTE.de" },
      { text: "Man muss weder katholisch noch ein Musical-Nerd sein, um hier einen guten Abend zu haben!", source: "Münchner Merkur" },
    ],
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top1_43bcfe49.webp", alt: "Sister Act Ensemble – Nonnen-Chor (c) Nico Moser" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top6_80777fec.webp", alt: "Sister Act – Deloris als Nonne (c) Nico Moser" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top2_17b610a4.webp", alt: "Sister Act – Mutter Oberin und Deloris (c) Nico Moser" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top5_5c20cf4d.webp", alt: "Sister Act – Gangster-Szene (c) Nico Moser" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top3_0e8fc0cd.webp", alt: "Sister Act – Nonnen mit Kardinal (c) Nico Moser" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SisterAct-2026-(c)NicoMoser-Top4_6673107f.webp", alt: "Sister Act – Deloris auf der Bühne (c) Nico Moser" },
    ],
    showFacts: [
      { label: "Showdauer", value: "2,5 Stunden inklusive Pause" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "April bis Juni 2026" },
    ],
    seoTitle: "Sister Act Musical Tickets 2026 | We Love Musicals",
    seoDescription: "Tickets für Sister Act – Das himmlische Musical! Deloris van Cartier auf Tournee in Deutschland & Österreich. Ab 50,40 € – jetzt buchen!",
    storyHeadline: "SHOWTIME IM KLOSTER",
    storyText: "Die Nachtclubsängerin Deloris van Cartier wird nach ihrem Auftritt zufällig Zeugin eines Mordes – und findet sich plötzlich im Zeugenschutzprogramm wieder. Anstatt glamouröser Bühnenlichter erwartet sie ein konservatives Kloster, wo sie als bescheidene Nonne untertauchen soll – zum Leidwesen der strengen Mutter Oberin...\n\nIm Kirchenchor soll die Sängerin Teil der Gemeinde werden, doch die Nonnen treffen keinen Ton und so übernimmt Deloris die Leitung. Mit ihr wird jeder Gottesdienst zum Event und die Messen ziehen immer mehr Publikum an – als sie schließlich vor dem Papst auftreten sollen, kommen die Gangster Deloris auf die Spur und die Nonnen schweben unverhofft in großer Gefahr...",
    faqItems: [
      { question: "Wo wird das Musical gespielt?", answer: "Das Musical gastiert an verschiedenen Spielstätten in Deutschland und Österreich." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim und Oeticket erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Die Preise variieren je nach Spieltag und Preiskategorie und beginnen ab 50,40 Euro pro Ticket." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Empfohlen für schulpflichtige Kinder ab 12 Jahren und Erwachsene." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert etwa 2,5 Stunden inklusive Pause." },
      { question: "In welcher Sprache wird gespielt?", answer: "Alle Dialoge und Songs sind in deutscher Sprache." },
      { question: "Gibt es eine Live-Band?", answer: "Ja, das Musical wird von einer 9-köpfigen Live-Band begleitet." },
      { question: "Wer ist der Veranstalter?", answer: "Das Musical wird von ShowSlot veranstaltet." },
    ],
  },
  {
    id: "der-kleine-lord",
    experienceCategory: "weihnachten",
    additionalExperienceCategories: ["familie-maerchen-magie"],
    slug: "der-kleine-lord",
    title: "DER KLEINE LORD",
    subtitle: "Das Musical",
    provider: "ShowSlot Touring GmbH",
    priceFrom: "59,99",
    category: "kinder",
    categories: ["fester-standort", "tournee", "familie", "kinder"],
    city: "Berlin",
    cities: ["Berlin", "Bochum", "Braunschweig", "Bremen", "Bremerhaven", "Cottbus", "Dresden", "Halle (Saale)", "Husum", "Kiel", "Koblenz", "Landau", "Leipzig", "Linz", "Magdeburg", "Nürnberg", "Ravensburg", "Rostock", "Schwerin", "Siegen", "Wolfsburg"],
    headerCities: ["Berlin"],
    venue: "BlueMax Theater am Potsdamer Platz",
    venuePerCity: {"Berlin": "BlueMax Theater am Potsdamer Platz", "Bochum": "RuhrCongress", "Braunschweig": "Volkswagen Halle", "Bremen": "Metropol Theater", "Bremerhaven": "Stadthalle", "Cottbus": "Stadthalle", "Dresden": "Alter Schlachthof", "Halle (Saale)": "Georg-Friedrich-Händel HALLE", "Husum": "NCC NordseeCongressCentrum", "Kiel": "MERKUR Ostseehalle", "Koblenz": "Rhein-Mosel-Halle", "Landau": "Jugendstil-Festhalle", "Leipzig": "Haus Auensee", "Linz": "TipsArena", "Magdeburg": "Stadthalle", "Nürnberg": "Meistersingerhalle", "Ravensburg": "Oberschwabenhalle", "Rostock": "StadtHalle", "Schwerin": "Sport- und Kongresshalle", "Siegen": "Siegerlandhalle", "Wolfsburg": "CongressPark"},
    description: "Der Roman-Weltbestseller als großes Weihnachtsmusical: Ceddie Little Lord Fauntleroy verändert im BlueMax Theater Berlin das Herz seines strengen Großvaters. Ab November 2027 auf Tournee in Deutschland und Österreich. Tickets ab 59,99 €.",
    detailHeadline: "EIN WEIHNACHTSWUNDER FÜR DIE GANZE FAMILIE",
    detailDescription: "Seit dem 13. November 2026 ist DER KLEINE LORD – DAS MUSICAL im BlueMax Theater am Potsdamer Platz zu sehen. Die Berliner Spielzeit läuft bis zum 30. Dezember 2026. Die berührende Geschichte um Ceddie, Lord Fauntleroy und seinen zunächst unnahbaren Großvater wird mit neuer Musik, großen Bildern und bewegenden Choreografien zum besonderen Erlebnis in der Adventszeit.\n\n**VON NEW YORK INS VIKTORIANISCHE ENGLAND**\n\nCeddie wächst unbeschwert mit seiner Mutter in New York auf. Als sich herausstellt, dass er der alleinige Erbe eines englischen Adelsbesitzes ist, beginnt für ihn eine Reise in eine völlig neue Welt. Als kleiner Lord Fauntleroy begegnet er seinem Großvater, dem stolzen Grafen von Dorincourt – und gewinnt dessen verhärtetes Herz mit Wärme, Mut und Offenheit.\n\n**UWE KRÖGER ALS GRAF VON DORINCOURT**\n\nMusicalstar Uwe Kröger übernimmt vom 13. November bis 16. Dezember 2026 die Rolle des Grafen von Dorincourt. Mit ihm erzählt die Weltpremiere eine Geschichte über Familie, Versöhnung und die Kraft der Liebe – festlich, emotional und passend für gemeinsame Winterabende in Berlin.\n\nDie Musik stammt von Marian Lux, Buch und Liedtexte von Constanze Behrends sowie Stephan Kanyar. Creative Development verantworten Stephan Huber und Leonie Webb. So wird der Klassiker als modernes Musical mit großen Gefühlen für Kinder, Eltern und Großeltern neu erlebbar.\n\n**TOURNEE 2027/2028**\n\nNach der Berliner Weltpremiere geht DER KLEINE LORD – DAS MUSICAL von November 2027 bis Januar 2028 auf Tournee. Alle angekündigten Städte, Spielstätten und Zeiträume stehen unter Spielorte & Termine.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/sMrkJMvPtRQdnlMJ.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/GKKSrpaPZUQdonvz.webp",
    homepageArtworkObjectPosition: "70% center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/aHgwIjUJAAOyfhgG.webp",
    heroImageAlt: "Der kleine Lord – Begegnung vor blauem Bühnenvorhang mit drei Darstellern und einem Hund (Top 1) © Jens Ochmann",
    heroImageFit: "contain",
    youtubeTrailerId: "KgfpQnHH_Jg",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UARCYeGDkgcsgNrm.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-keyvisual"),
    ticketCtaUrl: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-cta"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-box"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.derKleineLord, "dkl-ticket"),
    featured: false,
    tags: ["Tournee", "Familie", "Weihnachten"],
    tourDates: [
      { city: "Berlin", venue: "BlueMax Theater am Potsdamer Platz", startDate: "2026-11-13", endDate: "2026-12-30", premiereDate: "2026-11-13", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/") },
      // ShowSlot-Ticketübersicht, Stand22.11.2026; eigene Awin-IDs, keine fremden Trackingparameter.
      { city: "Bochum", venue: "RuhrCongress", startDate: "2028-01-14", endDate: "2028-01-15", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=bochum") },
      { city: "Braunschweig", venue: "Volkswagen Halle", startDate: "2027-12-16", endDate: "2027-12-16", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=braunschweig") },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2027-12-10", endDate: "2027-12-12", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=bremen") },
      { city: "Bremerhaven", venue: "Stadthalle", startDate: "2027-12-07", endDate: "2027-12-08", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=bremerhaven") },
      { city: "Cottbus", venue: "Stadthalle", startDate: "2028-01-04", endDate: "2028-01-04", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=cottbus") },
      { city: "Dresden", venue: "Alter Schlachthof", startDate: "2028-01-05", endDate: "2028-01-06", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=dresden") },
      { city: "Halle (Saale)", venue: "Georg-Friedrich-Händel HALLE", startDate: "2027-12-22", endDate: "2027-12-23", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=halle%20saale") },
      { city: "Husum", venue: "NCC NordseeCongressCentrum", startDate: "2027-12-14", endDate: "2027-12-14", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=husum") },
      { city: "Kiel", venue: "MERKUR Ostseehalle", startDate: "2027-12-13", endDate: "2027-12-13", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=kiel") },
      { city: "Koblenz", venue: "Rhein-Mosel-Halle", startDate: "2027-11-28", endDate: "2027-11-29", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=koblenz") },
      { city: "Landau", venue: "Jugendstil-Festhalle", startDate: "2027-12-01", endDate: "2027-12-05", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=landau") },
      { city: "Leipzig", venue: "Haus Auensee", startDate: "2027-12-28", endDate: "2027-12-30", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=leipzig") },
      { city: "Linz", venue: "TipsArena", startDate: "2027-12-26", endDate: "2027-12-26", eventimUrl: createAwinLink("https://www.eventim.de/en/event/der-kleine-lord-das-musical-tipsarena-linz-22233603/") },
      { city: "Magdeburg", venue: "Stadthalle", startDate: "2028-01-01", endDate: "2028-01-02", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=magdeburg") },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2028-01-11", endDate: "2028-01-12", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=nürnberg") },
      { city: "Ravensburg", venue: "Oberschwabenhalle", startDate: "2028-01-08", endDate: "2028-01-08", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=ravensburg") },
      { city: "Rostock", venue: "StadtHalle", startDate: "2027-11-23", endDate: "2027-11-24", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=rostock") },
      { city: "Schwerin", venue: "Sport- und Kongresshalle", startDate: "2027-11-25", endDate: "2027-11-26", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=schwerin") },
      { city: "Siegen", venue: "Siegerlandhalle", startDate: "2027-12-01", endDate: "2027-12-05", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=siegen") },
      { city: "Wolfsburg", venue: "CongressPark", startDate: "2027-12-17", endDate: "2027-12-18", eventimUrl: createAwinLink("https://www.eventim.de/artist/der-kleine-lord-das-musical/?cityname=wolfsburg") },
    ],
    inlineDetailImage: { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ZWCOQhljNRjcinLB.webp", alt: "Uwe Kröger als Graf von Dorincourt in Der Kleine Lord – Das Musical" },
    inlineDetailImageAfterParagraphIndex: 4,
    // Nutzerfreigabe 22.11.2026: Top 1 im Header; Top 2–10 numerisch in der Galerie.
    galleryPreserveAspectRatio: true,
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/KnIzgAiRfFupjpFh.webp", alt: "Der kleine Lord – Ensemble vor einem festlich beleuchteten Weihnachtsbaum (Top 2) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/rZTDIaewqvwThcGP.webp", alt: "Der kleine Lord – Darsteller an der Reling eines Schiffs (Top 3) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/kHmomWBuvwnQynOx.webp", alt: "Der kleine Lord – Tanzensemble vor einer New Yorker Straßenkulisse (Top 4) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/uLbuFMAihwTKqzuI.webp", alt: "Der kleine Lord – Gespräch am Schreibtisch im holzvertäfelten Schlosszimmer (Top 5) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MLRhbnMgWUduWpth.webp", alt: "Der kleine Lord – Darsteller mit einem historischen Dreirad vor einer winterlichen Landschaft (Top 6) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/HuAJSWpoqelGUDbv.webp", alt: "Der kleine Lord – Ensemble vor einer Straßen- und Häuserkulisse (Top 7) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RBleDOXAAWftmwFP.webp", alt: "Der kleine Lord – Soloszene einer Darstellerin im Schlosszimmer (Top 8) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/pEvybPrVkNDBRYtW.webp", alt: "Der kleine Lord – Ensembleszene vor dem Laden Hop's Groceries (Top 9) © Jens Ochmann" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/xJcTAcngYTIUqQDu.webp", alt: "Der kleine Lord – Ensemble im festlichen Schlosssaal (Top 10) © Jens Ochmann" },
    ],
    showFacts: [
      { label: "Spielzeit", value: "13. November bis 30. Dezember 2026" },
      { label: "Spielort", value: "BlueMax Theater am Potsdamer Platz, Berlin" },
      { label: "Tournee", value: "November 2027 bis Januar 2028 in Deutschland und Österreich" },
      { label: "Showdauer", value: "Ca. 2 Stunden 30 Minuten inklusive Pause" },
      { label: "Sprache", value: "Alle Songs und Dialoge auf Deutsch" },
      { label: "Tickets ab", value: "59,99 € zzgl. Vorverkaufsgebühren" },
      { label: "Besonderer Gast", value: "Uwe Kröger als Graf von Dorincourt bis 16. Dezember 2026" },
    ],
    uspItems: [
      { icon: "Heart", title: "Große Gefühle zur Weihnachtszeit", text: "Eine Geschichte über Familie, Versöhnung und Herzenswärme" },
      { icon: "Star", title: "Weltpremiere in Berlin", text: "Weltpremiere 2026 im BlueMax Theater am Potsdamer Platz" },
      { icon: "Music", title: "Neue Musicalmusik", text: "Komponiert von Marian Lux" },
      { icon: "Users", title: "Für Generationen", text: "Ein gemeinsamer Musicalabend für Kinder, Eltern und Großeltern" },
    ],
    storyHeadline: "WIE EIN JUNGE EIN HERZ VERÄNDERT",
    storyText: "Der kleine Ceddie wird unerwartet zum Erben eines englischen Adelsbesitzes. Der Umzug von New York nach England stellt sein Leben auf den Kopf – und führt ihn direkt zu seinem Großvater, dem gefürchteten Grafen von Dorincourt.\n\nWas als Begegnung zweier vollkommen unterschiedlicher Welten beginnt, wird zu einer Geschichte über Verständnis und Nähe. Mit seiner unverstellten Art bringt Ceddie nach und nach Licht in das Schloss und in das Leben eines Mannes, der längst verlernt hatte, Liebe zuzulassen.",
    faqItems: [
      { question: "Wo wird Der Kleine Lord – Das Musical gespielt?", answer: "Die Weltpremiere spielt vom 13. November bis 30. Dezember 2026 im BlueMax Theater am Potsdamer Platz in Berlin. Von November 2027 bis Januar 2028 folgt eine Tournee in Deutschland und Österreich; die Städte und Termine stehen in der Spielorte-Übersicht." },
      { question: "Wer spielt den Grafen von Dorincourt?", answer: "Bei der Berliner Weltpremiere übernimmt Uwe Kröger die Rolle des Grafen von Dorincourt vom 13. November bis 16. Dezember 2026. Diese Angabe gilt nicht für die Tourneebesetzung 2027/2028." },
      { question: "Wie lange dauert Der Kleine Lord – Das Musical?", answer: "Die Vorstellung dauert etwa 2 Stunden 30 Minuten inklusive einer Pause." },
      { question: "In welcher Sprache wird gespielt?", answer: "Alle Songs und Dialoge werden auf Deutsch aufgeführt." },
      { question: "Ab welchem Preis sind Tickets erhältlich?", answer: "Tickets sind ab 59,99 € zuzüglich Vorverkaufsgebühren erhältlich." },
      { question: "Wer veranstaltet die Produktion?", answer: "Veranstalter der Weltpremiere ist ShowSlot Touring GmbH." },
    ],
    seoTitle: "Der Kleine Lord Musical 2026–2028 | Berlin & Tournee",
    seoDescription: "Der Kleine Lord: Weltpremiere 2026 im BlueMax Theater Berlin und Tournee 2027/2028. Alle Städte, Spielstätten und Termine. Tickets ab 59,99 €.",
  },
  {
    id: "fackjugoehte",
    experienceCategory: "pop-rock-filmhits",
    slug: "fack-ju-goehte",
    title: "FACK JU GÖHTE",
    subtitle: "Das Musical",
    provider: "ShowSlot",
    priceFrom: "40,49",
    category: "tournee",
    categories: ["tournee", "familie"],
    cities: ["Dresden", "Frankfurt", "Graz", "Hildesheim", "Nürnberg", "Stuttgart", "Wien"],
    description: "Das preisgekrönte Musical ist zurück! Zeki, Chantal & Co. stehen wieder auf der Bühne – wilder, dreister und musikalischer als je zuvor. Jetzt Tickets sichern!",
    detailHeadline: "DAS PREISGEKRÖNTE MUSICAL IST ZURÜCK",
    detailDescription: "Ab September 2026 auf Tour in Deutschland und Österreich – mit Zeki, Chantal & Co, derben Sprüchen und einem Hit-Soundtrack!\n\nFack, jetzt singen die auch noch! Oh nein, die Chaosklasse 10B stürmt die Bühne und hat dafür sogar einen Preis gewonnen! Nach dem Mega-Erfolg geht das \"Beste Musical\" zum deutschen Kino-Hit mit Zeki, Lisi und allen kultigen Charakteren auf große Klassenfahrt durch Deutschland und Österreich. Jetzt noch wilder, dreister und musikalischer als je zuvor!\n\n**Chaos, Lachen und jede Menge Musik**\n\nGanz normaler Schulalltag? Von wegen! Hier erlebst du die lustigste Doppelstunde deines Lebens, mit Chaos pur, garantiert inkorrekten Sprüchen – und dann fangen auch noch alle plötzlich an zu singen! Ob Chantal, Danger & Co. den richtigen Ton treffen? Finde es heraus! Eins ist sicher: Du wirst lachen, mitsingen und eine Show erleben, die du so schnell nicht vergisst.\n\n**Ausgezeichnet – und das zu Recht**\n\nDer Soundtrack garantiert Ohrwürmer von den Hit-Komponisten Simon Triebel (u. a. Mark Forster und Sarah Connor) und Nico Rebscher (u. a. für Adel Tawil und Rea Garvey), während die Choreografien euch von den Stühlen reißen. Kein Wunder, dass die Show als \"Bestes Musical\" beim Deutschen Musical Theater Preis ausgezeichnet wurde.\n\nDieses Musical ist ein Muss für alle, die sich mit einem Augenzwinkern an ihre eigene Schulzeit erinnern wollen. Also: Leise heulen und Tickets sichern, sonst heißt’s beim nächsten Test: Nachsitzen, Leute!",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/npwYhQgBWHxgmCOd.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/uqLRbxFaDHkOSvqV.webp",
    homepageArtworkObjectPosition: "right center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wtwoslQMjdcFEeLU.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MhQIlnEcdDkGvroZ.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-keyvisual"),
    ticketCtaUrl: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-cta"),
    youtubeTrailerId: "B0vHUyLx2Ac",
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-ticket"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.fackJuGoehte, "fjg-box"),
    featured: false,
    tags: ["Tournee", "Komödie", "Filmhit"],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/bSpmrVSSDqHqzPmy.webp", alt: "Fack Ju Göhte – Ensemble auf der Bühne © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/fhsxVJaFLfAbVsbT.webp", alt: "Fack Ju Göhte – Szene mit Zeki © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/CgZVYrLODbUqaLyC.webp", alt: "Fack Ju Göhte – Klassenchaos auf der Bühne © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tWjCpfJJNAydLKCc.webp", alt: "Fack Ju Göhte – Ensemble in der Tanzszene © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/imLqNONAqiAiRxoD.webp", alt: "Fack Ju Göhte – Chantal und ihre Klasse © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UtopzFwbfcOVKZpO.webp", alt: "Fack Ju Göhte – Schulalltag mit Musik © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/fPrRSzUiKhUNwyoJ.webp", alt: "Fack Ju Göhte – Tanzensemble in Blau © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/CJjMxXZeYkRmveTL.webp", alt: "Fack Ju Göhte – Gruppenbild der Klasse © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tAADRfwDbxatWFnl.webp", alt: "Fack Ju Göhte – Zeki und Schülerinnen © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/IdoPPEStOpkBUGxO.webp", alt: "Fack Ju Göhte – Ensemble im Klassenraum © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/WkDDHVBuarIHqYhl.webp", alt: "Fack Ju Göhte – Duett auf der Bühne © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UnQWJsHCzjPpZBpZ.webp", alt: "Fack Ju Göhte – Bunte Schulszene © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/DSASRrhhCByDjmbc.webp", alt: "Fack Ju Göhte – Abschlussbild mit Ensemble © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/rjSOlnYrWceKLxUS.webp", alt: "Fack Ju Göhte – Ensemble im Gruppenmoment © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/mSsWaiZuoiCrAefP.webp", alt: "Fack Ju Göhte – Soloszene vor der Klasse © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/gkWmvjqRQUjBvxUr.webp", alt: "Fack Ju Göhte – Dynamische Ensembleszene © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/fWDnSMUPDVdyITgO.webp", alt: "Fack Ju Göhte – Tanzszene im Schulhof © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/BQJdLdPDqdKAwpup.webp", alt: "Fack Ju Göhte – Kostümierte Klassenperformance © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/egeyFNMlOnzqFtga.webp", alt: "Fack Ju Göhte – Szene mit Zeki und der Klasse © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tSyZYZGMZzGksPWw.webp", alt: "Fack Ju Göhte – Ensemble vor dem Schulset © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/CFsGVqMqDfGePDmM.webp", alt: "Fack Ju Göhte – Schulszene mit Chantal © Nico Moser" },
    ],
    uspItems: [
      { icon: "GraduationCap", title: "Kult-Komödie aus dem Kino", text: "Basierend auf dem Erfolgsfilm von Bora Dagtekin" },
      { icon: "Laugh", title: "Humor der Extraklasse", text: "Schule war nie so lustig – Chaos garantiert" },
      { icon: "Music", title: "Mitreißende Musik", text: "Songs, die im Ohr bleiben" },
      { icon: "MapPin", title: "Tournee 2026/2027", text: "Aktuelle Spielorte und Termine in Deutschland und Österreich entdecken" },
    ],
    tourDates: [
      { city: "Dresden", venue: "Messe", startDate: "2026-12-21", endDate: "2026-12-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=fjg-dresden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3DDresden" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2026-12-03", endDate: "2026-12-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=fjg-frankfurt-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3DFrankfurt" },
      { city: "Graz", venue: "Helmut List Halle", startDate: "2026-12-25", endDate: "2026-12-27", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/fack-ju-goehte-se-mjusicael/?cityname=Graz", "fjg-graz-dates") },
      { city: "Hildesheim", venue: "Halle 39", startDate: "2026-12-12", endDate: "2026-12-12", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=fjg-hildesheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3DHildesheim" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2026-12-07", endDate: "2026-12-08", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=fjg-nuernberg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3DN%C3%BCrnberg" },
      { city: "Stuttgart", venue: "Liederhalle – Hegel-Saal", startDate: "2026-12-17", endDate: "2026-12-19", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=fjg-stuttgart-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Ffack-ju-goehte-se-mjusicael%2F%3Fcityname%3DStuttgart" },
      { city: "Wien", venue: "Museumsquartier (Halle E)", startDate: "2026-12-29", endDate: "2027-01-03", eventimUrl: createOeticketAwinLink("https://www.oeticket.com/artist/fack-ju-goehte-se-mjusicael/?cityname=Wien", "fjg-wien-dates") },
    ],
    quotes: [
      { text: "Mitreißende Songs mit erfrischenden und selbstbewussten Texten", source: "Hamburger Morgenpost" },
      { text: "Ebenso unterhaltsam, witzig und gelungen wie die Kinokomödie!", source: "Die Rheinpfalz" },
      { text: "Eine explosive Mischung aus Musik, Tanz und Komödie, die das Publikum begeistert!", source: "broadwayworld.com" },
    ],
    showFacts: [
      { label: "Showdauer", value: "2 Stunden 30 Minuten (inkl. Pause)" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "Sept. 2026 bis Jan. 2027" },
    ],
    seoTitle: "Fack ju Göhte Musical Tickets 2026/2027 | We Love Musicals",
    seoDescription: "Tickets für Fack ju Göhte – Das Musical! Zeki, Chantal & die Chaosklasse 10b auf Tournee in Deutschland & Österreich. Ab 40,49 € – jetzt buchen!",
    storyHeadline: "HEULT LEISE – LACHT LAUT!",
    storyText: "Als Zeki Müller nach seiner Haftstrafe entlassen wird, denkt er nur an eins: die Beute seines letzten Überfalls. Dumm nur, dass seine Freundin das Geld genau da vergraben hat, wo heute die Turnhalle der Goethe-Gesamtschule steht. Also bewirbt sich Zeki als Hausmeister – und wird durch ein Missverständnis mit der Direktorin Frau Gerster zum Aushilfslehrer. Statt schnellem Geld heißt es nun: Nachsitzen mit der Chaosklasse 10b.\n\nMit rauem Ton und unkonventionellen Methoden versucht Zeki, die Klasse zu bändigen. Schafft er es, die Schüler für sich zu gewinnen – oder verzweifelt er an dem Chaos? Und was wird aus seiner Beute und dem eigenen Neuanfang?",
    faqItems: [
      { question: "Wo wird das Musical gespielt?", answer: "Das Musical gastiert an verschiedenen Spielstätten in Deutschland und Österreich." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim und Oeticket erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Die Preise variieren je nach Spieltag und Preiskategorie und beginnen ab 40,49 Euro pro Ticket." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert etwa 2 Stunden 30 Minuten inklusive Pause." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Das Musical ist ab 10 Jahren empfohlen." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine Pause nach dem ersten Akt." },
      { question: "Gibt es eine Live-Band?", answer: "Nein, es gibt keine Live-Band. Die Musik wird eingespielt." },
    ],
  },

  {
    id: "dreihaselnuesse",
    youtubeTrailerId: "wIj7Abaa4Bs",
    experienceCategory: "weihnachten",
    additionalExperienceCategories: ["familie-maerchen-magie"],
    slug: "drei-haselnuesse-fuer-aschenbroedel",
    title: "DREI HASELNÜSSE FÜR ASCHENBRÖDEL",
    subtitle: "Das Musical",
    provider: "ShowSlot",
    priceFrom: "40,49",
    category: "tournee",
    categories: ["tournee", "familie"],
    cities: ["Aachen", "Aschaffenburg", "Augsburg", "Aurich", "Bad Ischl", "Berlin", "Bielefeld", "Bitburg", "Bochum", "Braunschweig", "Bremen", "Bremerhaven", "Chemnitz", "Cottbus", "Deggendorf", "Donaueschingen", "Dornbirn", "Dresden", "Duisburg", "Flensburg", "Frankfurt am Main", "Frankfurt (Oder)", "Fulda", "Graz", "Gütersloh", "Halle (Saale)", "Hamburg", "Hannover", "Heidenheim", "Heilbronn", "Husum", "Ilsenburg", "Ingelheim am Rhein", "Innsbruck", "Jena", "Karlsruhe", "Kiel", "Koblenz", "Köln", "Landau", "Landshut", "Leipzig", "Limburg", "Lindau", "Linz", "Lüneburg", "Magdeburg", "Mannheim", "München", "Münster", "Neu-Ulm", "Neunkirchen/Saar", "Neuss", "Nürnberg", "Offenburg", "Paderborn", "Passau", "Puch bei Salzburg", "Ravensburg", "Ried im Innkreis", "Rostock", "Schwerin", "Siegen", "Singen", "Stuttgart", "Trier", "Tuttlingen", "Vöcklabruck", "Weiden i. d. Oberpfalz", "Weimar", "Wetzlar", "Wien", "Wolfsburg", "Würzburg", "Zwickau"],
    headerCities: ["Berlin", "Bochum", "Bremen", "Dresden", "Duisburg", "Frankfurt am Main", "Hamburg", "Köln", "Leipzig", "München", "Nürnberg", "Stuttgart", "Wien"],
    description: "Drei Haselnüsse für Aschenbrödel – Das Musical bringt den Filmklassiker mit Karel Svobodas Originalmelodie von 2026 bis 2028 in zwei Tourneen auf die Bühne: aktuell Termine in 75 Städten für die ganze Familie.",
    detailHeadline: "ZWEI TOUREN. EIN WINTERMÄRCHEN. 75 AKTUELLE STÄDTE.",
    detailDescription: "Wenn verschneite Wälder, die unvergessliche Melodie von Karel Svoboda und ein königlicher Schlossball auf die Bühne kommen, beginnt die Zeit für DREI HASELNÜSSE FÜR ASCHENBRÖDEL – DAS MUSICAL. Die Familienproduktion erzählt den beliebten Filmklassiker live und bringt seine Mischung aus Abenteuer, Romantik und Winterzauber seit November 2026 auf die Bühne. Aktuell sind Termine bis Januar 2028 in 75 Städten in Deutschland und Österreich erfasst.\n\n**Zwei Tourneen für mehrere Wintersaisons**\n\nDie Nikolaus-Tour gastiert mit mehrtägigen Stopps in großen Theater- und Konzertmetropolen: Duisburg, Frankfurt am Main, München, Dresden, Stuttgart, Bremen, Wien, Köln, Hamburg, Nürnberg und Berlin stehen auf dem Tourplan. Parallel reist die Rosalie-Tour durch die Regionen – von Aschaffenburg bis Zwickau. So findet das Wintermärchen auch in vielen Städten abseits der großen Musicalmetropolen einen Spielort.\n\n**Zwei Ensembles, eine vertraute Geschichte**\n\nIn der Nikolaus-Tour spielt Lena Marie Hespe die Titelrolle an der Seite von Fabian Grimmeisen als Prinz; Shlomit Butbul verkörpert die Stiefmutter und Lena Ponge die Dorchen. Die Rosalie-Tour wird von Cassandra Schütt als Aschenbrödel und Paul Aschenwald als Prinz getragen; Timna Engelmayer und Melina Niccum übernehmen Stiefmutter und Dorchen. Beide Ensembles verbinden die vertraute Magie des Märchens mit einer großen, familienfreundlichen Musicalinszenierung.\n\n**Kultmusik trifft neue Musicalmomente**\n\nDie Titelmelodie von Karel Svoboda bleibt der musikalische Gänsehautmoment für Generationen. Ergänzt wird sie durch Kompositionen von Thomas Zaufke. Zwischen verschneitem Wald, drei magischen Haselnüssen und dem Ball im Schloss entsteht ein Live-Erlebnis, das Filmnostalgie und neues Musicalgefühl zusammenbringt.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/YuwJUWWcbmSXZUHi.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/QJUhzIabHKwxzxBR.webp",
    homepageArtworkObjectPosition: "right center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/TAzrjVqsSpuESozs.webp",
    heroImageAlt: "Drei Haselnüsse für Aschenbrödel – Hochzeitsszene mit dem Paar und Ensemble unter roten Blütenblättern (Top 1) © Nico Moser",
    heroImageFit: "contain",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/TYeawFkzjEqXLBKk.webp",
    keyvisualLink: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-keyvisual&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F",
    eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-eventim&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F",
    awinHeroUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-hero&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F",
    awinStickyUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-sticky&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F",
    awinBoxUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-box&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F",
    featured: true,
    tags: ["Tournee", "Familie", "Märchen"],
    uspItems: [
      { icon: "Snowflake", title: "Zwei Tourneen 2026–2028", text: "Nikolaus-Tour in Metropolen und Rosalie-Tour in deiner Nähe" },
      { icon: "Heart", title: "Für die ganze Familie", text: "Märchen, Musik und Winterzauber für mehrere Generationen" },
      { icon: "MapPin", title: "Über 70 Tourneestädte", text: "Deutschland und Österreich bis Januar 2028" },
      { icon: "Star", title: "Karel Svobodas Originalmelodie", text: "Der Kultmoment des Filmklassikers live auf der Bühne" },
    ],
    seoTitle: "Drei Haselnüsse für Aschenbrödel 2026–2028 – Tickets",
    seoDescription: "Drei Haselnüsse für Aschenbrödel – Das Musical von 2026 bis 2028: aktuell 75 Städte in Deutschland und Österreich. Tickets ab 40,49 € sichern.",
    tourDates: [
      { city: "Aachen", venue: "Eurogress", startDate: "2027-12-04", endDate: "2027-12-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-aachen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Daachen" },
      { city: "Aschaffenburg", venue: "Stadthalle am Schloss", startDate: "2026-12-14", endDate: "2026-12-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-aschaffenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DAschaffenburg" },
      { city: "Aschaffenburg", venue: "Stadthalle am Schloss", startDate: "2027-12-27", endDate: "2027-12-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-aschaffenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DAschaffenburg" },
      { city: "Augsburg", venue: "KONGRESS am PARK", startDate: "2027-12-29", endDate: "2027-12-30", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-augsburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Daugsburg" },
      { city: "Aurich", venue: "Stadthalle", startDate: "2027-02-12", endDate: "2027-02-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-aurich-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DAurich" },
      { city: "Bad Ischl", venue: "Theaterhaus", startDate: "2026-12-21", endDate: "2026-12-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-badischl-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBad%20Ischl" },
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2027-02-28", endDate: "2027-04-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-berlin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBerlin" },
      { city: "Bielefeld", venue: "Lokschuppen", startDate: "2027-12-07", endDate: "2027-12-08", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-bielefeld-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBielefeld" },
      { city: "Bitburg", venue: "Stadthalle", startDate: "2027-01-15", endDate: "2027-01-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-bitburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBitburg" },
      { city: "Bochum", venue: "RuhrCongress", startDate: "2027-01-25", endDate: "2027-01-25", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-bochum-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBochum" },
      { city: "Braunschweig", venue: "Volkswagen Halle", startDate: "2027-02-15", endDate: "2027-02-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-braunschweig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBraunschweig" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2026-12-30", endDate: "2027-01-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-bremen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBremen" },
      { city: "Bremerhaven", venue: "Stadthalle", startDate: "2027-10-19", endDate: "2027-10-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-bremerhaven-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DBremerhaven" },
      { city: "Chemnitz", venue: "Stadthalle", startDate: "2027-02-26", endDate: "2027-02-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-chemnitz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DChemnitz" },
      { city: "Cottbus", venue: "Stadthalle", startDate: "2027-01-04", endDate: "2027-01-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-cottbus-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DCottbus" },
      { city: "Deggendorf", venue: "Stadthalle", startDate: "2026-12-18", endDate: "2026-12-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-deggendorf-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDeggendorf" },
      { city: "Deggendorf", venue: "Stadthalle", startDate: "2026-12-28", endDate: "2026-12-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-deggendorf-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDeggendorf" },
      { city: "Donaueschingen", venue: "Donauhalle (Mozart-Saal)", startDate: "2026-12-15", endDate: "2026-12-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-donaueschingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDonaueschingen" },
      { city: "Donaueschingen", venue: "Donauhallen", startDate: "2027-11-10", endDate: "2027-11-11", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-donaueschingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDonaueschingen" },
      { city: "Dornbirn", venue: "Kulturhaus", startDate: "2027-01-19", endDate: "2027-01-19", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-dornbirn-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDornbirn" },
      { city: "Dresden", venue: "Messe", startDate: "2026-12-16", endDate: "2026-12-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-dresden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDresden" },
      { city: "Dresden", venue: "Messe", startDate: "2027-02-11", endDate: "2027-02-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-dresden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDresden" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2027-11-26", endDate: "2027-11-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-duisburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DDuisburg" },
      { city: "Flensburg", venue: "Deutsches Haus", startDate: "2027-12-21", endDate: "2027-12-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-flensburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DFlensburg" },
      { city: "Frankfurt am Main", venue: "myticket Jahrhunderthalle", startDate: "2027-02-06", endDate: "2027-02-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-frankfurtammain-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dfrankfurt" },
      { city: "Frankfurt (Oder)", venue: "Messe – Halle 1", startDate: "2027-01-03", endDate: "2027-01-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-frankfurtoder-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fevent%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical-drei-haselnuesse-fuer-aschenbroedel-das-musical-messegelaende-frankfurt-oder-21535871%2F%3Faffiliate%3DZEE" },
      { city: "Fulda", venue: "Esperantohalle", startDate: "2027-12-21", endDate: "2027-12-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-fulda-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DFulda" },
      { city: "Graz", venue: "Helmut List Halle", startDate: "2027-02-19", endDate: "2027-02-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-graz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DGraz" },
      { city: "Gütersloh", venue: "Stadthalle", startDate: "2027-01-11", endDate: "2027-01-12", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-guetersloh-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DG%C3%BCtersloh" },
      { city: "Halle (Saale)", venue: "HändelHALLE", startDate: "2027-02-22", endDate: "2027-02-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-hallesaale-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dhalle+saale" },
      { city: "Halle (Saale)", venue: "HändelHALLE", startDate: "2027-12-25", endDate: "2027-12-30", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-hallesaale-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dhalle+saale" },
      { city: "Hamburg", venue: "Sporthalle", startDate: "2027-01-26", endDate: "2027-01-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-hamburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHamburg" },
      { city: "Hannover", venue: "Swiss Life Hall", startDate: "2027-02-17", endDate: "2027-02-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-hannover-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHannover" },
      { city: "Heidenheim", venue: "Congress Centrum", startDate: "2027-01-17", endDate: "2027-01-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-heidenheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHeidenheim" },
      { city: "Heilbronn", venue: "Harmonie", startDate: "2026-12-29", endDate: "2026-12-29", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-heilbronn-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHeilbronn" },
      { city: "Heilbronn", venue: "Harmonie", startDate: "2027-12-03", endDate: "2027-12-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-heilbronn-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHeilbronn" },
      { city: "Husum", venue: "Messe Husum & Congress", startDate: "2027-10-28", endDate: "2027-10-29", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-husum-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DHusum" },
      { city: "Ilsenburg", venue: "Harzlandhalle", startDate: "2028-01-01", endDate: "2028-01-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-ilsenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dilsenburg" },
      { city: "Ingelheim am Rhein", venue: "kING – Kultur- und Kongresshalle", startDate: "2027-12-14", endDate: "2027-12-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-ingelheim-am-rhein-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dingelheim" },
      { city: "Innsbruck", venue: "Congress (Saal Tirol)", startDate: "2026-12-22", endDate: "2026-12-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-innsbruck-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DInnsbruck" },
      { city: "Jena", venue: "Sparkassen-Arena", startDate: "2027-01-26", endDate: "2027-01-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-jena-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DJena" },
      { city: "Karlsruhe", venue: "Schwarzwaldhalle", startDate: "2027-12-25", endDate: "2027-12-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-karlsruhe-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DKarlsruhe" },
      { city: "Kiel", venue: "MERKUR Ostseehalle", startDate: "2027-02-06", endDate: "2027-02-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-kiel-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DKiel" },
      { city: "Koblenz", venue: "Rhein-Mosel-Halle", startDate: "2027-11-08", endDate: "2027-11-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-koblenz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DKoblenz" },
      { city: "Köln", venue: "Motorworld", startDate: "2027-01-20", endDate: "2027-01-24", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-koeln-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DK%C3%B6ln" },
      { city: "Landau", venue: "Jugendstil-Festhalle", startDate: "2026-12-12", endDate: "2026-12-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-landau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLandau" },
      { city: "Landau", venue: "Jugendstil-Festhalle", startDate: "2027-10-06", endDate: "2027-10-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-landau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLandau" },
      { city: "Landshut", venue: "Sparkassen-Arena", startDate: "2028-01-05", endDate: "2028-01-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-landshut-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dlandshut" },
      { city: "Leipzig", venue: "Haus Auensee", startDate: "2027-01-31", endDate: "2027-02-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-leipzig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLeipzig" },
      { city: "Limburg", venue: "Stadthalle", startDate: "2026-12-19", endDate: "2026-12-19", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-limburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLimburg" },
      { city: "Limburg", venue: "Stadthalle", startDate: "2027-12-16", endDate: "2027-12-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-limburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLimburg" },
      { city: "Lindau", venue: "Inselhalle", startDate: "2026-12-23", endDate: "2026-12-23", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-lindau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLindau%20%2F%20Bodensee" },
      { city: "Linz", venue: "TipsArena", startDate: "2026-12-27", endDate: "2026-12-27", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-linz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DLinz" },
      { city: "Lüneburg", venue: "LKH Arena", startDate: "2027-01-02", endDate: "2027-01-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-lueneburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DL%C3%BCneburg" },
      { city: "Lüneburg", venue: "LKH Arena", startDate: "2027-10-26", endDate: "2027-10-27", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-lueneburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DL%C3%BCneburg" },
      { city: "Magdeburg", venue: "AMO Kulturhaus", startDate: "2027-02-08", endDate: "2027-02-10", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-magdeburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DMagdeburg" },
      { city: "Mannheim", venue: "Rosengarten (Mozartsaal)", startDate: "2027-11-04", endDate: "2027-11-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-mannheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dmannheim" },
      { city: "München", venue: "Deutsches Theater", startDate: "2026-12-01", endDate: "2026-12-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-muenchen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DM%C3%BCnchen" },
      { city: "Münster", venue: "Messe+Congress Centrum Halle Münsterland", startDate: "2027-02-16", endDate: "2027-02-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-muenster-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DM%C3%BCnster" },
      { city: "Neu-Ulm", venue: "ratiopharm arena", startDate: "2028-01-15", endDate: "2028-01-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-neu-ulm-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dneu-ulm" },
      { city: "Neunkirchen/Saar", venue: "Neue Gebläsehalle", startDate: "2027-10-08", endDate: "2027-10-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-neunkirchen-saar-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3Dneunkirchen" },
      { city: "Neuss", venue: "Stadthalle Neuss", startDate: "2028-01-11", endDate: "2028-01-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-neuss-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DNeuss" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2027-02-02", endDate: "2027-02-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-nuernberg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DN%C3%BCrnberg" },
      { city: "Offenburg", venue: "Oberrheinhalle", startDate: "2027-10-11", endDate: "2027-10-12", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-offenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DOffenburg" },
      { city: "Paderborn", venue: "Paderhalle", startDate: "2028-01-03", endDate: "2028-01-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-paderborn-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DPaderborn" },
      { city: "Passau", venue: "Dreiländerhalle", startDate: "2026-12-20", endDate: "2026-12-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-passau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DPassau" },
      { city: "Passau", venue: "Dreiländerhalle", startDate: "2027-11-28", endDate: "2027-11-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-passau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DPassau" },
      { city: "Puch bei Salzburg", venue: "Zentrum für Visionen", startDate: "2026-12-25", endDate: "2026-12-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-puchbeisalzburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DPuch-Urstein%20bei%20Salzburg" },
      { city: "Ravensburg", venue: "Oberschwabenhalle", startDate: "2026-12-16", endDate: "2026-12-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-ravensburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DRavensburg" },
      { city: "Ravensburg", venue: "Oberschwabenhalle", startDate: "2027-02-28", endDate: "2027-02-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-ravensburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DRavensburg" },
      { city: "Ried im Innkreis", venue: "övv Saal (OG Halle 17) Messe Ried", startDate: "2027-01-20", endDate: "2027-01-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-riediminnkreis-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DRied%20im%20Innkreis" },
      { city: "Rostock", venue: "Stadthalle", startDate: "2027-01-06", endDate: "2027-01-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-rostock-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DRostock" },
      { city: "Schwerin", venue: "Sport- und Kongresshalle", startDate: "2027-01-09", endDate: "2027-01-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-schwerin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DSchwerin" },
      { city: "Siegen", venue: "Siegerlandhalle", startDate: "2027-12-12", endDate: "2027-12-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-siegen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DSiegen" },
      { city: "Singen", venue: "Stadthalle", startDate: "2027-01-18", endDate: "2027-01-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-singen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DSingen" },
      { city: "Stuttgart", venue: "Liederhalle (Hegel-Saal)", startDate: "2026-12-22", endDate: "2026-12-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-stuttgart-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DStuttgart" },
      { city: "Trier", venue: "SWT Arena", startDate: "2027-02-20", endDate: "2027-02-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-trier-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DTrier" },
      { city: "Tuttlingen", venue: "Stadthalle", startDate: "2026-12-17", endDate: "2026-12-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-tuttlingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DTuttlingen" },
      { city: "Vöcklabruck", venue: "Stadtsaal Vöcklabruck", startDate: "2027-01-21", endDate: "2027-01-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-voecklabruck-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DV%C3%B6cklabruck" },
      { city: "Weiden i. d. Oberpfalz", venue: "Max-Reger-Halle (Gustl Lang Saal)", startDate: "2026-12-30", endDate: "2026-12-30", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-weidenidoberpfalz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DWeiden" },
      { city: "Weimar", venue: "CC Weimarhalle", startDate: "2027-01-13", endDate: "2027-01-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-weimar-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DWeimar" },
      { city: "Wetzlar", venue: "Stadthalle", startDate: "2027-10-14", endDate: "2027-10-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-wetzlar-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DWetzlar" },
      { city: "Wien", venue: "MuseumsQuartier Halle E", startDate: "2027-01-06", endDate: "2027-01-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-wien-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DWien" },
      { city: "Wolfsburg", venue: "Congresspark", startDate: "2027-02-04", endDate: "2027-02-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-wolfsburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DWolfsburg" },
      { city: "Würzburg", venue: "Congress Centrum Würzburg", startDate: "2027-12-19", endDate: "2027-12-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-wuerzburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DW%C3%BCrzburg" },
      { city: "Zwickau", venue: "Sparkassenarena", startDate: "2027-02-24", endDate: "2027-02-24", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=3hn-zwickau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdrei-haselnuesse-fuer-aschenbroedel-das-musical%2F%3Fcityname%3DZwickau" },
    ],
    // Nikolaus-Tour © Nico Moser; Top 1 im Header, Top 2–10 in der Galerie.
    galleryPreserveAspectRatio: true,
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/xgHqUeNghtKePKpU.webp", alt: "Drei Haselnüsse für Aschenbrödel – Gruppe in Winterkostümen auf der Bühne (Top 2) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ZflbRrqpSkFTjpnc.webp", alt: "Drei Haselnüsse für Aschenbrödel – Gespräch zwischen zwei Darstellerinnen auf der Bühnentreppe (Top 3) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/nndXjFPYlRLxWKHZ.webp", alt: "Drei Haselnüsse für Aschenbrödel – Ensembleszene vor einer verschneiten Waldkulisse (Top 4) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/OtLmROANfQTaBbMX.webp", alt: "Drei Haselnüsse für Aschenbrödel – Tanzensemble beim festlichen Schlossball (Top 5) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/vyUxRVDHGuEvXMoz.webp", alt: "Drei Haselnüsse für Aschenbrödel – Ensemble um die königliche Empore im Schlosssaal (Top 6) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/YPVcdoTLXMCGALWM.webp", alt: "Drei Haselnüsse für Aschenbrödel – Soloszene einer Darstellerin auf der Treppe (Top 7) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/WqOQVEvOhdohxRKB.webp", alt: "Drei Haselnüsse für Aschenbrödel – Drei Darsteller bei einer Szene vor dem Winterwald (Top 8) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/oOLIwdURArPoQFSR.webp", alt: "Drei Haselnüsse für Aschenbrödel – Aschenbrödel und der Prinz beim Tanz (Top 9) © Nico Moser" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/irKjTfgfIFTekfSU.webp", alt: "Drei Haselnüsse für Aschenbrödel – Soloszene im hellblauen Ballkleid (Top 10) © Nico Moser" },
    ],
    showFacts: [
      { label: "Showdauer", value: "ca. 2 Stunden 15 Minuten (inkl. Pause)" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "Nov. 2026 bis 16. Jan. 2028" },
      { label: "Veranstalter", value: "ShowSlot (Nikolaus-Tour) / Bavaria Live Promotion (Rosalie-Tour)" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
    ],
    storyHeadline: "EIN MÄRCHEN, DAS BERÜHRT",
    storyText: "Nach dem Tod ihres Vaters lebt Aschenbrödel bei ihrer strengen Stiefmutter, die sie, im Gegensatz zu ihrer Schwester Dora, als Magd arbeiten lässt. Trotzdem träumt sie von Freiheit und Abenteuern. Als eines Tages ihr Weg in den verschneiten Wald führt, trifft sie den Prinzen – ein Schneeball, ein Lachen, ein Blick.\n\nAls der Prinz zum Ball einlädt, verweigert ihre Stiefmutter ihr die Teilnahme. Dank dreier magischer Haselnüsse gelingt es Aschenbrödel, heimlich am königlichen Ball teilzunehmen. Beim Tanz hat der Prinz nur Augen für sie, doch als die Uhr Mitternacht schlägt, verliert Aschenbrödel einen Schuh auf der Treppe. Ein Moment, der ihr Schicksal für immer verändern wird.",
    faqItems: [
      { question: "Wo wird das Musical gespielt?", answer: "Aktuell sind Termine bis Januar 2028 in 75 Städten in Deutschland und Österreich erfasst. Die Nikolaus-Tour spielt in großen Metropolen, die Rosalie-Tour bringt das Märchen in viele weitere Regionen." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim und Oeticket erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Die Preise variieren je nach Spieltag und Preiskategorie und beginnen ab 40,49 Euro pro Ticket, zuzüglich Gebühren der Vorverkaufsstelle." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert ca. 2 Stunden 15 Minuten inklusive Pause." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Das Musical ist ab 6 Jahren empfohlen – ideal für die ganze Familie." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine Pause." },
      { question: "Gibt es eine Live-Band?", answer: "Nein, es gibt keine Live-Band. Die Musik wird eingespielt." },
      { question: "Was unterscheidet Nikolaus- und Rosalie-Tour?", answer: "Beide Tourneen erzählen dieselbe Geschichte. Die Nikolaus-Tour spielt mit eigenem Ensemble in großen Theater- und Konzertmetropolen; die Rosalie-Tour führt mit einem zweiten Ensemble in viele weitere Regionen in Deutschland und Österreich." },
      { question: "Wer veranstaltet die Tourneen?", answer: "Die Nikolaus-Tour wird von ShowSlot veranstaltet; für die Rosalie-Tour ist Bavaria Live Promotion verantwortlich." },
    ],
  },

  {
    id: "rapunzel",
    experienceCategory: "familie-maerchen-magie",
    slug: "rapunzel",
    title: "RAPUNZEL",
    subtitle: "Das märchenhafte Musical",
    provider: "ShowSlot",
    priceFrom: "25,30",
    category: "tournee",
    categories: ["tournee", "familie"],
    cities: ["Duisburg", "München", "Köln", "Frankfurt", "Bremen", "Berlin"],
    description: "Mit RAPUNZEL – Das märchenhafte Musical erwacht der beliebte Märchenklassiker 2027 zu neuem Leben und feiert seine glanzvolle Weltpremiere. Das Publikum erwartet ein unvergessliches Live-Erlebnis in Duisburg, München, Köln, Frankfurt, Bremen und Berlin, das vom Traum nach Freiheit erzählt und in eine faszinierende Märchenwelt zwischen Magie und Mysterium entführt.",
    detailHeadline: "MÄRCHENZAUBER NEU ENTFACHT",
    detailDescription: "Mit RAPUNZEL – Das märchenhafte Musical erwacht der beliebte Märchenklassiker 2027 zu neuem Leben und feiert seine glanzvolle Weltpremiere. Das Publikum erwartet ein unvergessliches Live-Erlebnis, das vom Traum nach Freiheit erzählt und in eine faszinierende Märchenwelt zwischen Magie und Mysterium entführt.\n\n**Der Zauber eines Klassikers neu erzählt**\n\nDie zeitlose Geschichte von Rapunzel, ihrem magischen Haar und dem Turm fern der Welt, nach den Gebrüdern Grimm, wird mit neuen, überraschenden Wendungen erzählt und musikalisch durch einen mitreißenden Soundtrack des preisgekrönten Autoren-Duos Marc Schubring (\"Emil und die Detektive\" und \"Gefährliche Liebschaften\") und Kevin Schroeder (\"Fack Ju Göhte\", deutscher Übersetzer u. a. von \"Hercules\" und \"Hamilton\") neu interpretiert.\n\n**Ein kreatives Traumteam**\n\nDie spektakuläre Inszenierung des renommierten Regisseurs und Co-Autors Christoph Drewitz (\"Ku'Damm 56\") entführt in eine zauberhafte Welt, die durch atemberaubende Bühnenbilder, farbenfrohe Kostüme und fantasievolle Frisuren zum Leben erweckt wird. Das mitreißende Bühnenabenteuer über Freiheit, Liebe und Selbstbestimmung vereint Musik, Humor und Herz – und spricht Zuschauer jeden Alters an.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/kGHppGRVbSoKlriz.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ejGPbNZXmoGZAlGS.webp",
    homepageArtworkObjectPosition: "right center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/pYzmfdYMSFiUcBYM.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/kGHppGRVbSoKlriz.webp",
    keyvisualLink: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-keyvisual&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F",
    eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-eventim&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F",
    awinHeroUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-hero&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F",
    awinStickyUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-sticky&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F",
    awinBoxUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-box&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F",
    featured: false,
    tags: ["Tournee", "Märchen", "Familie"],
    uspItems: [
      { icon: "Sparkles", title: "Das Märchen vom langen Haar", text: "Rapunzels Geschichte als großes Musical-Abenteuer" },
      { icon: "Heart", title: "Für die ganze Familie", text: "Zauberhaftes Erlebnis für Kinder und Erwachsene" },
      { icon: "MapPin", title: "Deutschlandtournee 2027", text: "Live in Duisburg, München, Berlin und weiteren Städten" },
      { icon: "Star", title: "Buntes Bühnenspektakel", text: "Farbenfroh, musikalisch und voller Magie" },
    ],
    seoTitle: "Rapunzel – Das Märchenhafte Musical Tickets 2027 | We Love Musicals",
    seoDescription: "Rapunzel – Das Märchenhafte Musical auf Deutschlandtournee 2027: Duisburg, München, Köln, Frankfurt, Bremen, Berlin und mehr. Jetzt Tickets für die ganze Familie sichern!",
    tourDates: [
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2027-03-12", endDate: "2027-03-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-duisburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DDuisburg" },
      { city: "München", venue: "Deutsches Theater", startDate: "2027-03-23", endDate: "2027-04-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-muenchen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DM%C3%BCnchen" },
      { city: "Köln", venue: "Motorworld", startDate: "2027-04-09", endDate: "2027-04-11", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-koeln-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DK%C3%B6ln" },
      { city: "Frankfurt", venue: "myticket Jahrhunderthalle", startDate: "2027-04-16", endDate: "2027-04-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-frankfurt-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DFrankfurt" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2027-03-19", endDate: "2027-03-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-bremen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DBremen" },
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2027-05-14", endDate: "2027-06-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=rapunzel-berlin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Frapunzel-das-maerchenhafte-musical%2F%3Fcityname%3DBerlin" },
    ],
    showFacts: [
      { label: "Showdauer", value: "ca. 2 Stunden 15 Minuten (inkl. Pause)" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "März bis Juni 2027" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
    ],
    storyHeadline: "WILLKOMMEN IN BELLE HAIR!",
    storyText: "Die glitzernde Metropole, in der Haare nicht nur eine Frisur, sondern Ausdruck von Persönlichkeit und Macht sind. \"Rapunzel, lass dein Haar herunter\" – dieser Satz beschreibt Rapunzels Alltag in der fernen Märchenwelt von Belle Hair. Rapunzel war schon immer bekannt für ihr glänzendes, perfektes Haar und damit die Vorzeige-Tochter ihrer ehrgeizigen Mutter. Doch hinter dem Glanz verbirgt sich eine junge Frau, die mehr will, als nur schön zu sein – und so flieht sie vor einem großen Schönheitswettbewerb aus ihrer Heimat.\n\nHatte ihre Mutter recht, als sie vor der gefährlichen Welt warnte? Sind alle Menschen oberflächlich und böse – oder gibt es da draußen jemanden Besonderen? Oder wird Rapunzel ihren eigenen Weg finden?",
    faqItems: [
      { question: "Was ist RAPUNZEL – Das märchenhafte Musical?", answer: "RAPUNZEL – Das märchenhafte Musical ist eine spektakuläre Neuinterpretation des Märchenklassiker nach den Gebrüdern Grimm mit Weltpremiere 2027. Mit neuen, überraschenden Wendungen und einem mitreißenden Soundtrack wird die zeitlose Geschichte von Rapunzel, ihrem magischen Haar und dem Traum nach Freiheit neu erzählt." },
      { question: "Wer schreibt die Musik?", answer: "Die Musik stammt vom preisgekrönten Autoren-Duo Marc Schubring (\"Emil und die Detektive\" und \"Gefährliche Liebschaften\") und Kevin Schroeder (\"Fack Ju Göhte\", deutscher Übersetzer u. a. von \"Hercules\" und \"Hamilton\")." },
      { question: "Wer inszeniert das Musical?", answer: "Die spektakuläre Inszenierung stammt vom renommierten Regisseur und Co-Autor Christoph Drewitz (\"Ku'Damm 56\")." },
      { question: "Wo wird das Musical gespielt?", answer: "Das Musical gastiert 2027 an sechs Spielstätten: im Theater am Marientor in Duisburg, im Deutschen Theater in München, in der Motorworld Köln, in der myticket Jahrhunderthalle Frankfurt, im Metropol Theater Bremen und im BlueMax Theater Berlin." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Die Preise variieren je nach Spieltag und Preiskategorie und beginnen ab 25,30 Euro pro Ticket." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert ca. 2 Stunden 15 Minuten inklusive Pause." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Das Musical ist ab 6 Jahren empfohlen – ideal für die ganze Familie." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine Pause." },
    ],
  },

  {
    id: "schoene-und-das-biest",
    experienceCategory: "familie-maerchen-magie",
    slug: "schoene-und-das-biest",
    title: "DIE SCHÖNE UND DAS BIEST",
    subtitle: "Das neue Musical",
    provider: "Bavaria Live Promotion",
    category: "tournee",
    categories: ["tournee", "familie"],
    cities: ["Aachen", "Aschaffenburg", "Aurich", "Bad Ischl", "Bad Neustadt a. d. Saale", "Bad Vilbel", "Berlin", "Bielefeld", "Bitburg", "Bochum", "Braunschweig", "Bremen", "Cottbus", "Donaueschingen", "Dresden", "Duisburg", "Feldkirch", "Flensburg", "Frankfurt (Oder)", "Friedrichshafen", "Fulda", "Gersthofen", "Göttingen", "Graz", "Gütersloh", "Hagen", "Halle (Saale)", "Hanau", "Hannover", "Heidenheim", "Heppenheim", "Herne", "Husum", "Idar-Oberstein", "Ilsenburg", "Innsbruck", "Jena", "Kiel", "Koblenz", "Köln", "Landau", "Leipzig", "Linz", "Lüneburg", "Magdeburg", "Mainz", "Mannheim", "Nürnberg", "Offenburg", "Osnabrück", "Paderborn", "Puch bei Salzburg", "Ravensburg", "Rostock", "Schwerin", "Siegen", "Singen", "Stuttgart", "Suhl", "Tuttlingen", "Unna", "Weiden i. d. Oberpfalz", "Weimar", "Wolfsburg", "Würzburg", "Zweibrücken", "Zwickau"],
    headerCities: ["Berlin", "Bochum", "Braunschweig", "Dresden", "Graz", "Köln", "Leipzig", "Nürnberg", "Stuttgart"],
    description: "Das märchenhafte Abenteuer über die Kraft der wahren Liebe – ab Januar 2027 auf großer Tournee durch Deutschland und Österreich bis August 2027. Ein unvergessliches Live-Erlebnis für die ganze Familie!",
    detailHeadline: "EIN MÄRCHEN WIRD WIRKLICHKEIT",
    detailDescription: "Ein Märchen so alt wie die Welt erwacht im Jahr 2027 zu neuem Leben: DIE SCHÖNE UND DAS BIEST – DAS NEUE MUSICAL bringt die berührende Geschichte von Belle und dem verwunschenen Biest ab Januar 2027 als zauberhaftes Live-Erlebnis auf die Bühnen Deutschlands und Österreichs. Präsentiert von Bavaria Live Promotion, dem erfahrenen Tournee-Veranstalter aus Würzburg, verbindet die Produktion die schönsten Momente des französischen Originals mit spannenden neuen Überraschungen – für ein Publikum jeden Alters.\n\nGroße Melodien, märchenhafte Bühnenbilder und atemberaubende Kostüme erschaffen eine magische Welt voller Romantik, Abenteuer und Wunder. Ein herzloser Prinz wird von einer mächtigen Zauberin in ein abscheuliches Biest verwandelt – und kann den Fluch nur brechen, wenn er die wahre Liebe findet. Als Belles mutiger Vater sich im Wald verirrt und im verwunschenen Schloss Zuflucht sucht, tauscht Belle ihre Freiheit gegen seine. Dem Biest ausgeliefert, lernt sie schon bald hinter sein Äußeres zu blicken – und begegnet einem Wesen voller Wut, aber auch Trauer und Herzlichkeit.\n\n**Ein Erlebnis für die ganze Familie**\n\nNach und nach ergründet Belle ein dunkles Geheimnis: Nichts ist so, wie es scheint, und hinter dem Fluch lauert eine verhängnisvolle Wahrheit, die nicht nur den Prinzen, sondern auch das Dorf und seine Bewohner bedroht. Wird es Belle gelingen, den Fluch zu brechen und mit der Kraft der wahren Liebe den Prinzen zu befreien? DIE SCHÖNE UND DAS BIEST – DAS NEUE MUSICAL ist ein verzauberndes Bühnenerlebnis, das Generationen verbindet und Herzen berührt.\n\n**67 Tourneestädte – ganz in Ihrer Nähe**\n\nMit 67 Spielorten von Aachen bis Zwickau, von Innsbruck bis Kiel, macht die Tournee 2027 Halt in den größten deutschen Städten ebenso wie in kleineren Kulturzentren. Tickets sind über Eventim und oeticket.com sowie an allen bekannten Vorverkaufsstellen erhältlich.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/sch%C3%B6ne-biest-keyvisual_c2c2405d.webp",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/sch%C3%B6ne-biest-keyvisual_c2c2405d.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.schoeneUndDasBiest, "dsudb-keyvisual"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.schoeneUndDasBiest, "dsudb-ticket"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.schoeneUndDasBiest, "dsudb-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.schoeneUndDasBiest, "dsudb-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.schoeneUndDasBiest, "dsudb-box"),
    priceFrom: "54,00",
    featured: false,
    tags: ["Tournee", "Familie", "Märchen"],
    uspItems: [
      { icon: "Sparkles", title: "Märchen neu entfacht", text: "Das Disney-Klassiker-Musical in neuer Inszenierung" },
      { icon: "MapPin", title: "67 Tourneestädte", text: "Quer durch Deutschland und Österreich" },
      { icon: "Heart", title: "Für die ganze Familie", text: "Magisches Erlebnis für Groß und Klein" },
      { icon: "Star", title: "Ab Januar 2027", text: "Jetzt Tickets sichern und frühzeitig planen" },
    ],
    seoTitle: "Die Schöne und das Biest – Das Musical Tickets 2027 | We Love Musicals",
    seoDescription: "Die Schöne und das Biest – Das neue Musical auf Tournee durch 67 Städte in Deutschland und Österreich von Januar bis August 2027. Jetzt Tickets für die ganze Familie sichern!",
    tourDates: [
      { city: "Aachen", venue: "Eurogress", startDate: "2027-02-21", endDate: "2027-02-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-aachen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DAachen" },
      { city: "Aschaffenburg", venue: "Stadthalle", startDate: "2027-03-17", endDate: "2027-03-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-aschaffenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DAschaffenburg" },
      { city: "Aurich", venue: "Stadthalle", startDate: "2027-02-26", endDate: "2027-02-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-aurich-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DAurich" },
      { city: "Bad Ischl", venue: "Kongress & Theaterhaus", startDate: "2027-03-23", endDate: "2027-03-23", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-badischl-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBad%20Ischl" },
      { city: "Bad Neustadt a. d. Saale", venue: "Stadthalle", startDate: "2027-05-07", endDate: "2027-05-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-badneustadt-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBad%20Neustadt%20an%20der%20Saale" },
      { city: "Bad Vilbel", venue: "VILCO", startDate: "2027-04-20", endDate: "2027-04-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-bad-vilbel-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fevent%2Fdie-schoene-und-das-biest-das-neue-musical-vilco-bad-vilbel-21776227%2F" },
      { city: "Berlin", venue: "BlueMax Theater", startDate: "2027-01-06", endDate: "2027-01-23", eventimUrl: "https://www.awin1.com/awclick.php?gid=492097&mid=11388&awinaffid=2865727&linkid=3737237&clickref=dsudb-ticket" },
      { city: "Bielefeld", venue: "Lokschuppen", startDate: "2027-04-05", endDate: "2027-04-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-bielefeld-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBielefeld" },
      { city: "Bitburg", venue: "Stadthalle", startDate: "2027-03-16", endDate: "2027-03-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-bitburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBitburg" },
      { city: "Bochum", venue: "RuhrCongress", startDate: "2027-03-11", endDate: "2027-03-12", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-bochum-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBochum" },
      { city: "Braunschweig", venue: "Volkswagen Halle", startDate: "2027-02-03", endDate: "2027-02-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-braunschweig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBraunschweig" },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2027-02-02", endDate: "2027-02-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-bremen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DBremen" },
      { city: "Cottbus", venue: "Stadthalle", startDate: "2027-05-01", endDate: "2027-05-01", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-cottbus-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DCottbus" },
      { city: "Donaueschingen", venue: "Donauhallen", startDate: "2027-04-21", endDate: "2027-04-21", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-donaueschingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DDonaueschingen" },
      { city: "Dresden", venue: "Alter Schlachthof", startDate: "2027-03-01", endDate: "2027-03-01", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-dresden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DDresden" },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2027-01-27", endDate: "2027-01-28", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-duisburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DDuisburg" },
      { city: "Feldkirch", venue: "Montforthaus", startDate: "2027-02-13", endDate: "2027-02-13", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-feldkirch-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DFeldkirch" },
      { city: "Flensburg", venue: "Deutsches Haus", startDate: "2027-02-24", endDate: "2027-02-24", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-flensburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DFlensburg" },
      { city: "Frankfurt (Oder)", venue: "Messe (Halle 1)", startDate: "2027-05-02", endDate: "2027-05-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-frankfurtoder-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DFrankfurt%20%28Oder%29" },
      { city: "Friedrichshafen", venue: "Graf-Zeppelin-Haus", startDate: "2027-04-15", endDate: "2027-04-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-friedrichshafen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dfriedrichshafen" },
      { city: "Fulda", venue: "Esperantohalle", startDate: "2027-04-03", endDate: "2027-04-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-fulda-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DFulda" },
      { city: "Gersthofen", venue: "Stadthalle", startDate: "2027-03-18", endDate: "2027-03-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-gersthofen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DGersthofen" },
      { city: "Göttingen", venue: "Stadthalle", startDate: "2027-04-11", endDate: "2027-04-11", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-goettingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DG%C3%B6ttingen" },
      { city: "Graz", venue: "Helmut List Halle", startDate: "2027-04-23", endDate: "2027-04-25", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-graz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DGraz" },
      { city: "Gütersloh", venue: "Stadthalle", startDate: "2027-02-22", endDate: "2027-02-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-guetersloh-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DG%C3%BCtersloh" },
      { city: "Hagen", venue: "Stadthalle", startDate: "2027-03-07", endDate: "2027-03-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-hagen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DHagen" },
      { city: "Halle (Saale)", venue: "Händel Halle", startDate: "2027-03-02", endDate: "2027-03-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-hallesaale-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dhalle+saale" },
      { city: "Hanau", venue: "Congress Park", startDate: "2027-02-15", endDate: "2027-02-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-hanau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DHanau" },
      { city: "Hannover", venue: "Theater am Aegi", startDate: "2027-02-18", endDate: "2027-02-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-hannover-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fevent%2Fdie-schoene-und-das-biest-das-neue-musical-theater-am-aegi-21862471%2F" },
      { city: "Heidenheim", venue: "Congress Centrum", startDate: "2027-04-16", endDate: "2027-04-16", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-heidenheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DHeidenheim" },
      { city: "Heppenheim", venue: "Freilichtbühne", startDate: "2027-08-12", endDate: "2027-08-22", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-heppenheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dheppenheim" },
      { city: "Herne", venue: "Kulturzentrum KUZ", startDate: "2027-02-10", endDate: "2027-02-10", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-herne-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DHerne" },
      { city: "Husum", venue: "Messe Husum & Congress", startDate: "2027-02-25", endDate: "2027-02-25", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-husum-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DHusum" },
      { city: "Idar-Oberstein", venue: "Messe", startDate: "2027-03-09", endDate: "2027-03-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-idaroberstein-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DIdar-Oberstein" },
      { city: "Ilsenburg", venue: "Harzlandhalle", startDate: "2027-04-02", endDate: "2027-04-02", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-ilsenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dilsenburg" },
      { city: "Innsbruck", venue: "Congress Innsbruck (Saal Tirol)", startDate: "2027-02-12", endDate: "2027-02-12", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-innsbruck-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DInnsbruck" },
      { city: "Jena", venue: "Sparkassen-Arena", startDate: "2027-04-18", endDate: "2027-04-18", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-jena-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DJena" },
      { city: "Kiel", venue: "MERKUR Ostseehalle", startDate: "2027-02-05", endDate: "2027-02-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-kiel-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DKiel" },
      { city: "Koblenz", venue: "Rhein-Mosel-Halle", startDate: "2027-03-15", endDate: "2027-03-15", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-koblenz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DKoblenz" },
      { city: "Köln", venue: "Motorworld", startDate: "2027-04-06", endDate: "2027-04-08", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-koeln-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DK%C3%B6ln" },
      { city: "Landau", venue: "Jugendstil-Festhalle", startDate: "2027-03-08", endDate: "2027-03-08", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-landau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DLandau" },
      { city: "Leipzig", venue: "Haus Auensee", startDate: "2027-03-03", endDate: "2027-03-03", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-leipzig-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DLeipzig" },
      { city: "Linz", venue: "TipsArena", startDate: "2027-04-26", endDate: "2027-04-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-linz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DLinz" },
      { city: "Lüneburg", venue: "LKH Arena", startDate: "2027-01-30", endDate: "2027-01-30", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-lueneburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DL%C3%BCneburg" },
      { city: "Magdeburg", venue: "AMO Kulturhaus", startDate: "2027-01-25", endDate: "2027-01-26", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-magdeburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DMagdeburg" },
      { city: "Mainz", venue: "Rheingoldhalle (Kongresssaal)", startDate: "2027-03-06", endDate: "2027-03-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-mainz-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DMainz" },
      { city: "Mannheim", venue: "Rosengarten (Mozartsaal)", startDate: "2027-02-09", endDate: "2027-02-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-mannheim-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dmannheim" },
      { city: "Nürnberg", venue: "Meistersingerhalle", startDate: "2027-04-27", endDate: "2027-04-29", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-nuernberg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DN%C3%BCrnberg" },
      { city: "Offenburg", venue: "Oberrheinhalle", startDate: "2027-03-10", endDate: "2027-03-10", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-offenburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DOffenburg" },
      { city: "Osnabrück", venue: "OsnabrückHalle (Europa Saal)", startDate: "2027-01-31", endDate: "2027-01-31", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-osnabrueck-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DOsnabr%C3%BCck" },
      { city: "Paderborn", venue: "Paderhalle", startDate: "2027-04-10", endDate: "2027-04-10", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-paderborn-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DPaderborn" },
      { city: "Puch bei Salzburg", venue: "Zentrum für Visionen", startDate: "2027-04-13", endDate: "2027-04-14", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-puchbeisalzburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DPuch-Urstein%20bei%20Salzburg" },
      { city: "Ravensburg", venue: "Oberschwabenhalle", startDate: "2027-03-24", endDate: "2027-03-24", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-ravensburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DRavensburg" },
      { city: "Rostock", venue: "StadtHalle", startDate: "2027-02-04", endDate: "2027-02-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-rostock-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DRostock" },
      { city: "Schwerin", venue: "Sport- und Kongresshalle", startDate: "2027-04-01", endDate: "2027-04-01", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-schwerin-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DSchwerin" },
      { city: "Siegen", venue: "Siegerlandhalle", startDate: "2027-02-07", endDate: "2027-02-07", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-siegen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DSiegen" },
      { city: "Singen", venue: "Stadthalle", startDate: "2027-05-04", endDate: "2027-05-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-singen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DSingen" },
      { city: "Stuttgart", venue: "Liederhalle (Hegel-Saal)", startDate: "2027-03-25", endDate: "2027-03-29", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-stuttgart-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DStuttgart" },
      { city: "Suhl", venue: "Congress Centrum", startDate: "2027-03-04", endDate: "2027-03-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-suhl-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DSuhl" },
      { city: "Tuttlingen", venue: "Stadthalle", startDate: "2027-05-05", endDate: "2027-05-05", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-tuttlingen-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DTuttlingen" },
      { city: "Unna", venue: "Stadthalle", startDate: "2027-04-04", endDate: "2027-04-04", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-unna-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DUnna" },
      { city: "Weiden i. d. Oberpfalz", venue: "Max-Reger-Halle", startDate: "2027-05-06", endDate: "2027-05-06", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-weiden-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DWeiden" },
      { city: "Weimar", venue: "Weimarhalle", startDate: "2027-05-08", endDate: "2027-05-09", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-weimar-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DWeimar" },
      { city: "Wolfsburg", venue: "Congress Park", startDate: "2027-02-27", endDate: "2027-02-27", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-wolfsburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DWolfsburg" },
      { city: "Würzburg", venue: "Congress Centrum", startDate: "2027-02-17", endDate: "2027-02-17", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-wuerzburg-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DW%C3%BCrzburg" },
      { city: "Zweibrücken", venue: "Festhalle", startDate: "2027-02-20", endDate: "2027-02-20", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-zweibruecken-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3DZweibr%C3%BCcken" },
      { city: "Zwickau", venue: "Sparkassen-Arena", startDate: "2027-03-30", endDate: "2027-03-30", eventimUrl: "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&clickref=dsudb-zwickau-dates&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fdie-schoene-und-das-biest-das-neue-musical%2F%3Fcityname%3Dzwickau" },
    ],
    showFacts: [
      { label: "Showdauer", value: "ca. 2 Stunden (inkl. Pause)" },
      { label: "Sprache", value: "Alle Dialoge und Songs in deutscher Sprache" },
      { label: "Auf Tour", value: "Jan. bis Aug. 2027" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
    ],
    storyHeadline: "EIN MÄRCHEN SO ALT WIE DIE WELT",
    storyText: "Ein herzloser Prinz wird von einer mächtigen Zauberin in ein abscheuliches Biest verwandelt. Nur wenn er die wahre Liebe findet, kann der Fluch gebrochen werden. Verborgen vor der Welt, eingehüllt in dichten Nebel, geraten das Schloss und all seine Bewohner in Vergessenheit – bis Belles Vater sich eines Tages im Wald verirrt, Zuflucht im Schloss sucht und dort vom Biest gefangen genommen wird.\n\nDie mutige Belle findet ihn und tauscht ihre Freiheit gegen seine. Dem Biest ausgeliefert, lernt sie schon bald hinter sein Äußeres zu blicken – und begegnet einem Wesen voller Wut, aber auch Trauer und Herzlichkeit. Nach und nach ergründet sie ein dunkles Geheimnis: Nichts ist so, wie es scheint, und hinter dem Fluch lauert eine verhängnisvolle Wahrheit, die nicht nur den Prinzen, sondern auch das Dorf und seine Bewohner bedroht. Wird es Belle gelingen, den Fluch zu brechen und mit der Kraft der wahren Liebe den Prinzen zu befreien?",
    faqItems: [
      { question: "Was ist DIE SCHÖNE UND DAS BIEST – DAS NEUE MUSICAL?", answer: "Es ist eine neue Bühnenproduktion von Bavaria Live Promotion, die ab Januar 2027 auf großer Tournee durch Deutschland und Österreich geht. Die Inszenierung vereint die schönsten Momente des französischen Originals mit spannenden neuen Überraschungen." },
      { question: "Wo wird das Musical gespielt?", answer: "Das Musical gastiert an 67 Spielstätten in Deutschland und Österreich – von Aachen bis Zwickau, von Innsbruck bis Kiel." },
      { question: "Wo sind Tickets erhältlich?", answer: "Tickets sind online über Eventim (eventim.de) und oeticket.com sowie an allen bekannten Vorverkaufsstellen erhältlich." },
      { question: "Was kosten die Tickets?", answer: "Tickets sind ab 54,00 € erhältlich. Die Preise variieren je nach Spieltag, Spielort und Preiskategorie. Aktuelle Preise finden Sie direkt bei Eventim." },
      { question: "Wie lange dauert eine Vorstellung?", answer: "Die Vorstellung dauert ca. 2 Stunden inklusive Pause." },
      { question: "Gibt es eine Altersempfehlung?", answer: "Das Musical ist ab 6 Jahren empfohlen – ein unvergessliches Erlebnis für die ganze Familie." },
      { question: "Gibt es eine Pause?", answer: "Ja, es gibt eine Pause." },
      { question: "Wer ist der Veranstalter?", answer: "Veranstalter ist Bavaria Live Promotion GmbH aus Würzburg, ein erfahrener Tournee-Veranstalter mit jahrzehntelanger Erfahrung im Live-Entertainment-Bereich." },
    ],
  },

  {
    id: "gloeckner-von-notre-dame",
    experienceCategory: "blockbuster-spektakel",
    slug: "gloeckner-von-notre-dame",
    title: "DISNEY DER GLÖCKNER VON NOTRE-DAME",
    subtitle: "Das Musical",
    provider: "ATG Entertainment",
    category: "tournee",
    categories: ["tournee", "erwachsene", "familie"],
    cities: ["Düsseldorf", "Frankfurt", "Zürich", "Leipzig", "Bremen", "Duisburg", "Berlin"],
    headerCities: ["Düsseldorf", "Berlin", "Frankfurt"],
    description: "Der Disney-Welterfolg erstmals auf Tournee! Quasimodo, Esmeralda und Notre-Dame – erleben Sie das emotionale Musical mit Musik von Alan Menken und Texten von Stephen Schwartz live auf der Bühne. Mit 14-köpfigem Live-Orchester und über 70 Mitwirkenden.",
    detailHeadline: "EIN DISNEY-WELTERFOLG. ERSTMALS AUF TOURNEE.",
    detailDescription: "Ein verheerender Brand im April 2019 erschütterte die Welt: Die Kathedrale Notre-Dame de Paris, eines der bedeutendsten Meisterwerke gotischer Architektur Europas, stand in Flammen. Die weltweite Welle der Anteilnahme und Solidarität mündete in einem beispiellosen Wiederaufbau – im Dezember 2024 feierte das Wahrzeichen seine fulminante Wiedereröffnung als Symbol der Hoffnung und des Zusammenhalts.\n\n**Quasimodo, Esmeralda und Notre-Dame**\n\nGenau dieses ikonische Bauwerk steht im Mittelpunkt von Victor Hugos weltbekanntem Roman, der die literarische Vorlage für Disneys eindrucksvolles Musical bildet. Im Zentrum der Geschichte steht Quasimodo, der entstellte Glöckner, der abgeschieden in Notre-Dame lebt – fernab der Welt, doch voller Sehnsucht nach ihr. Als er sich zum Fest der Narren unter die Menschen wagt, stößt er auf Ablehnung – bis ihm die mutige und mitfühlende Esmeralda zur Seite steht. Zwischen beiden entwickelt sich eine zarte Verbindung, die unter den Augen des fanatischen Erzdiakons Frollo bald bedroht wird.\n\n**Musik von Alan Menken und Stephen Schwartz**\n\nDie Klangwelt des Musicals stammt vom mehrfach Oscar-prämierten Komponisten Alan Menken (Arielle, Die Schöne und das Biest, Aladdin, Hercules) und dem legendären Liedtexter Stephen Schwartz (Wicked). Ihr gemeinsames Meisterwerk vereint mitreißende Songs, gewaltige Chöre und zarte Balladen zu einem sinfonischen Klangerlebnis, das der Geschichte eine tiefgreifende emotionale Kraft verleiht. Das hochkarätige Ensemble des Budapester Operettentheaters, das bereits mit seiner Version von Disney Die Schöne und das Biest mehr als eine Million Zuschauerinnen und Zuschauer begeisterte, lässt die Songs in ihrer ganzen Vielschichtigkeit erstrahlen – begleitet von einem imposanten 14-köpfigen Live-Orchester.\n\n**Ein aufwendig inszeniertes Bühnenepos**\n\nÜber 70 Beteiligte führen das Publikum direkt ins monumentale Paris des 15. Jahrhunderts: zwischen Kathedrale, Straßenfest und Kirchturm. Aufwändige Choreografien, eine imposante Bühnenausstattung mit gotischer Architektur, riesigen Glocken und farbenprächtigen Kostümen machen Disney Der Glöckner von Notre-Dame zu einem musikalischen Bühnenepos voller Leidenschaft, Dramatik und Hoffnung.",
    storyHeadline: "Eine Geschichte über Mut, Liebe und Menschlichkeit",
    storyText: "Basierend auf Victor Hugos weltbekanntem Roman führt Disney Der Glöckner von Notre-Dame das Publikum von den Türmen der Pariser Kathedrale in die dunklen Gassen des mittelalterlichen Paris. Quasimodo, Esmeralda und Frollo – drei Figuren, deren Schicksale sich in einem unvergesslichen Bühnenerlebnis verflechten.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto04_43df25cb.webp",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto01_67591fbb.webp",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-keyvisual_54c3e97d.avif",
    keyvisualLink: "https://www.atgtickets.de/musicals-shows/gloeckner-von-notre-dame/tickets/",
    eventimUrl: "https://www.atgtickets.de/musicals-shows/gloeckner-von-notre-dame/tickets/",
    awinHeroUrl: "https://www.atgtickets.de/musicals-shows/gloeckner-von-notre-dame/tickets/",
    awinStickyUrl: "https://www.atgtickets.de/musicals-shows/gloeckner-von-notre-dame/tickets/",
    awinBoxUrl: "https://www.atgtickets.de/musicals-shows/gloeckner-von-notre-dame/tickets/",
    priceFrom: "49,99",
    youtubeTrailerId: "IWrg3s9gMsY",
    featured: false,
    tags: ["Disney", "Familie", "Tournee"],
    uspItems: [
      { icon: "Crown", title: "Disney-Welterfolg erstmals auf Tournee", text: "Glocken läuten – der Klassiker kommt nach Deutschland" },
      { icon: "Music", title: "Musik von Alan Menken", text: "Oscar-Preisträger und Komponist von Weltrang" },
      { icon: "Users", title: "Über 70 Mitwirkende", text: "Großes Ensemble auf der Bühne" },
      { icon: "Star", title: "14-köpfiges Live-Orchester", text: "Echte Musik, keine Konserve" },
    ],
    seoTitle: "Disney Der Glöckner von Notre-Dame Musical Tickets | We Love Musicals",
    seoDescription: "Disney Der Glöckner von Notre-Dame – Das Musical erstmals auf Tournee: Düsseldorf, Frankfurt, Zürich, Leipzig, Berlin und mehr. Jetzt Tickets sichern!",
    showFacts: [
      { label: "Dauer", value: "Ca. 150 Min. inkl. Pause" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Tourneestart", value: "Oktober 2026" },
      { label: "Tickets ab", value: "€ 49,99" },
    ],
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto01_67591fbb.webp", alt: "Quasimodo schwingt sich durch den Glockenturm" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto02_b36260fd.webp", alt: "Ensemble beim Fest der Narren" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto03_ffe82553.webp", alt: "Esmeralda tanzt vor der Kathedrale" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto04_43df25cb.webp", alt: "Esmeralda und Quasimodo im Glockenturm" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto06_92f04f41.webp", alt: "Quasimodo und Esmeralda – eine zarte Verbindung" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto07_f914609e.webp", alt: "Quasimodo an den Seilen" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto09_eadef3b3.webp", alt: "Dramatische Szene im Glockenturm" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto12_9ac93aac.webp", alt: "Esmeralda im Licht der Kathedrale" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto13_d1cc0644.webp", alt: "Dramatische Szene mit dem gesamten Ensemble" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/gloeckner-foto14_0bfe42a1.webp", alt: "Quasimodo und Esmeralda – Begegnung" },
    ],
    tourDates: [
      { city: "Düsseldorf", venue: "Capitol Theater", startDate: "2026-11-12", endDate: "2027-01-03", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Düsseldorf"], "gloeckner-duesseldorf-dates") },
      { city: "Frankfurt", venue: "Alte Oper", startDate: "2027-01-06", endDate: "2027-01-16", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Frankfurt"], "gloeckner-frankfurt-dates") },
      { city: "Zürich", venue: "Theater 11", startDate: "2027-01-19", endDate: "2027-01-31", eventimUrl: "https://www.ticketcorner.ch/artist/disney-der-gloeckner-von-notre-dame-das-musical/?affiliate=FBM" },
      { city: "Leipzig", venue: "Oper Leipzig", startDate: "2027-02-09", endDate: "2027-02-14", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Leipzig"], "gloeckner-leipzig-dates") },
      { city: "Bremen", venue: "Metropol Theater", startDate: "2027-02-16", endDate: "2027-02-21", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Bremen"], "gloeckner-bremen-dates") },
      { city: "Duisburg", venue: "Theater am Marientor", startDate: "2027-02-23", endDate: "2027-02-28", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Duisburg"], "gloeckner-duisburg-dates") },
      { city: "Berlin", venue: "Admiralspalast", startDate: "2027-03-03", endDate: "2027-03-20", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.gloecknerTourDates["Berlin"], "gloeckner-berlin-dates") },
    ],
    faqItems: [
      { question: "Was ist Disney Der Glöckner von Notre-Dame?", answer: "Disney Der Glöckner von Notre-Dame ist ein emotionales Musical basierend auf Victor Hugos weltbekanntem Roman und dem Disney-Zeichentrickfilm von 1996. Es erzählt die Geschichte des entstellten Glöckners Quasimodo, seiner Liebe zur schönen Esmeralda und des fanatischen Erzdiakons Frollo." },
      { question: "Wer hat die Musik geschrieben?", answer: "Die Musik stammt vom mehrfach Oscar-prämierten Komponisten Alan Menken (Arielle, Die Schöne und das Biest, Aladdin). Die Liedtexte schrieb Stephen Schwartz, bekannt durch das Musical Wicked." },
      { question: "Wer produziert die Tournee?", answer: "Die Tournee wird von ATG Entertainment präsentiert. Die Inszenierung stammt vom renommierten Budapester Operettentheater." },
      { question: "In welchen Städten ist das Musical zu sehen?", answer: "Die Tournee gastiert in Düsseldorf (Capitol Theater), Frankfurt (Alte Oper), Zürich (Theater 11), Leipzig (Oper Leipzig), Bremen (Metropol Theater), Duisburg (Theater am Marientor) und Berlin (Admiralspalast)." },
      { question: "Wo kaufe ich Tickets?", answer: "Tickets sind über ATG Tickets (atgtickets.de) und Eventim erhältlich. Der Vorverkauf läuft auch online unter www.gloeckner-musical.de. Tickets gibt es ab € 49,99 zzgl. Gebühren." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 150 Minuten inklusive einer Pause." },
      { question: "Ab welchem Alter ist das Musical geeignet?", answer: "Das Musical ist für Kinder ab ca. 6 Jahren geeignet." },
      { question: "Gibt es eine Pause?", answer: "Ja, die Vorstellung beinhaltet eine Pause." },
      { question: "Wer ist der Veranstalter?", answer: "Veranstalter ist ATG Entertainment, ein führender Tournee-Veranstalter im deutschsprachigen Raum." },
    ],
  },

  {
    id: "starlight-express",
    experienceCategory: "kult-klassiker",
    slug: "starlight-express",
    title: "STARLIGHT EXPRESS",
    subtitle: "Das Musical",
    provider: "ATG Entertainment",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene", "familie"],
    city: "Bochum",
    venue: "Starlight Express Theater",
    description: "Das Musical der Rekorde: Über 19 Millionen Besucher, mehr als 13.800 Vorstellungen – STARLIGHT EXPRESS ist das weltweit am längsten laufende Musical an einem Standort. Rollschuh-Action, Weltklasse-Musik von Andrew Lloyd Webber und 29 Drohnen live in Bochum.",
    detailHeadline: "DAS RASANTESTE MUSICAL IM UNIVERSUM. LIVE IN BOCHUM.",
    detailDescription: "Kein Musical der Welt läuft länger an einem einzigen Standort: Seit dem 12. Juni 1988 dreht STARLIGHT EXPRESS im eigens erbauten Theater am Stadionring in Bochum seine Runden – und hat dabei über 19 Millionen Besucher*innen aus aller Welt begeistert. Bereits 2010 zeichnete Guinness World Records die Show als erfolgreichstes Musical der Welt aus. Musik von Andrew Lloyd Webber, Text von Richard Stilgoe, Regie und Choreografie von Dame Arlene Phillips – ein Kreativteam, das Musical-Geschichte geschrieben hat.\n\n**Rollschuh-Action, die unter die Haut geht.**\n\nDie Bühne ist kein klassisches Podium, sondern ein Streckennetz, das sich durch den gesamten Zuschauerraum zieht. Mit bis zu 50 km/h rasen die Darsteller*innen auf Rollschuhen direkt am Publikum vorbei – der Fahrtwind ist spürbar, die Energie elektrisierend. 26 Ensemble-Mitglieder, 2 Stuntskater, eine siebenköpfige Live-Band und 29 Drohnen als fliegende Sterne sorgen für ein Spektakel, das kein anderes Musical bieten kann.\n\n**Die Geschichte von Rusty: Glaube an dich selbst.**\n\nEin kleiner Junge träumt von seiner Modelleisenbahn – und plötzlich werden Loks und Waggons lebendig. Rusty, die junge rostige Dampflok, verliebt sich in Pearl, den eleganten Erste-Klasse-Wagen. Doch um ihr Herz zu gewinnen, muss er sich gegen Greaseball, die coole Diesellok, und den exzentrischen Superstar Electra behaupten. Eine Geschichte über Mut, Selbstvertrauen und die Kraft des Glaubens – erzählt mit mitreißender Musik von Andrew Lloyd Webber.\n\n**Weltklasse-Technik auf 1.200 qm Bühnenfläche.**\n\n200 Moving Lights, 500 Scheinwerfer, 13 Projektoren, 10.000 Sterne und ein hochmodernes Sound-Scape-System machen STARLIGHT EXPRESS zu einem der technisch aufwendigsten Musicals der Welt. 2018 überarbeitete Andrew Lloyd Webber die Produktion grundlegend und stärkte dabei die Rolle der weiblichen Figuren – seitdem gehen auch Lokomotivinnen ins Rennen um den Weltmeistertitel.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-header-pearl-rusty_5365eea2.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/zVqhIulNxEZYRBuA.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-ensemble-22_d95ea5c7.webp",
    keyvisual: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-keyvisual_7428962d.webp",
    keyvisualLink: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-keyvisual"),
    priceFrom: "59,99",
    ticketCtaUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-cta"),
    awinHeroUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-hero"),
    awinStickyUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-sticky"),
    awinBoxUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-box"),
    eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-ticket"),
    featured: true,
    tags: ["Fester Standort", "Rekordshow", "Familie"],
    youtubeTrailerId: "fmbGACDjs0E",
    uspItems: [
      { icon: "Crown", title: "Musical der Rekorde", text: "Über 19 Mio. Besucher – Guinness-Weltrekord seit 2010" },
      { icon: "Star", title: "37 Jahre Bochum", text: "Das weltweit am längsten laufende Musical an einem Standort" },
      { icon: "Music", title: "Andrew Lloyd Webber", text: "Mitreißende Musik von Rock 'n' Roll bis Elektro-Pop, live gespielt" },
      { icon: "Sparkles", title: "Rollschuh-Spektakel", text: "Darsteller rasen mit bis zu 50 km/h durch den Zuschauerraum" },
    ],
    seoTitle: "Starlight Express Tickets Bochum 2026/2027 | We Love Musicals",
    seoDescription: "Starlight Express in Bochum – das Musical der Rekorde mit 19 Mio. Besuchern. Tickets ab 59,99 €, Kinder bis 14 Jahre 50% Ermäßigung. Jetzt buchen!",
    tourDates: [
      { city: "Bochum", venue: "STARLIGHT EXPRESS Theater Bochum", startDate: "2026-01-01", endDate: "2027-12-31", displayLabel: "Spielzeit 2026/2027", eventimUrl: createAwinTextLink(AWIN_TEXT_LINKS.starlightExpress, "starlight-express-bochum-dates") },
    ],
    quotes: [
      { text: "Ein Spektakel, das kein anderes Musical bieten kann.", source: "Westdeutsche Allgemeine Zeitung" },
      { text: "Starlight Express ist Bochum – und Bochum ist Starlight Express.", source: "Ruhr Nachrichten" },
    ],
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-ensemble-22_d95ea5c7.webp", alt: "Starlight Express – Das Ensemble 2025" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-ensemble-189_dc71e601.webp", alt: "Starlight Express – Ensemble auf der Bühne" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-greaseball_1d3810bc.webp", alt: "Starlight Express – Greaseball, die Diesellok" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-carrie-dinah-pearl-belle_976d3cb1.webp", alt: "Starlight Express – Carrie, Dinah, Pearl und Belle" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-rusty-dinah-belle-carrie_02fb0b69.webp", alt: "Starlight Express – Rusty, Dinah, Belle und Carrie" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-ensemble-rennen_dea3bdbf.webp", alt: "Starlight Express – Ensemble vor dem Rennen" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-rusty6_b4eb613a.webp", alt: "Starlight Express – Rusty auf der Rennstrecke" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-buehne-2024_5c3e57c4.webp", alt: "Starlight Express – Die Bühne von oben 2024" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-sternenhimmel_788fba5d.webp", alt: "Starlight Express – Sternenhimmel über der Bühne" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-buehne-2019_5ca36464.webp", alt: "Starlight Express – Bühnenansicht 2019" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-lichtshow_124c5b4c.webp", alt: "Starlight Express – Spektakuläre Lichtshow" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-foyer_a58cb61c.webp", alt: "Starlight Express – Das Foyer des Theaters" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/vACabZtMuKzpxqbC.webp", alt: "Starlight Express – Die Rennstrecke von oben" },
    ],
    showFacts: [
      { label: "Showdauer", value: "Ca. 2,5 Stunden (inkl. Pause)" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Vorstellungen", value: "Mi–So (Wochenende: Nachmittags- & Abendvorstellung)" },
      { label: "Spielort", value: "STARLIGHT EXPRESS Theater Bochum, Stadionring 24" },
      { label: "Tickets ab", value: "59,99 EUR (Kinder bis 14 Jahre: 50% Ermäßigung)" },
      { label: "Altersempfehlung", value: "Geeignet für alle Altersgruppen ab ca. 5 Jahren" },
    ],
    storyHeadline: "RUSTY UND DER TRAUM VOM SIEG",
    storyText: "Ein kleiner Junge träumt von seiner Modelleisenbahn – und plötzlich erwacht die Welt der Züge zum Leben. Rusty, die junge rostige Dampflok, verliebt sich in Pearl, den eleganten Erste-Klasse-Wagen. Doch Pearl entscheidet sich zunächst für den glamourösen Superstar Electra.\n\nEnttäuscht und voller Zweifel steht Rusty vor der größten Herausforderung seines Lebens: der Weltmeisterschaft der Lokomotiven. Gegen Greaseball, die unschlagbare Diesellok, und den exzentrischen Electra scheint er keine Chance zu haben. Doch dann erscheint der legendäre Starlight Express – und zeigt Rusty, worauf es wirklich ankommt: der Glaube an sich selbst.\n\nMit neuem Mut und der Unterstützung von Mama, der alten Dampflok, geht Rusty ins Finale. Kann er die scheinbar übermächtigen Konkurrenten besiegen – und das Herz von Pearl für immer gewinnen?",
    faqItems: [
      { question: "Was ist Starlight Express?", answer: "Starlight Express ist das weltweit am längsten laufende Musical an einem Standort. Seit 1988 läuft die Rollschuh-Show ununterbrochen im eigens erbauten STARLIGHT EXPRESS Theater in Bochum. Musik von Andrew Lloyd Webber, Text von Richard Stilgoe, Regie von Dame Arlene Phillips." },
      { question: "Wo wird Starlight Express gespielt?", answer: "Das Musical wird ausschließlich im STARLIGHT EXPRESS Theater Bochum, Stadionring 24, 44791 Bochum gespielt. Das Theater wurde speziell für die Show erbaut." },
      { question: "Wann finden die Vorstellungen statt?", answer: "Dienstag 18:30 Uhr (in den NRW-Ferien), Mittwoch 18:30 Uhr, Donnerstag 19:30 Uhr, Freitag 19:30 Uhr, Samstag 14:30 & 19:30 Uhr, Sonntag 13:30 & 18:30 Uhr. Donnerstags gibt es außerdem ein Skate Warm-up um 18:00 Uhr (nur in Kombination mit einem Showticket buchbar)." },
      { question: "Wie viel kosten Tickets?", answer: "Tickets gibt es ab 59,99 EUR zzgl. Versand-, Hinterlegungs- bzw. Onlinekosten. Kinder bis einschließlich 14 Jahren erhalten 50% Ermäßigung." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 2,5 Stunden inklusive einer Pause." },
      { question: "Ab welchem Alter ist das Musical geeignet?", answer: "Starlight Express ist für alle Altersgruppen geeignet, empfohlen ab ca. 5 Jahren. Die Rollschuh-Action und die mitreißende Musik begeistern Kinder und Erwachsene gleichermaßen." },
      { question: "Was macht Starlight Express besonders?", answer: "Die Bühne führt als Rennstrecke direkt durch den Zuschauerraum – die Darsteller rasen mit bis zu 50 km/h am Publikum vorbei. 29 Drohnen als fliegende Sterne, 200 Moving Lights und eine siebenköpfige Live-Band machen die Show zu einem einzigartigen Spektakel." },
      { question: "Wie viele Besucher hat Starlight Express?", answer: "Über 19 Millionen Besucher haben die Show seit 1988 erlebt. 2010 zeichnete Guinness World Records Starlight Express als erfolgreichstes Musical der Welt aus." },
      { question: "Gibt es eine Pause?", answer: "Ja, die Vorstellung beinhaltet eine Pause." },
      { question: "Wer hat die Musik komponiert?", answer: "Die Musik stammt von Andrew Lloyd Webber, dem Komponisten von Cats, Das Phantom der Oper und Evita. Den Text schrieb Richard Stilgoe. Regie und Choreografie verantwortet Dame Arlene Phillips." },
    ],
  },

  {
    id: "koenig-der-loewen",
    experienceCategory: "blockbuster-spektakel",
    slug: "koenig-der-loewen",
    title: "DISNEYS DER KÖNIG DER LÖWEN",
    subtitle: "",
    provider: "Stage Entertainment",
    priceFrom: "63,99",
    category: "ensuite",
    categories: ["fester-standort", "familie"],
    city: "Hamburg",
    venue: "Stage Theater im Hafen",
    venuePerCity: { "Hamburg": "Stage Theater im Hafen" },
    cities: ["Hamburg"],
    description: "Seit 25 Jahren in Hamburg: Disneys DER KÖNIG DER LÖWEN begeistert mit über 17 Millionen Besuchern im Stage Theater im Hafen. Atemberaubende Masken, fantastische Kostüme und die unvergessliche Musik von Elton John und Tim Rice. Tickets ab 63,99 €.",
    detailHeadline: "SEIT 25 JAHREN HAMBURGS MUSICAL-LEGENDE.",
    detailDescription: "Kein Musical in Deutschland hat mehr Menschen bewegt als Disneys DER KÖNIG DER LÖWEN. Seit dem Jahr 2001 begeistert die Inszenierung von Julie Taymor im Stage Theater im Hafen – über 17 Millionen Besucher haben die Show erlebt, mehr als 9.500 Vorstellungen wurden gespielt. Abend für Abend verwandelt sich das Theater in die afrikanische Savanne – und das Publikum erlebt ein kreatives Feuerwerk der Emotionen.\n\n**Julie Taymors visionäre Inszenierung**\n\nOscar-Preisträgerin Julie Taymor hat die Filmgeschichte in ein einzigartiges Bühnenkunstwerk verwandelt. Über 300 atemberaubende Masken, Puppets und Requisiten sowie mehr als 400 fantastische Kostüme verschmelzen Elemente des afrikanischen und asiatischen Masken- und Schattenspiels zu einer visuellen Sprache, die weltweit ihresgleichen sucht. 37 Darsteller:innen aus über 40 Nationen erwecken die Savanne zum Leben.\n\n**Die Musik: Elton John, Tim Rice und die Klänge Afrikas**\n\nSir Elton John und Tim Rice schufen unvergessliche Hits wie \"Der ewige Kreis\", \"Kann es wirklich Liebe sein\" und \"Hakuna Matata\". Ergänzt durch original afrikanische Rhythmen von Lebo M und die orchestralen Arrangements von Hans Zimmer entsteht ein einzigartiger Klangteppich, der Popmusik und afrikanische Tradition verbindet. 17 Songs in zwei Akten – von der Gänsehaut des Openings bis zum triumphalen Finale.\n\n**Die Geschichte: Simbas Weg zum König**\n\nDer junge Löwe Simba wächst als Sohn von König Mufasa im Geweihten Land auf. Als sein Onkel Scar den König verrät und Simba in die Verbannung treibt, muss der junge Löwe seinen eigenen Weg finden. Begleitet von seinen Freunden Timon und Pumbaa lernt er, Verantwortung zu übernehmen und seinen Platz im ewigen Kreislauf des Lebens einzunehmen. Eine zeitlose Fabel über Mut, Verlust und die Kraft der Liebe.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wWzMwXauelLXwePU.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/JibeHjKrGppDdBZn.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RMDBEhHgvmvGGyNH.webp",
    heroImageAlt: "Rafiki vor der Sonne – Der König der Löwen Hamburg (c) Stage Entertainment",
    keyvisual: "/images/kdl/kdl-logo-1080x1080.webp",
    keyvisualLink: KOENIG_DER_LOEWEN_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL,
    eventimUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL,
    awinHeroUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL,
    awinStickyUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL,
    awinBoxUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL,
    featured: true,
    tags: ["Familie", "Disney", "Das Original"],
    sale: {
      label: "25 JAHRE",
      discount: "2. TICKET AB 25 €",
      note: "Nur für kurze Zeit: Jedes zweite Ticket ab 25 €.",
    },
    youtubeTrailerId: "BqOiOukh3KQ",
    uspItems: [
      { icon: "Crown", title: "25 Jahre Musical-Geschichte", text: "Über 17 Millionen Besucher und 9.500 Vorstellungen in Hamburg" },
      { icon: "Music", title: "Musik von Elton John & Tim Rice", text: "Unvergessliche Hits wie \"Der ewige Kreis\" und \"Hakuna Matata\"" },
      { icon: "Star", title: "6 Tony Awards", text: "Weltweit über 124 Millionen Zuschauer in über 100 Städten" },
      { icon: "Users", title: "Für die ganze Familie", text: "Ein Erlebnis für alle Generationen – empfohlen ab 3 Jahren" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Theater im Hafen", startDate: "2001-12-02", endDate: "2027-04-04", eventimUrl: KOENIG_DER_LOEWEN_STAGE_TEXT_LINK_URL },
    ],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wWzMwXauelLXwePU.webp", alt: "Rafiki – Der König der Löwen Hamburg (c) Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/GWzdcBZPeFVXXeZR.webp", alt: "Die Savanne – Der König der Löwen Hamburg" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/KImKlCpyqmeSjgtR.webp", alt: "Simba und Nala (c) Lois Greenfield" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tnbNxKoQUXboWqpG.webp", alt: "Grasslands (c) Deen van Meer" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wJNsJYTmkFvWxGlq.webp", alt: "Löwinnen (c) Deen van Meer" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/iIKAyfyEYwBVeNng.webp", alt: "Löwinnen (c) Johan Persson" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/mMNweQOXINWOIQJp.webp", alt: "Schattenland (c) Dewynters Photography" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/NlbevDrJOwfHZZGg.webp", alt: "Der ewige Kreis – Szenenmotiv" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater im Hafen, Hamburg" },
      { label: "Spielzeit", value: "Seit Dezember 2001 – mindestens bis April 2027" },
      { label: "Showdauer", value: "Ca. 2,5 Stunden inkl. Pause" },
      { label: "Sprache", value: "Alle Dialoge und Songs auf Deutsch" },
      { label: "Altersempfehlung", value: "Ab 3 Jahren (kein Einlass unter 3)" },
      { label: "Tickets ab", value: "63,99 € (bei Stage Entertainment)" },
    ],
    seoTitle: "Der König der Löwen Musical Hamburg 2026/2027 | Tickets & Infos",
    seoDescription: "Disneys DER KÖNIG DER LÖWEN im Stage Theater im Hafen Hamburg. Tickets ab 63,99 €. Seit 25 Jahren Hamburgs Musical-Legende – über 17 Mio. Besucher!",
    storyHeadline: "DER EWIGE KREIS DES LEBENS – SIMBAS WEG ZUM KÖNIG",
    storyText: "Im Geweihten Land herrscht König Mufasa weise über alle Tiere der Savanne. Sein Sohn Simba kann es kaum erwarten, eines Tages in die Fußstapfen seines Vaters zu treten. Doch Mufasas Bruder Scar schmiedet einen tödlichen Plan: Er lockt Mufasa in eine Falle und überzeugt den jungen Simba, er sei am Tod seines Vaters schuld.\n\nVoller Schuldgefühle flieht Simba in die Wildnis, wo er auf das ungleiche Duo Timon und Pumbaa trifft. Unter dem Motto \"Hakuna Matata\" – keine Sorgen – lebt er unbeschwert, bis seine Jugendfreundin Nala ihn findet und ihm berichtet, wie Scar das Geweihte Land zugrunde richtet. Simba muss sich seiner Vergangenheit stellen, seinen rechtmäßigen Platz einnehmen und den ewigen Kreislauf des Lebens wiederherstellen.",
    faqItems: [
      { question: "Wo wird Der König der Löwen gespielt?", answer: "Das Musical läuft im Stage Theater im Hafen, Norderelbestraße 6, 20457 Hamburg. Die Anreise erfolgt per kostenlosem Shuttle-Schiff ab den Hamburger Landungsbrücken." },
      { question: "Wie lange läuft die Show noch?", answer: "Die Show läuft mindestens bis April 2027. Ein festes Enddatum gibt es aktuell nicht – Der König der Löwen spielt seit 2001 durchgehend in Hamburg." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 63,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über die offizielle Produktseite von Stage Entertainment erhältlich." },
      { question: "Ist die Show für Kinder geeignet?", answer: "Ja, die Show ist für die ganze Familie geeignet. Kein Einlass für Kinder unter 3 Jahren." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 2,5 Stunden inklusive einer Pause." },
      { question: "Wie komme ich zum Theater?", answer: "Ab den Hamburger Landungsbrücken (Brücke 3) fahren kostenlose Shuttle-Schiffe direkt zum Stage Theater im Hafen. Die Überfahrt dauert wenige Minuten und ist bereits Teil des Erlebnisses." },
      { question: "Wer hat die Musik komponiert?", answer: "Die Musik stammt von Sir Elton John (Musik) und Sir Tim Rice (Text), ergänzt durch afrikanische Rhythmen von Lebo M und Arrangements von Hans Zimmer." },
    ],
  },

  {
    id: "mj-musical",
    experienceCategory: "pop-rock-filmhits",
    slug: "mj-das-michael-jackson-musical",
    title: "MJ – DAS MICHAEL JACKSON MUSICAL",
    subtitle: "",
    provider: "Stage Entertainment",
    priceFrom: "56,99",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Hamburg",
    venue: "Stage Theater an der Elbe",
    venuePerCity: { "Hamburg": "Stage Theater an der Elbe" },
    cities: ["Hamburg"],
    description: "MJ – Das Michael Jackson Musical in Hamburg: Erlebe die legendären Moves und Welthits des King of Pop live auf der Bühne. Tony Award-prämierte Produktion im Stage Theater an der Elbe. Tickets ab 56,99 €.",
    detailHeadline: "DER KING OF POP. LIVE AUF DER BÜHNE.",
    detailDescription: "Seit der Premiere am 1. Dezember 2024 hat sich MJ – Das Michael Jackson Musical zu einem echten Publikumsmagneten entwickelt. In nur 17 Monaten erreichte die Show die Marke von 1 Million Zuschauer:innen in Hamburg – ein Rekord, den zuvor nur Disneys DER KÖNIG DER LÖWEN schaffte.\n\n**Die Geschichte hinter dem Genie**\n\nRund um die Entstehungsgeschichte der legendären \"Dangerous\"-Welttournee 1992 präsentiert MJ einige der beliebtesten und meistverkauften Songs der Musikgeschichte und geht über die einzigartigen Moves und den unverwechselbaren Sound des Stars weit hinaus. Das Bühnenspektakel bietet einen seltenen Einblick in den kreativen Geist und die Zusammenarbeit, die Michael Jackson in den Status einer Legende katapultiert haben.\n\n**Tony Award-prämierte Inszenierung**\n\nInszeniert vom Tony Award- und Olivier Award-ausgezeichneten Regisseur und Choreographen Christopher Wheeldon und der zweifachen Pulitzer-Preisträgerin Lynn Nottage, vereint MJ ein Kreativteam der Weltklasse: Bühnenbild von Derek McLane (\"Moulin Rouge!\"), Lichtdesign von Natasha Katz, Kostümdesign von Paul Tazewell (\"Hamilton\") und Sound Design von Gareth Owen.\n\n**Welterfolg mit über 7 Millionen Zuschauern**\n\nOb am Broadway, im Londoner West End oder auf Touren durch Nordamerika und Australien – weltweit haben bereits mehr als 7 Millionen Zuschauer die Show erlebt. In Hamburg begeistert Benét Monteiro in der Hauptrolle und bringt Michael Jacksons unvergleichliche Energie Abend für Abend auf die Bühne.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UpRmqRVIkjjzYMuW.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MMfJusoYpnBekmtJ.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/xcqDksPPeHsSGXyA.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/qdckxagXlMAWRSWC.webp",
    keyvisualLink: MJ_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: MJ_STAGE_TEXT_LINK_URL,
    eventimUrl: MJ_STAGE_TEXT_LINK_URL,
    awinHeroUrl: MJ_STAGE_TEXT_LINK_URL,
    awinStickyUrl: MJ_STAGE_TEXT_LINK_URL,
    awinBoxUrl: MJ_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "LXl2EgjktuE",
    featured: true,
    tags: ["Ensuite", "Stage Entertainment", "Welthit"],
    uspItems: [
      { icon: "Music", title: "Über 25 legendäre Hits", text: "Thriller, Billie Jean, Smooth Criminal, Beat It und viele mehr – live auf der Bühne" },
      { icon: "Award", title: "Tony Award-prämiert", text: "Ausgezeichnet als beste Choreographie – inszeniert von Christopher Wheeldon" },
      { icon: "Users", title: "1 Million Zuschauer in 17 Monaten", text: "Ein Rekord in Hamburg – zuvor nur vom König der Löwen erreicht" },
      { icon: "Star", title: "Weltklasse-Kreativteam", text: "Bühnenbild, Kostüme und Licht von mehrfachen Tony Award-Gewinnern" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Theater an der Elbe", startDate: "2024-12-01", endDate: "2027-08-29", eventimUrl: MJ_STAGE_TEXT_LINK_URL },
    ],
    // Vorübergehend keine Stimmen zur Show: Verifizierte unabhängige Pressestimmen werden nachgereicht.
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UpRmqRVIkjjzYMuW.webp", alt: "Smooth Criminal – MJ Musical Hamburg (c) Matthew Murphy / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/xcqDksPPeHsSGXyA.webp", alt: "Szenenmotiv Broadway (c) Matthew Murphy" },
      { url: "/images/mj/MJ_HH_Billie_Jean.webp", alt: "Billie Jean – MJ Musical Hamburg (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Handschuh.webp", alt: "Der ikonische Handschuh (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Pressekonferenz.webp", alt: "Ensemble-Szene (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Smooth_Criminal_Neon.webp", alt: "Smooth Criminal Neon-Kulisse (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Smooth_Criminal_2.webp", alt: "Smooth Criminal 2 (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Jackson5.webp", alt: "The Jackson 5 (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Katherine.webp", alt: "Katherine und der junge Michael (c) Matthew Murphy / Stage Entertainment" },
      { url: "/images/mj/MJ_HH_Smooth_Criminal_4.webp", alt: "Smooth Criminal Ensemble (c) Matthew Murphy / Stage Entertainment" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater an der Elbe, Hamburg" },
      { label: "Spielzeit", value: "Seit Dezember 2024 – mindestens bis August 2027" },
      { label: "Showdauer", value: "Ca. 2,5 Stunden inkl. Pause" },
      { label: "Sprache", value: "Songs auf Englisch, Dialoge auf Deutsch" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
      { label: "Tickets ab", value: "56,99 € (bei Stage Entertainment)" },
    ],
    seoTitle: "MJ – Das Michael Jackson Musical Hamburg 2026/2027 | Tickets & Infos",
    seoDescription: "MJ – Das Michael Jackson Musical im Stage Theater an der Elbe Hamburg. Tickets ab 56,99 €. Über 25 Welthits live – Thriller, Billie Jean, Smooth Criminal. Tony Award-prämiert!",
    storyHeadline: "DIE ENTSTEHUNG EINER LEGENDE – HINTER DEN KULISSEN DER DANGEROUS-TOUR",
    storyText: "Das Jahr 1992: Michael Jackson steht vor der größten Herausforderung seiner Karriere. Die \"Dangerous\"-Welttournee soll alles Bisherige übertreffen – doch der Weg dorthin ist gepflastert mit kreativen Konflikten, persönlichen Opfern und dem unbändigen Willen zur Perfektion.\n\nMJ – Das Musical nimmt das Publikum mit hinter die Kulissen dieser legendären Tour-Vorbereitung. Wir erleben einen Künstler, der mit seinem Team ringt, der seine Choreographen an ihre Grenzen treibt und der selbst nie zufrieden ist – bis jeder Move, jeder Ton, jeder Lichtstrahl perfekt sitzt. Es ist die Geschichte eines Genies, das die Welt der Unterhaltung für immer verändert hat.",
    faqItems: [
      { question: "Wo wird MJ – Das Michael Jackson Musical gespielt?", answer: "Das Musical läuft im Stage Theater an der Elbe, Norderelbstraße 8, 20457 Hamburg." },
      { question: "Wie lange läuft die Show noch?", answer: "Tickets sind aktuell bis August 2027 verfügbar. Die hohe Nachfrage spricht für eine weitere Verlängerung." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 56,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über Stage Entertainment sowie direkt auf musicals.de erhältlich." },
      { question: "Ist die Show für Kinder geeignet?", answer: "Die Show ist ab 6 Jahren empfohlen. Kinder unter 3 Jahren haben keinen Zutritt." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 2,5 Stunden inklusive einer Pause." },
      { question: "Wer spielt die Hauptrolle?", answer: "In Hamburg verkörpert Benét Monteiro die Rolle von Michael Jackson." },
      { question: "Welche Songs werden gespielt?", answer: "Über 25 Hits, darunter Thriller, Billie Jean, Smooth Criminal, Beat It, Bad, Wanna Be Startin' Somethin', Don't Stop 'Til You Get Enough und viele mehr." },
    ],
  },

  {
    id: "eiskoenigin",
    experienceCategory: "familie-maerchen-magie",
    slug: "die-eiskoenigin",
    title: "DISNEYS DIE EISKÖNIGIN",
    subtitle: "Das Musical",
    provider: "Stage Entertainment",
    priceFrom: "39,99",
    category: "fester-standort",
    categories: ["fester-standort", "familie", "kinder"],
    city: "Stuttgart",
    venue: "Stage Apollo Theater",
    venuePerCity: { "Stuttgart": "Stage Apollo Theater" },
    cities: ["Stuttgart"],
    description: "Elsas Eismagie, Annas Mut und Olafs Humor – Disneys DIE EISKÖNIGIN verzaubert als spektakuläres Bühnenmusical mit 21 Songs, 154 Kostümen und atemberaubender Bühnentechnik im Stage Apollo Theater Stuttgart.",
    detailHeadline: "LASS JETZT LOS – UND ERLEBE DIE MAGIE!",
    detailDescription: "Seit November 2024 verzaubert Disneys DIE EISKÖNIGIN das Publikum im Stage Apollo Theater Stuttgart – und die Spielzeit wurde bis Januar 2027 verlängert. Ein Zeichen dafür, wie sehr diese Show die Herzen der Menschen berührt.\n\n**Elsa, Anna und die Kraft der Liebe**\n\nElsa besitzt eine magische Kraft, die sie nicht kontrollieren kann. Mit einer Berührung verwandelt sie alles in Eis. Aus Angst, ihrer geliebten Schwester Anna zu schaden, zieht sie sich zurück – bis ein Missgeschick bei der Krönungsfeier ihr Geheimnis enthüllt und sie ins Exil flieht. Anna bricht mutig auf, um ihre Schwester zu finden und das Königreich Arendelle zu retten. Eine Geschichte über Mut, Selbstbestimmung und die besondere Stärke familiärer Bindungen – erzählt mit Herz, Humor und unvergesslicher Musik.\n\n**Spektakel für alle Sinne**\n\nDie Produktion setzt technische Maßstäbe: Eine drei Tonnen schwere LED-Wand mit 4,5 Millionen einzelnen LEDs, 30 Computer für Videoeffekte, 300 Scheinwerfer und 38 fahrbare Kulissenteile erschaffen die mystische Welt von Arendelle. Die 154 handgefertigten Kostüme – darunter Elsas ikonisches Eiskleid mit 18.000 handgenähten Perlen und Kristallen – sind Kunstwerke für sich. Schneemann Olaf und Rentier Sven erwachen durch virtuose Puppenspielkunst nach dem japanischen Bunraku-Stil zum Leben.\n\n**21 Songs – 7 Filmhits und 14 neue Musical-Songs**\n\nZu den bekannten Hits wie \"Lass jetzt los\" (Let It Go), \"Zum ersten Mal seit Ewigkeiten\" und \"Im Sommer\" kommen 14 neue, exklusiv für das Musical komponierte Songs hinzu – darunter das emotionale Duett \"Du bist alles\" und Elsas kraftvolles Solo \"Monster\". Die Musik stammt von Kristen Anderson-Lopez und Robert Lopez, den Oscar-Gewinnern des Welthits \"Let It Go\".",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_Elsa_LetItGo_(c)JohanPersson_a3fe492d.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/rhFeKqfcblXqdBMT.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_ElsaUndAnna_Finale_HoldingHands_(c)JohanPersson_a2fb5b4c.webp",
    mobileHeroBelowHeader: true,
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/bIQBYuqQLNsyvCum.webp",
    keyvisualLink: EISKOENIGIN_STAGE_SHOW_PAGE_URL,
    eventimUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL,
    ticketCtaUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL,
    awinHeroUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL,
    awinStickyUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL,
    awinBoxUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL,
    featured: true,
    tags: ["Familie", "Disney", "Ensuite"],
    sale: {
      label: "SALE",
      discount: "BIS 15 %",
      note: "Bis zu 15 % Rabatt auf ausgewählte Vorstellungen sichern.*",
    },
    youtubeTrailerId: "cwLZ_5EML5U",
    uspItems: [
      { icon: "Sparkles", title: "Disney-Magie live erleben", text: "Elsa, Anna, Olaf und Sven auf der Bühne – mit atemberaubender Bühnentechnik" },
      { icon: "Music", title: "21 unvergessliche Songs", text: "\"Lass jetzt los\" und 14 neue Musical-Songs von Oscar-Gewinnern" },
      { icon: "Star", title: "Tony Award-nominiert", text: "Broadway-Welterfolg mit 8 internationalen Produktionen und Millionen Fans" },
      { icon: "Users", title: "Perfekt für die ganze Familie", text: "Empfohlen ab 4 Jahren – ein Erlebnis für Kinder und Erwachsene" },
    ],
    tourDates: [
      { city: "Stuttgart", venue: "Stage Apollo Theater", startDate: "2024-11-08", endDate: "2027-01-31", eventimUrl: EISKOENIGIN_STAGE_TEXT_LINK_URL },
    ],
    // Vorübergehend keine Stimmen zur Show: Verifizierte unabhängige Pressestimmen werden nachgereicht.
    gallery: [
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_Elsa_LetItGo_(c)JohanPersson_a3fe492d.webp", alt: "Elsa – Let It Go (c) Johan Persson / Stage Entertainment" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_ElsaUndAnna_Finale_HoldingHands_(c)JohanPersson_a2fb5b4c.webp", alt: "Elsa und Anna im Finale (c) Johan Persson / Stage Entertainment" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_AnnaUndElsaUndOlaf_(c)JohanPersson_c8a101f3.webp", alt: "Anna, Elsa und Olaf (c) Johan Persson / Stage Entertainment" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_LoveIsAnOpenDoor_(c)JohanPersson_9ac6f2d3.webp", alt: "Anna und Hans – Love Is An Open Door (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/HketTfXlZltwkQoG.webp", alt: "Kristoff und Sven (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/eKSSnOasjtCgcLfl.webp", alt: "Olaf träumt vom Sommer (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/IDxFmyrSxhXPnTsk.webp", alt: "Anna – Kim Fölmli (c) Johan Persson / Stage Entertainment" },
      { url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/SE_EIS_2026_Elsa_Kroenung_94e5905c.webp", alt: "Elsa – Krönung (c) Johan Persson / Stage Entertainment" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Apollo Theater Stuttgart" },
      { label: "Spielzeit", value: "November 2024 bis Januar 2027" },
      { label: "Showdauer", value: "Ca. 2,5 Stunden inkl. Pause" },
      { label: "Sprache", value: "Alle Dialoge und Songs auf Deutsch" },
      { label: "Altersempfehlung", value: "Ab 4 Jahren" },
      { label: "Tickets ab", value: "39,99 € (bei Stage Entertainment)" },
    ],
    seoTitle: "Disneys Die Eiskönigin Musical Stuttgart 2026/2027 | Tickets & Infos",
    seoDescription: "Disneys DIE EISKÖNIGIN – Das Musical im Stage Apollo Theater Stuttgart. Tickets ab 39,99 €. Elsa, Anna, Olaf live auf der Bühne – noch bis Januar 2027!",
    storyHeadline: "EIN KÖNIGREICH AUS EIS – UND DIE LIEBE, DIE ES RETTET",
    storyText: "Das Königreich Arendelle feiert die Krönung von Prinzessin Elsa – doch die Feierlichkeiten enden abrupt, als Elsas geheime Eismagie außer Kontrolle gerät. In einem Moment der Panik verwandelt sie das gesamte Königreich in eine eisige Winterlandschaft und flieht in die Berge, um niemanden mehr zu gefährden.\n\nIhre jüngere Schwester Anna lässt sich davon nicht aufhalten. Gemeinsam mit dem Eislieferanten Kristoff, seinem treuen Rentier Sven und dem lebensfrohen Schneemann Olaf bricht sie auf, um Elsa zu finden und den ewigen Winter zu beenden. Was sie dabei lernt: Wahre Liebe ist nicht das, was sie erwartet hat – und manchmal ist die stärkste Magie von allen die Kraft, die zwischen Schwestern besteht.",
    faqItems: [
      { question: "Wo wird Disneys Die Eiskönigin gespielt?", answer: "Das Musical läuft im Stage Apollo Theater im SI-Centrum Stuttgart, Plieninger Straße 100, 70567 Stuttgart." },
      { question: "Wie lange läuft die Show noch?", answer: "Die Spielzeit wurde bis zum 31. Januar 2027 verlängert." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 39,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über Stage Entertainment sowie direkt auf musicals.de erhältlich." },
      { question: "Ist die Show für Kinder geeignet?", answer: "Ja, die Show ist ab 4 Jahren empfohlen und ein echtes Erlebnis für die ganze Familie." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 2,5 Stunden inklusive einer Pause." },
      { question: "Gibt es eine Live-Band?", answer: "Ja, das Musical wird von einem Live-Orchester unter der Leitung von Leif Klinkhardt begleitet." },
      { question: "Wer hat die Musik komponiert?", answer: "Die Musik stammt von Kristen Anderson-Lopez und Robert Lopez, die für \"Let It Go\" den Oscar als bester Song gewannen." },
    ],
  },
  {
    id: "tarzan",
    experienceCategory: "blockbuster-spektakel",
    slug: "disneys-musical-tarzan",
    title: "DISNEYS MUSICAL TARZAN",
    subtitle: "",
    provider: "Stage Entertainment",
    priceFrom: "66,99",
    category: "ensuite",
    categories: ["fester-standort", "familie", "kinder"],
    city: "Hamburg",
    venue: "Stage Theater Neue Flora",
    venuePerCity: { "Hamburg": "Stage Theater Neue Flora" },
    cities: ["Hamburg"],
    description: "Disneys Musical TARZAN in Hamburg: Erlebe das spektakulärste Musical unserer Zeit mit atemberaubender 360°-Luftakrobatik und der Oscar-prämierten Musik von Phil Collins. Nur noch bis Oktober im Stage Theater Neue Flora. Tickets ab 66,99 €.",
    detailHeadline: "DAS SPEKTAKULÄRSTE MUSICAL UNSERER ZEIT.",
    detailDescription: "Hamburg macht sich bereit für das Wiedersehen mit einem Publikumsliebling: Disneys Musical TARZAN ist zurück in der Stadt, in der 2008 alles begann. Im Stage Theater Neue Flora erleben Sie die einzigartige 360°-Inszenierung, die über 5 Millionen Gäste in Deutschland begeistert hat – nur noch bis Oktober 2026.\n\n**Luftakrobatik, die keine Grenzen kennt**\n\nDie Darsteller spielen nicht nur vor Ihnen auf der Bühne, sondern auch neben und über Ihnen. An Lianen schwingen sie sich über Ihren Köpfen von Wipfel zu Wipfel und legen dabei bis zu 30 Meter lange Flugbahnen zurück. Rund 300 Flugeinsätze hält die Show bereit – allein der Titelheld Tarzan verbringt 80 Prozent der Vorstellung in luftigen Höhen. Ein Mittendrin-Erlebnis, das es so kein zweites Mal gibt.\n\n**Oscar-prämierte Musik von Phil Collins**\n\nDie ergreifende Ballade \"Dir gehört mein Herz\" wurde mit einem Grammy und einem Oscar ausgezeichnet. Dazu kommen Hits wie \"Zwei Welten\", \"Du brauchst einen Freund\" und \"Fremde wie ich\" – Songs, die unter die Haut gehen. Phil Collins war maßgeblich an der deutschen Fassung beteiligt und nennt TARZAN sein \"Baby\".\n\n**Eine Geschichte, die seit über 100 Jahren begeistert**\n\nDie bezaubernde Geschichte vom Waisenkind, das im Dschungel von Affen aufgezogen wird und sich als junger Mann in die schöne Jane verliebt, berührt Alt und Jung gleichermaßen. Tarzan muss sich entscheiden: Bleibt er bei seiner Affenfamilie – oder folgt er seiner Liebe in die Welt der Menschen?",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wpVGMFKFqDqYEgHM.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/oFgcKHmyWnZiwaCN.webp",
    homepageArtworkObjectPosition: "center 70%",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UPaxRkIBJWHDqkma.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/iDXROukExICqyrJm.webp",
    keyvisualLink: TARZAN_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: TARZAN_STAGE_TEXT_LINK_URL,
    eventimUrl: TARZAN_STAGE_TEXT_LINK_URL,
    awinHeroUrl: TARZAN_STAGE_TEXT_LINK_URL,
    awinStickyUrl: TARZAN_STAGE_TEXT_LINK_URL,
    awinBoxUrl: TARZAN_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "-N3CbbBAyMM",
    featured: false,
    tags: ["Disney", "Familie", "Ensuite"],
    sale: {
      label: "SALE",
      discount: "BIS 40 %",
      note: "Bis zu 40 % Rabatt auf ausgewählte Abschiedsvorstellungen sichern.*",
    },
    uspItems: [
      { icon: "Wind", title: "Einzigartige 360°-Luftakrobatik", text: "300 Flugeinsätze, bis zu 30m Flugbahnen – Tarzan verbringt 80% der Show in der Luft" },
      { icon: "Music", title: "Oscar-prämierte Musik von Phil Collins", text: "\"Dir gehört mein Herz\", \"Zwei Welten\" und weitere unvergessliche Hits" },
      { icon: "Users", title: "Über 5 Millionen Gäste in Deutschland", text: "Seit der Europapremiere 2008 in Hamburg ein Publikumsmagnet" },
      { icon: "Clock", title: "Nur noch bis Oktober 2026", text: "Das Comeback in Hamburg ist zeitlich begrenzt – jetzt Tickets sichern" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Theater Neue Flora", startDate: "2025-10-01", endDate: "2026-10-31", eventimUrl: TARZAN_STAGE_TEXT_LINK_URL },
    ],
    quotes: [
      { text: "Diese Luftakrobatik ist einzigartig!", source: "Freundin" },
      { text: "Disney eröffnet mit Tarzan eine neue Theaterdimension.", source: "ZDF" },
    ],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/wpVGMFKFqDqYEgHM.webp", alt: "Tarzan – Terence van der Loo (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/loIrvhkOlSupGgtR.webp", alt: "Tarzan und Jane (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UPaxRkIBJWHDqkma.webp", alt: "Jane und Tarzan – Szene Fremde wie ich (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/vyoWWEgnLecNIAwT.webp", alt: "Die Affen (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/rfFsLDfLwQASWPQf.webp", alt: "Kala und Kerchak (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/fzZcSHQOpBqDNmAZ.webp", alt: "Jane im Dschungel – Vajen van den Bosch (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/shcOKYTsBBpIsqUe.webp", alt: "Wasserfall-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/FCLbatHalmiWGfBI.webp", alt: "Erste Begegnung (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/kGwyXMRnAaeUhZTj.webp", alt: "Affen-Ensemble (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/nVVrpIfloDoQJrTs.webp", alt: "Jane im Dschungel (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RRoXCLZaTDUmxYbR.webp", alt: "Jane Portrait (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/VxaTqrznDmLXFucv.webp", alt: "Kala und Jane (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/aOmayKbCcxskubeW.webp", alt: "Terk (c) Johan Persson / Stage Entertainment" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/vfKHBldjsFkTxFwx.webp", alt: "Tarzan 2023 (c) Johan Persson / Stage Entertainment" },
      { url: "/images/tarzan/tarzan-neue-flora.webp", alt: "Stage Theater Neue Flora – Theaterbranding (c) Stage Entertainment" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater Neue Flora, Hamburg" },
      { label: "Spielzeit", value: "Herbst 2025 – Oktober 2026" },
      { label: "Showdauer", value: "Ca. 2 Stunden 50 Minuten inkl. Pause" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
      { label: "Tickets ab", value: "66,99 € (bei Stage Entertainment)" },
    ],
    seoTitle: "Disneys Musical TARZAN Hamburg 2025/2026 | Tickets & Infos",
    seoDescription: "Disneys Musical TARZAN im Stage Theater Neue Flora Hamburg. Tickets ab 66,99 €. Einzigartige 360°-Luftakrobatik und Oscar-prämierte Musik von Phil Collins. Nur noch bis Oktober 2026!",
    storyHeadline: "ZWEI WELTEN – EINE LIEBE: DIE GESCHICHTE VON TARZAN",
    storyText: "Tarzan wird als Waisenkind von der Gorilladame Kala im Dschungel aufgezogen. Obwohl er anders aussieht als seine Affenfamilie, wächst er zu einem starken jungen Mann heran, der sich im Urwald zuhause fühlt. Doch als eines Tages die Forscherin Jane mit ihrem Vater Professor Porter und dem zwielichtigen Jäger Clayton im Dschungel auftaucht, verändert sich Tarzans Welt für immer.\n\nZum ersten Mal begegnet er einem Menschen – und erkennt, dass er selbst einer ist. Zwischen Tarzan und Jane entsteht eine tiefe Verbindung, die beide Welten zusammenbringt. Doch Tarzan steht vor der schwersten Entscheidung seines Lebens: Soll er bei seiner Affenfamilie bleiben, die ihn großgezogen hat? Oder folgt er seiner Liebe zu Jane in die Welt der Menschen?\n\nEine zeitlose Geschichte über Zugehörigkeit, Identität und die Kraft der Liebe – erzählt mit atemberaubender Akrobatik und der unvergesslichen Musik von Phil Collins.",
    faqItems: [
      { question: "Wo wird Disneys Musical TARZAN gespielt?", answer: "Das Musical läuft im Stage Theater Neue Flora, Stresemannstraße 163, 20257 Hamburg." },
      { question: "Wie lange läuft die Show noch?", answer: "Disneys Musical TARZAN ist nur noch bis Oktober 2026 in Hamburg zu sehen – ein zeitlich begrenztes Comeback." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 66,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über Stage Entertainment sowie direkt auf stage-entertainment.de erhältlich." },
      { question: "Ist die Show für Kinder geeignet?", answer: "Das Musical wird ab 6 Jahren empfohlen. Grundsätzlich ist der Einlass ab 3 Jahren gestattet." },
      { question: "Wie lange dauert die Vorstellung?", answer: "Die Vorstellung dauert ca. 2 Stunden und 50 Minuten inklusive einer Pause." },
      { question: "Was macht TARZAN so besonders?", answer: "Die einzigartige 360°-Inszenierung mit rund 300 Flugeinsätzen macht das ganze Theater zur Bühne. Tarzan verbringt 80% der Show in der Luft – ein Mittendrin-Erlebnis, das es so kein zweites Mal gibt." },
      { question: "Auf welcher Sprache ist das Musical?", answer: "Das Musical wird auf Deutsch aufgeführt." },
    ],
  },
  {
    id: "ziz",
    experienceCategory: "pop-rock-filmhits",
    slug: "zurueck-in-die-zukunft-das-musical",
    title: "ZURÜCK IN DIE ZUKUNFT",
    subtitle: "DAS MUSICAL",
    provider: "Stage Entertainment",
    priceFrom: "44,79",
    category: "ensuite",
    categories: ["fester-standort", "familie"],
    city: "Hamburg",
    venue: "Stage Operettenhaus",
    venuePerCity: { "Hamburg": "Stage Operettenhaus" },
    cities: ["Hamburg"],
    description: "ZURÜCK IN DIE ZUKUNFT – Das Musical in Hamburg: Erlebe den Kult-Film der 80er als preisgekröntes Musical-Spektakel mit dem legendären DeLorean live auf der Bühne. Deutschlandpremiere im Stage Operettenhaus. Tickets ab 44,79 €.",
    detailHeadline: "DER FLUXKOMPENSATOR IST AKTIVIERT!",
    detailDescription: "Synchronisiert Eure Uhren und reist mit Marty McFly, Doc Brown und dem kultigen DeLorean in ZURÜCK IN DIE ZUKUNFT – Das Musical zurück ins Jahr 1985. Die preisgekrönte Musical-Sensation feiert ihre Deutschlandpremiere im Hamburger Stage Operettenhaus – und bringt den Kult-Film der 80er Jahre als elektrisierendes Bühnenerlebnis nach Deutschland.\n\n**Nah am Original – mit Musical-Power**\n\nAls Marty McFly sich in einer Zeitmaschine ins Jahr 1955 zurückversetzt, ändert er versehentlich den Lauf der Geschichte. Er befindet sich in einem Wettlauf gegen die Zeit, um die Gegenwart in Ordnung zu bringen, der Vergangenheit zu entkommen und sich selbst… Zurück in die Zukunft zu schicken. Das mehrfach ausgezeichnete Musical bleibt mit seinen witzigen Dialogen nah am Original und präsentiert die Hits des Blockbusters, darunter The Power of Love (Huey Lewis & The News), Earth Angel (Marvin Berry & The Starlighters) und Johnny B. Goode (Chuck Berry).\n\n**Bühneneffekte der Extraklasse**\n\nGroßartiges Grafik- und Lichtdesign mit Bühneneffekten der Extraklasse machen diese Show zu einem atemberaubenden Musicalereignis. Das Publikum ist live dabei, wenn Marty und Doc mit 140 km/h durch das Gewitter über die Bühne rasen, knapp entkommen und das Zeit-Raum-Kontinuum durchbrechen. Besonders beeindruckend: Der lebensgroße DeLorean!\n\n**Ein Musical für die ganze Familie**\n\nSpätestens, wenn das spektakuläre Musical 140 km/h erreicht, wird nach unseren Berechnungen die ganze Familie begeistert sein. Legt Eure Zielzeit für Hamburg fest und macht Euch bereit für das elektrisierende Musical-Spektakel!",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/sjYzToMOFPexowOo.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/EnQJZmmBzIEcgfiD.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MSKoPeryKNSFRcuH.webp",
    keyvisual: "/images/ziz/ziz-keyvisual.webp",
    keyvisualLink: ZIZ_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: ZIZ_STAGE_TEXT_LINK_URL,
    eventimUrl: ZIZ_STAGE_TEXT_LINK_URL,
    awinHeroUrl: ZIZ_STAGE_TEXT_LINK_URL,
    awinStickyUrl: ZIZ_STAGE_TEXT_LINK_URL,
    awinBoxUrl: ZIZ_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "sTGDPyXsJRI",
    featured: true,
    tags: ["Film", "Familie", "Ensuite", "80er"],
    uspItems: [
      { icon: "Zap", title: "Der legendäre DeLorean live auf der Bühne", text: "Erlebe die ikonische Zeitmaschine in Lebensgröße – mit 140 km/h durch das Gewitter!" },
      { icon: "Music", title: "Hits aus dem Kult-Film", text: "The Power of Love, Johnny B. Goode, Earth Angel und weitere unvergessliche Songs" },
      { icon: "Award", title: "Preisgekröntes Musical", text: "Mehrfach ausgezeichnet – vom Londoner West End direkt nach Hamburg" },
      { icon: "Users", title: "Spaß für die ganze Familie", text: "Ein elektrisierendes Spektakel, das Generationen verbindet" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Operettenhaus", startDate: "2026-03-01", endDate: "2027-12-31", eventimUrl: ZIZ_STAGE_TEXT_LINK_URL },
    ],
    seasonAnnouncements: [
      {
        city: "Stuttgart",
        venue: "Stage Palladium Theater",
        startDate: "2027-10-05",
        premiereDate: "2027-10-12",
        displayLabel: "Ab Oktober 2027",
        note: "Previews ab 05.10.2027, Premiere am 12.10.2027. Der Vorverkauf läuft bereits.",
        campaignGroupId: "26229530",
      },
    ],
    quotes: [
      { text: "Die Bühneneffekte sind atemberaubend – wenn der DeLorean losfährt, hält das ganze Publikum den Atem an.", source: "Musical1" },
      { text: "Nah am Original, aber mit eigenem Musical-Charme. Ein Muss für alle 80er-Fans!", source: "Musicalzentrale" },
    ],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/qxAugxHPBlqjGTbi.webp", alt: "Caden Brauch als Marty McFly (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/bhjngddROxOqJZID.webp", alt: "Marty McFly und Doc Brown (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/sjYzToMOFPexowOo.webp", alt: "Marty McFly und Company (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/MSKoPeryKNSFRcuH.webp", alt: "Marty McFly und Company (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/VJcBKStDsQPPTOOa.webp", alt: "Marty McFly und Company (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/soqVxHFOIvzEsRje.webp", alt: "Marty McFly und Jennifer Parker (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/TnOThvpGoTKKtShu.webp", alt: "Marty McFly und Jennifer Parker (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/EBszPAHCXVXmJKAM.webp", alt: "George McFly und Marty McFly (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/fQhxdSqJiaEAWwKs.webp", alt: "Lorraine Baines, George McFly und Company (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RCDqJsMpsGVbBBWp.webp", alt: "Die McFly-Familie (c) Matt Crockett" },
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/gxCERcOzoXbRTVlL.webp", alt: "Marty McFly und Doc Brown (c) Matt Crockett" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Operettenhaus, Hamburg" },
      { label: "Spielzeit", value: "Ab Frühjahr 2026 (Deutschlandpremiere)" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Altersempfehlung", value: "Ab 6 Jahren" },
      { label: "Tickets ab", value: "44,79 € (bei Stage Entertainment)" },
    ],
    seoTitle: "ZURÜCK IN DIE ZUKUNFT – Das Musical Hamburg 2026 | Tickets & Infos",
    seoDescription: "ZURÜCK IN DIE ZUKUNFT – Das Musical im Stage Operettenhaus Hamburg. Tickets ab 44,79 €. Deutschlandpremiere 2026 mit dem legendären DeLorean, Hits aus dem Kult-Film und Bühneneffekten der Extraklasse.",
    storyHeadline: "WILLKOMMEN IN HILL VALLEY – DIE GESCHICHTE",
    storyText: "Als der Teenager Marty McFly in einer von dem exzentrischen Wissenschaftler Doc Brown gebauten Zeitmaschine – einem umgebauten DeLorean – versehentlich ins Jahr 1955 zurückversetzt wird, verändert er den Lauf der Geschichte. Seine Eltern lernen sich nicht kennen, und Marty droht aus der Existenz zu verschwinden.\n\nNun beginnt ein Wettlauf mit der Zeit: Marty muss seine Eltern zusammenbringen, den Lauf der Geschichte korrigieren und einen Weg finden, sich selbst zurück in die Zukunft zu schicken – bevor es zu spät ist. Dabei hilft ihm der junge Doc Brown, der von Martys Zeitreise-Geschichte zunächst nichts wissen will.\n\nEine Geschichte über Freundschaft, Familie und den Mut, sein Schicksal selbst in die Hand zu nehmen – verpackt in ein elektrisierendes Musical-Spektakel mit legendärer Filmmusik.",
    faqItems: [
      { question: "Wo wird ZURÜCK IN DIE ZUKUNFT – Das Musical gespielt?", answer: "Die Hamburger Produktion spielt im Stage Operettenhaus, Spielbudenplatz 1, 20359 Hamburg. Ab Oktober 2027 kommt das Musical außerdem ins Stage Palladium Theater Stuttgart." },
      { question: "Ab wann läuft ZURÜCK IN DIE ZUKUNFT in Stuttgart?", answer: "Im Stage Palladium Theater Stuttgart beginnen die Previews am 05.10.2027; die Premiere ist am 12.10.2027. Der Vorverkauf ist bereits gestartet. Ein endgültiges Spielzeitende ist noch nicht angekündigt." },
      { question: "Ab wann ist das Musical in Hamburg zu sehen?", answer: "Die Hamburger Produktion ist seit Frühjahr 2026 im Stage Operettenhaus zu sehen. Tickets sind für die verfügbaren Vorstellungen erhältlich." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 44,79 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über Stage Entertainment sowie direkt auf stage-entertainment.de erhältlich." },
      { question: "Ist die Show für Kinder geeignet?", answer: "Das Musical wird ab 6 Jahren empfohlen und ist ein Spaß für die ganze Familie." },
      { question: "Welche Songs sind im Musical zu hören?", answer: "Das Musical enthält die Hits des Films wie The Power of Love (Huey Lewis & The News), Earth Angel und Johnny B. Goode sowie neue Musical-Songs." },
      { question: "Was macht das Musical so besonders?", answer: "Der lebensgroße DeLorean auf der Bühne, spektakuläre Licht- und Bühneneffekte und die originalgetreue Inszenierung machen die Show zu einem einzigartigen Erlebnis." },
      { question: "Auf welcher Sprache ist das Musical?", answer: "Das Musical wird auf Deutsch aufgeführt." },
    ],
  },
  {
    id: "teufel-traegt-prada",
    experienceCategory: "besondere-geschichten",
    slug: "der-teufel-traegt-prada-das-musical",
    title: "DER TEUFEL TRÄGT PRADA",
    subtitle: "",
    provider: "Stage Entertainment",
    priceFrom: "46,99",
    category: "ensuite",
    categories: ["fester-standort"],
    city: "Hamburg",
    venue: "Stage Theater an der Elbe",
    venuePerCity: { "Hamburg": "Stage Theater an der Elbe" },
    cities: ["Hamburg"],
    description: "DER TEUFEL TRÄGT PRADA – Das Musical in Hamburg: Glamourös, scharf und überragend! Mit Songs von Elton John und opulentem Mode-Glamour ab Dezember 2026 im Stage Theater an der Elbe. Tickets ab 46,99 €.",
    detailHeadline: "GLAMOURÖS. SCHARF. ÜBERRAGEND.",
    detailDescription: "DER TEUFEL TRÄGT PRADA – Das Musical ist \"Eine atemberaubende Show!\" (Lily Collins). Glamourös. Scharf. Überragend. Das Musical kommt nach einem erfolgreichen Start am Londoner West End nach Hamburg. Mit mitreißenden Songs von Weltstar Elton John, scharfem Witz und purem Mode-Glamour erobert es ab Dezember 2026 die Musicalstadt.\n\n**Von der Redaktion auf den Laufsteg**\n\nBasierend auf dem legendären Film aus den 2000ern und dem Bestseller-Roman von Lauren Weisberger verspricht diese Show einen teuflisch guten Abend voller Mode, Macht und Emotionen. Die frischgebackene Journalistin Andy Sachs ergattert einen Job beim renommierten Modemagazin Runway – und arbeitet fortan für die gefürchtetste Ikone der Modewelt: Chefredakteurin Miranda Priestly.\n\n**Ein gnadenloser Balanceakt**\n\nUm deren unmögliche Forderungen zu erfüllen, opfert Andy ihr Privatleben und lässt sich zunehmend von einer glamourösen Welt verführen, die sie einst verachtet hat. Ihr Job beim Modemagazin wird zu einem gnadenlosen Balanceakt zwischen Selbstverwirklichung, Loyalität und persönlichem Glück. Doch wie weit ist sie bereit zu gehen, um erfolgreich zu sein?\n\n**Musical der Extraklasse**\n\nSpektakuläre Mode, pointierte Dialoge und mitreißende Choreografien machen DER TEUFEL TRÄGT PRADA zu einem Musical der Extraklasse. Die Songtexte stammen von Shaina Taub und Mark Sonnenblick, das Buch von Lauren Weisberger und Kate Wetherhead, und Regie & Choreografie verantwortet der dreifache Tony-Award-Gewinner Jerry Mitchell (Kinky Boots, Legally Blonde, Pretty Woman, Hairspray).",
    image: "/images/prada/prada-fashionshow.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/aHolZcexRRLBwXpv.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "/images/prada/prada-miranda-ensemble.webp",
    keyvisual: "/images/prada/prada-keyvisual.webp",
    keyvisualLink: PRADA_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: PRADA_STAGE_TEXT_LINK_URL,
    eventimUrl: PRADA_STAGE_TEXT_LINK_URL,
    awinHeroUrl: PRADA_STAGE_TEXT_LINK_URL,
    awinStickyUrl: PRADA_STAGE_TEXT_LINK_URL,
    awinBoxUrl: PRADA_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "saissbQkgjA",
    featured: true,
    tags: ["Glamour", "Komödie", "Elton John"],
    uspItems: [
      { icon: "Music", title: "Songs von Elton John", text: "Mitreißende Musik vom legendären Weltstar – exklusiv für dieses Musical komponiert" },
      { icon: "Sparkles", title: "Spektakuläre Mode auf der Bühne", text: "Opulente Kostüme und glamouröse Laufsteg-Szenen – ein Fest für die Augen" },
      { icon: "Award", title: "West End-Erfolg", text: "Nach triumphaler Premiere in London jetzt endlich auf Deutsch in Hamburg" },
      { icon: "Star", title: "Regie von Jerry Mitchell", text: "Dreifacher Tony-Award-Gewinner (Kinky Boots, Legally Blonde, Pretty Woman)" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Theater an der Elbe", startDate: "2026-12-12", endDate: "2027-08-29", eventimUrl: PRADA_STAGE_TEXT_LINK_URL },
    ],
    quotes: [
      { text: "Spektakuläre Mode", source: "Vogue" },
    ],
    gallery: [
      { url: "/images/prada/prada-fashionshow.webp", alt: "Fashion Show Szene (c) Matt Crockett" },
      { url: "/images/prada/prada-miranda-ensemble.webp", alt: "Miranda Priestly und Ensemble (c) Matt Crockett" },
      { url: "/images/prada/prada-miranda-throne.webp", alt: "Miranda Priestly – dramatische Szene (c) Matt Crockett" },
      { url: "/images/prada/prada-andy-ensemble.webp", alt: "Andy Sachs und Ensemble (c) Matt Crockett" },
      { url: "/images/prada/prada-andy-office.webp", alt: "Andy im Runway-Büro (c) Matt Crockett" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater an der Elbe, Hamburg" },
      { label: "Spielzeit", value: "12. Dezember 2026 – 29. August 2027" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Musik", value: "Elton John" },
      { label: "Tickets ab", value: "46,99 € (bei Stage Entertainment)" },
    ],
    seoTitle: "DER TEUFEL TRÄGT PRADA – Das Musical Hamburg 2026 | Tickets & Infos",
    seoDescription: "DER TEUFEL TRÄGT PRADA – Das Musical im Stage Theater an der Elbe Hamburg. Tickets ab 46,99 €. Mit Songs von Elton John, spektakulärer Mode und dem West End-Erfolg ab Dezember 2026.",
    storyHeadline: "WILLKOMMEN BEI RUNWAY – DIE GESCHICHTE",
    storyText: "Die frischgebackene Journalistin Andy Sachs ergattert einen Job beim renommierten Modemagazin Runway – und arbeitet fortan für die gefürchtetste Ikone der Modewelt: Chefredakteurin Miranda Priestly. Um deren unmögliche Forderungen zu erfüllen, opfert Andy ihr Privatleben und lässt sich zunehmend von einer glamourösen Welt verführen, die sie einst verachtet hat.\n\nIhr Job beim Modemagazin wird zu einem gnadenlosen Balanceakt zwischen Selbstverwirklichung, Loyalität und persönlichem Glück. Doch wie weit ist sie bereit zu gehen, um erfolgreich zu sein? Und lohnt es sich, dafür die eigene Seele zu verkaufen?\n\nEine Geschichte über Ambitionen, Selbstfindung und die Frage, was wirklich zählt im Leben – verpackt in ein glamouröses Musical-Spektakel mit der Musik von Elton John.",
    faqItems: [
      { question: "Wo wird DER TEUFEL TRÄGT PRADA – Das Musical gespielt?", answer: "Das Musical läuft im Stage Theater an der Elbe in Hamburg." },
      { question: "Ab wann ist das Musical in Hamburg zu sehen?", answer: "Die Deutschlandpremiere ist am 12. Dezember 2026. Tickets sind bereits im Vorverkauf erhältlich." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 46,99 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wo kann ich Tickets kaufen?", answer: "Tickets sind direkt über Stage Entertainment sowie direkt auf stage-entertainment.de erhältlich." },
      { question: "Wer hat die Musik geschrieben?", answer: "Die Musik stammt von Weltstar Elton John. Die Songtexte schrieben Shaina Taub und Mark Sonnenblick." },
      { question: "Worauf basiert das Musical?", answer: "Das Musical basiert auf dem gleichnamigen Bestseller-Roman von Lauren Weisberger und dem legendären Film mit Meryl Streep und Anne Hathaway." },
      { question: "Wer führt Regie?", answer: "Regie und Choreografie verantwortet Jerry Mitchell, dreifacher Tony-Award-Gewinner (Kinky Boots, Legally Blonde, Pretty Woman, Hairspray)." },
      { question: "Auf welcher Sprache ist das Musical?", answer: "Das Musical wird auf Deutsch aufgeführt." },
    ],
  },
  {
    id: "die-amme",
    slug: "die-amme",
    title: "DIE AMME",
    subtitle: "Das Musical",
    provider: "Stage Entertainment",
    city: "Berlin",
    venue: "Stage Theater des Westens",
    priceFrom: "32,49",
    category: "fester-standort",
    categories: ["fester-standort", "erwachsene"],
    cities: ["Berlin"],
    description: "DIE AMME – Das Musical in Berlin: Steffi Irmen packt aus! Die lustigste Show der Stadt mit den größten Hits von Peter Plate & Ulf Leo Sommer. Tickets ab 32,49 €.",
    detailHeadline: "DIE AMME PACKT AUS – DIE LUSTIGSTE SHOW DER STADT!",
    detailDescription: "Diese Show dürfen Sie nicht verpassen! Steffi Irmen, der Star des Theaters des Westens (Romeo & Julia / Ku'damm 59), schlüpft in ihre wohl kultigste Rolle: Die Amme. Und diesmal erfahren wir die wahre Geschichte von Romeo und Julia – und das mit einer gehörigen Portion Humor. Steffi Irmen deckt auf, was Shakespeare uns verschwiegen hat, und sorgt dafür, dass kein Auge trocken bleibt.\n\n**Musikalische Highlights inklusive!**\n\nMit den größten Hits aus 35 Jahren der Erfolgs-Komponisten Peter Plate und Ulf Leo Sommer – von \"Ich bin ich\" bis \"Vincent\". Und natürlich dürfen auch brandneue Songs aus der Feder der beiden nicht fehlen.\n\n**Showtime im Theater des Westens**\n\nJeden Freitag heißt es im Theater des Westens: Lachen, weinen und staunen. Die Amme nimmt das Publikum mit auf eine Reise durch die wahre Geschichte von Romeo und Julia – voller Überraschungen, Emotionen und unvergesslicher Musik-Momente.\n\nLustigster Abend des Jahres garantiert – Seien Sie dabei!",
    image: "/images/die-amme/die-amme-szene-03.webp",
    heroImage: "/images/die-amme/die-amme-szene-05.webp",
    eventimUrl: "https://www.stage-entertainment.de/musicals-shows/der-teufel-traegt-prada-hamburg",
    awinHeroUrl: "https://www.stage-entertainment.de/musicals-shows/der-teufel-traegt-prada-hamburg",
    awinStickyUrl: "https://www.stage-entertainment.de/musicals-shows/der-teufel-traegt-prada-hamburg",
    awinBoxUrl: "https://www.stage-entertainment.de/musicals-shows/der-teufel-traegt-prada-hamburg",
    keyvisual: "/images/die-amme/die-amme-keyvisual.webp",
    keyvisualLink: "https://www.stage-entertainment.de/musicals-shows/der-teufel-traegt-prada-hamburg",
    gallery: [
      { url: "/images/die-amme/die-amme-szene-01.webp", alt: "Die Amme mit karierter Tischdecke" },
      { url: "/images/die-amme/die-amme-szene-02.webp", alt: "Steffi Irmen als Die Amme – emotionaler Moment" },
      { url: "/images/die-amme/die-amme-szene-03.webp", alt: "Die Amme auf dem Tisch liegend" },
      { url: "/images/die-amme/die-amme-szene-04.webp", alt: "Die Amme mit Haube" },
      { url: "/images/die-amme/die-amme-szene-05.webp", alt: "Die Amme mit Baby" },
      { url: "/images/die-amme/die-amme-szene-06.webp", alt: "Die Amme im Spotlight" },
      { url: "/images/die-amme/die-amme-szene-07.webp", alt: "Die Amme mit Tablett" },
      { url: "/images/die-amme/die-amme-szene-08.webp", alt: "Die Amme auf dem Stuhl" },
      { url: "/images/die-amme/die-amme-theater.webp", alt: "Theater des Westens mit Die Amme Plakaten" },
    ],
    youtubeTrailerId: "HkAeCFClDFg",
    featured: false,
    tags: ["Komödie", "Plate & Sommer", "Herz & Humor"],
    showFacts: [
      { label: "Spielort", value: "Stage Theater des Westens, Berlin" },
      { label: "Spielzeit", value: "Bis Juli 2026" },
      { label: "Tickets ab", value: "32,49 € (auf Eventim)" },
      { label: "Dauer", value: "ca. 2 Stunden (inkl. Pause)" },
      { label: "Sprache", value: "Deutsch" },
    ],
    uspItems: [
      { icon: "Music", title: "Hits von Plate & Sommer", text: "Die größten Hits aus 35 Jahren – von \"Ich bin ich\" bis \"Vincent\" plus brandneue Songs" },
      { icon: "Laugh", title: "Lachmuskelkater garantiert", text: "Die wahre Geschichte von Romeo und Julia – mit einer gehörigen Portion Humor" },
      { icon: "Star", title: "Steffi Irmen live", text: "Der Star des Theaters des Westens in ihrer kultigsten Rolle" },
      { icon: "Theater", title: "Theater des Westens", text: "Jeden Freitag im legendären Berliner Musical-Theater" },
    ],
    quotes: [
      { text: "Die lustigste Show der Stadt!", source: "Berliner Morgenpost" },
      { text: "Steffi Irmen ist eine Wucht als Amme.", source: "BZ Berlin" },
    ],
    seoTitle: "DIE AMME – Das Musical in Berlin | Tickets ab 32,49 €",
    seoDescription: "DIE AMME – Das Musical im Stage Theater des Westens Berlin. Tickets ab 32,49 €. Steffi Irmen in ihrer kultigsten Rolle mit Hits von Peter Plate & Ulf Leo Sommer.",
    faqItems: [
      { question: "Worum geht es in Die Amme?", answer: "Die Amme erzählt die wahre Geschichte von Romeo und Julia – aus der Perspektive der Amme. Mit viel Humor deckt Steffi Irmen auf, was Shakespeare uns verschwiegen hat." },
      { question: "Wer spielt die Hauptrolle?", answer: "Steffi Irmen, bekannt aus Romeo & Julia und Ku'damm 59 am Theater des Westens, schlüpft in die Rolle der Amme." },
      { question: "Von wem ist die Musik?", answer: "Die Musik stammt von den Erfolgs-Komponisten Peter Plate und Ulf Leo Sommer. Es erklingen ihre größten Hits aus 35 Jahren plus brandneue Songs." },
      { question: "Wo wird Die Amme aufgeführt?", answer: "Im Stage Theater des Westens in Berlin, Kantstraße 12, 10623 Berlin." },
      { question: "Wann finden die Vorstellungen statt?", answer: "Die Amme wird jeden Freitag im Theater des Westens aufgeführt." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 32,49 € erhältlich. Die Preise variieren je nach Kategorie und Vorstellungsdatum." },
      { question: "Wie lange dauert die Show?", answer: "Die Show dauert ca. 2 Stunden inklusive Pause." },
      { question: "Auf welcher Sprache ist das Musical?", answer: "Das Musical wird auf Deutsch aufgeführt." },
    ],
  },
  {
    id: "wir-sind-am-leben",
    experienceCategory: "besondere-geschichten",
    slug: "wir-sind-am-leben",
    title: "WIR SIND AM LEBEN",
    subtitle: "Das Berlin Musical",
    provider: "Stage Entertainment",
    city: "Berlin",
    venue: "Stage Theater des Westens",
    priceFrom: "30,49",
    category: "fester-standort",
    categories: ["fester-standort", "erwachsene"],
    cities: ["Berlin"],
    description: "WIR SIND AM LEBEN – Das Berlin Musical von Peter Plate & Ulf Leo Sommer im Theater des Westens. Eine Geschichte über Familie, Freiheit und das Berlin der 90er. Tickets ab 30,49 €.",
    detailHeadline: "DAS BERLIN MUSICAL VON PLATE × SOMMER × LANGE",
    detailDescription: "Nach den Erfolgsmusicals \"Ku'damm 56\", \"Ku'damm 59\", \"Romeo & Julia – Liebe ist alles\" und \"DIE AMME\" wagen sich Peter Plate und Ulf Leo Sommer nun an ihr bislang persönlichstes Projekt: \"WIR SIND AM LEBEN\" ist ihr erstes vollständig selbst entwickeltes Musical – eine Geschichte über Familie, Freiheit und das Lebensgefühl im Berlin der frühen 90er-Jahre.\n\n**Berlin, 1990.**\n\nDas Jahr, das nicht nur eine Stadt, sondern auch das Leben der Geschwister Nina, Mario und ihrer Mutter Rosie komplett auf den Kopf stellt. Die Mauer ist gefallen, die Ordnung verschwunden – und das Chaos beginnt. Die Zeit ist geprägt von Euphorie – und von Angst. Von Aufbruch – und von der alles überschattenden Realität von AIDS.\n\n**Komisch, absurd, zärtlich verrückt**\n\nDoch \"WIR SIND AM LEBEN\" ist kein reines Drama. \"Es wird sehr, sehr komisch\", sagt Plate. \"Denn die 90er waren nicht nur traurig oder politisch – sie waren auch absurd, hemmungslos, zärtlich verrückt. Wir wollten das alles zeigen: die Traurigkeit und das Tanzen. Die Wut und die Wärme. Den Lärm und das Leise.\"\n\nDas Buch entstand in Zusammenarbeit mit Franziska Kuropka und Lukas Nimscheck (Regie). Die Musik stammt von Peter Plate, Ulf Leo Sommer und Joshua Lange. Mit Choreografien von Jonathan Huor (Eurovision Song Contest 2025) und Lichtdesign von Tim Deiling (Tony-Award-nominiert).",
    image: "/images/wir-sind-am-leben/wsal-keyvisual.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/SsYEZdPQKcNoqhpk.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "/images/wir-sind-am-leben/wsal-ensemble-party.webp",
    eventimUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
    ticketCtaUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
    awinHeroUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
    awinStickyUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
    awinBoxUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
    keyvisual: "/images/wir-sind-am-leben/wsal-keyvisual.webp",
    keyvisualLink: WIR_SIND_AM_LEBEN_STAGE_SHOW_PAGE_URL,
    gallery: [
      { url: "/images/wir-sind-am-leben/wsal-szene-rot.webp", alt: "Ensemble-Szene in rotem Licht" },
      { url: "/images/wir-sind-am-leben/wsal-ensemble-buehne.webp", alt: "Ensemble auf der Berliner Hinterhof-Bühne" },
      { url: "/images/wir-sind-am-leben/wsal-ensemble-party.webp", alt: "Ensemble-Party mit Megafon" },
      { url: "/images/wir-sind-am-leben/wsal-rosi-pelzmantel.webp", alt: "Rosi im Pelzmantel – Willkommensszene" },
      { url: "/images/wir-sind-am-leben/wsal-taenzer-gelb.webp", alt: "Tänzer in gelber Hose mit Ensemble" },
      { url: "/images/wir-sind-am-leben/wsal-buehne-gesamt.webp", alt: "Gesamtansicht der Berliner Hinterhof-Bühne" },
      { url: "/images/wir-sind-am-leben/wsal-theater-des-westens.webp", alt: "Theater des Westens mit Wir sind am Leben Plakaten" },
      { url: "/images/wir-sind-am-leben/wsal-peter-ulf.webp", alt: "Peter Plate und Ulf Leo Sommer" },
    ],
    youtubeTrailerId: "bKGqV1ovqbc",
    featured: false,
    tags: ["Drama", "90er", "Plate & Sommer"],
    tourDates: [
      {
        city: "Berlin",
        venue: "Stage Theater des Westens",
        startDate: "2026-07-01",
        endDate: "2027-02-28",
        eventimUrl: WIR_SIND_AM_LEBEN_STAGE_TEXT_LINK_URL,
      },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater des Westens, Berlin" },
      { label: "Spielzeit", value: "01.07.2026 – 28.02.2027" },
      { label: "Tickets ab", value: "30,49 € (bei Stage Entertainment)" },
      { label: "Sprache", value: "Deutsch" },
      { label: "Premiere", value: "21. März 2026" },
    ],
    storyHeadline: "Berlin 1990 – Familie, Freiheit und das Chaos nach dem Mauerfall",
    storyText: "Nina und Mario fliehen aus Wittenberg in die Hauptstadt – auf der Suche nach sich selbst, nach Musik, nach einem anderen Leben. In einem besetzten Altbau, dem \"Konsum Hoffnung\", finden sie Anschluss an eine liebenswerte Gemeinschaft. Mario verliebt sich in den kubanischen Tänzer Nando, Nina träumt von einer Karriere als Popsängerin – in einer Stadt, die lieber Techno hört.\n\nUnd dann ist da plötzlich Rosie – gespielt von Steffi Irmen. Eine Mutter, die niemand erwartet hat. Übergriffig, ungebeten, zu spät – und doch entschlossen, ihre Kinder in einem Leben zurückzugewinnen, das längst ohne sie weiterging.",
    // Vorübergehend keine Stimmen zur Show: Verifizierte unabhängige Pressestimmen werden nachgereicht.
    uspItems: [
      { icon: "Music", title: "Plate × Sommer × Lange", text: "Erstes komplett eigenes Musical des Erfolgstrios" },
      { icon: "MapPin", title: "Theater des Westens", text: "Berlins legendäre Musical-Bühne" },
      { icon: "Star", title: "Steffi Irmen als Rosie", text: "Der Star aus Ku'damm 59 und DIE AMME" },
      { icon: "Users", title: "Jonathan Huor Choreografie", text: "Vom Eurovision Song Contest 2025" },
    ],
    faqItems: [
      { question: "Worum geht es in WIR SIND AM LEBEN?", answer: "Das Musical erzählt die Geschichte der Geschwister Nina und Mario, die 1990 nach dem Mauerfall nach Berlin fliehen und dort auf der Suche nach Freiheit, Liebe und Identität sind." },
      { question: "Wer hat die Musik geschrieben?", answer: "Die Musik stammt von Peter Plate, Ulf Leo Sommer und Joshua Lange – dem Trio hinter Ku'damm 56, Ku'damm 59 und Romeo & Julia." },
      { question: "Wo wird das Musical aufgeführt?", answer: "Im Stage Theater des Westens in Berlin." },
      { question: "Wie lange läuft die Show?", answer: "Die Spielzeit ist vom 01.07.2026 bis 28.02.2027." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 30,49 € erhältlich." },
      { question: "Ist das Musical für Kinder geeignet?", answer: "Das Musical richtet sich primär an ein erwachsenes Publikum. Es behandelt Themen wie AIDS, Mauerfall und Identitätssuche." },
    ],
    seoTitle: "WIR SIND AM LEBEN – Das Berlin Musical | Tickets ab 30,49 €",
    seoDescription: "WIR SIND AM LEBEN – Das neue Musical von Peter Plate & Ulf Leo Sommer im Theater des Westens Berlin. Eine Geschichte über Familie, Freiheit und die 90er. Jetzt Tickets sichern!",
  },
  {
    id: "tanz-der-vampire",
    experienceCategory: "kult-klassiker",
    slug: "tanz-der-vampire",
    title: "TANZ DER VAMPIRE",
    subtitle: "Das Musical",
    provider: "Stage Entertainment",
    priceFrom: "49,99",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Stuttgart",
    venue: "Stage Apollo Theater",
    cities: ["Stuttgart"],
    description: "TANZ DER VAMPIRE – Das Kult-Musical von Michael Kunze und Jim Steinman kehrt zum 30-jährigen Jubiläum in einer eindrucksvollen Neuproduktion zurück nach Stuttgart. Ab März 2027 im Stage Apollo Theater. Tickets ab 49,99 €.",
    detailHeadline: "DIE EWIGKEIT BEGINNT 2027",
    detailDescription: "Endlich kehrt eines der erfolgreichsten deutschsprachigen Musicals aller Zeiten zurück nach Stuttgart: Tanz der Vampire. Pünktlich zum 30-jährigen Jubiläum lädt das Kult-Musical von Michael Kunze und Jim Steinman in einer eindrucksvollen Neuproduktion des Originals erneut zum Mitternachtsball – mystischer, faszinierender und unheimlicher als je zuvor.\n\n**Große Emotion, schauriger Humor, mitreißende Musik**\n\nMit seiner einzigartigen Mischung aus großer Emotion, schaurig-schönem Humor und mitreißender Musik begeistert Tanz der Vampire seit fast drei Jahrzehnten ein Millionenpublikum weltweit. Rockig-gefühlvolle Balladen, spektakuläre Tanzszenen, opulente Bühnenbilder und detailreiche Kostüme machen jede Vorstellung zu einem unvergesslichen Erlebnis voller Gänsehautmomente.\n\n**Ein weltweites Phänomen**\n\nSeit der Uraufführung 1997 im Wiener Raimund Theater hat sich das Musical zu einem weltweiten Phänomen entwickelt. Über 11 Millionen Zuschauer in 15 Ländern und 13 Sprachen sowie mehr als 11.000 Vorstellungen sprechen für sich. Besonders Stuttgart zählt zu den erfolgreichsten Spielorten überhaupt: Mehr als 3,7 Millionen Besucher haben die Vampire hier bereits gefeiert – und immer wieder zurückverlangt.\n\nLassen Sie sich von Tanz der Vampire in eine faszinierende Welt zwischen Verführung und Ewigkeit entführen. Ab Frühjahr 2027 im Stage Apollo Theater Stuttgart.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/HqbiOyEmsKFqxKXu.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/VrADmpTWFpwJvGZe.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/poEanXxyLUwuenex.webp",
    keyvisual: "/images/tanz-der-vampire/tdv-keyvisual.webp",
    keyvisualLink: TANZ_DER_VAMPIRE_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL,
    eventimUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL,
    awinHeroUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL,
    awinStickyUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL,
    awinBoxUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "9zPIQ43Iwwc",
    featured: true,
    tags: ["Kult-Musical", "Gothic", "Jim Steinman"],
    uspItems: [
      { icon: "Music", title: "Rockig-gefühlvolle Balladen", text: "Die epische Musik von Jim Steinman – unvergessliche Songs wie \"Totale Finsternis\" und \"Unstillbare Gier\"" },
      { icon: "Star", title: "30 Jahre Kult-Musical", text: "Über 11 Millionen Zuschauer weltweit, mehr als 11.000 Vorstellungen in 15 Ländern" },
      { icon: "Users", title: "3,7 Mio. Besucher in Stuttgart", text: "Stuttgart zählt zu den erfolgreichsten Spielorten – die Vampire kehren zurück!" },
      { icon: "Sparkles", title: "Opulente Neuproduktion", text: "Spektakuläre Tanzszenen, prachtvolle Bühnenbilder und detailreiche Kostüme" },
    ],
    tourDates: [
      { city: "Stuttgart", venue: "Stage Apollo Theater", startDate: "2027-03-11", endDate: "2027-09-30", eventimUrl: TANZ_DER_VAMPIRE_STAGE_TEXT_LINK_URL },
    ],
    // Vorübergehend keine Pressestimmen: Für die Neuproduktion liegen noch keine belastbaren Rezensionen vor.
    // Vorübergehend keine Galerie: Es liegen aktuell keine freigegebenen Live- oder Pressefotos vor.
    showFacts: [
      { label: "Spielort", value: "Stage Apollo Theater, Stuttgart" },
      { label: "Spielzeit", value: "11.03.2027 – 30.09.2027" },
      { label: "Tickets ab", value: "49,99 € (bei Stage Entertainment)" },
      { label: "Sprache", value: "Deutsch" },
    ],
    storyHeadline: "WILLKOMMEN IN TRANSSILVANIEN – DIE GESCHICHTE",
    storyText: "Auf der Suche nach Vampiren kommt der kauzige Forscher Professor Abronsius mitten in Transsilvanien dem Ziel seiner Reise gefährlich nahe. Sein junger Assistent Alfred verliebt sich in die Wirtstochter Sarah – doch auch der düstere Graf von Krolock hat ein Auge auf sie geworfen und lockt sie auf sein Schloss.\n\nVon Erfolgsautor Michael Kunze humorvoll erzählt und mit der epischen Musik von Jim Steinman eindrucksvoll in Szene gesetzt, entfaltet sich in diesem großen Musical-Klassiker eine schaurig-schöne Geschichte voller Gänsehaut und Leidenschaft. Seit der Uraufführung begeisterte Tanz der Vampire über 11 Millionen Zuschauer weltweit.\n\nFreuen Sie sich auf ein unvergessliches Erlebnis voller rockig-gefühlvoller Balladen, opulenter Bilder und mitreißender Momente – ab 2027 in Stuttgart.",
    faqItems: [
      { question: "Worum geht es in Tanz der Vampire?", answer: "Das Musical erzählt die Geschichte von Professor Abronsius und seinem Assistenten Alfred, die in Transsilvanien auf den Vampir-Grafen von Krolock treffen. Alfred verliebt sich in die Wirtstochter Sarah, doch auch der Graf hat es auf sie abgesehen." },
      { question: "Wer hat die Musik geschrieben?", answer: "Die Musik stammt von Jim Steinman (Bat Out of Hell), das Buch von Michael Kunze. Die Originalproduktion wurde von Roman Polanski inszeniert." },
      { question: "Wo wird Tanz der Vampire aufgeführt?", answer: "Im Stage Apollo Theater in Stuttgart." },
      { question: "Wann ist Spielzeit?", answer: "Vom 11. März 2027 bis 30. September 2027." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 49,99 € erhältlich." },
      { question: "Warum ist Stuttgart besonders?", answer: "Stuttgart zählt mit über 3,7 Millionen Besuchern zu den erfolgreichsten Spielorten für Tanz der Vampire weltweit." },
    ],
    seoTitle: "TANZ DER VAMPIRE – Das Musical Stuttgart 2027 | Tickets ab 49,99 €",
    seoDescription: "TANZ DER VAMPIRE kehrt zum 30-jährigen Jubiläum zurück nach Stuttgart! Das Kult-Musical von Michael Kunze & Jim Steinman ab 11.03.2027 im Stage Apollo Theater. Jetzt Tickets sichern!",
  },
  {
    id: "we-will-rock-you",
    experienceCategory: "pop-rock-filmhits",
    slug: "we-will-rock-you",
    title: "WE WILL ROCK YOU",
    subtitle: "Das Rock-Musical",
    provider: "Stage Entertainment",
    priceFrom: "48,49",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Stuttgart",
    venue: "Stage Palladium Theater",
    cities: ["Stuttgart"],
    description: "WE WILL ROCK YOU – Das Rock-Musical mit den 24 größten Queen-Hits im Stage Palladium Theater Stuttgart. Erlebe \"Bohemian Rhapsody\", \"We Are The Champions\" und viele mehr live auf der Bühne. Tickets ab 48,49 €.",
    detailHeadline: "DAS ORIGINAL. DER WELTERFOLG MIT DEN 24 GRÖSSTEN QUEEN-SONGS.",
    detailDescription: "Nach triumphalen Gastspielen weltweit beginnt für WE WILL ROCK YOU in der spektakulären neuen Inszenierung der englischen Original-Produktion ein neues Erfolgskapitel im Stage Palladium Theater Stuttgart.\n\n**Über 15 Millionen Fans weltweit**\n\nMehr als 15 Millionen Fans in 17 Ländern hat WE WILL ROCK YOU bisher begeistert. Erstaunliche zwölf Jahre mit unglaublichen 4.600 Shows dauerte allein die Auftrittsserie im Londoner Dominion Theater. Vier Jahre währte das Gastspiel im Kölner Musical Dome. Insgesamt sahen bislang rund drei Millionen Besucher WE WILL ROCK YOU in Deutschland.\n\n**24 unsterbliche Queen-Hits**\n\nDie futuristische musikalische Komödie, die inhaltlich und optisch einen Bogen spannt, der auch an die legendären Live-Auftritte von QUEEN erinnert, gilt als globales Phänomen. Zwei Dutzend Klassiker wie \"I Want To Break Free\", \"Bohemian Rhapsody\", \"Don't Stop Me Now\" und \"We Are The Champions\" zelebrieren die Karriere einer der genialsten Rockbands aller Zeiten.\n\nDie Songs werden im englischen Original gesungen, während die Dialoge auf Deutsch geführt werden. Grandiose Bühnenbilder, stimmgewaltige Darsteller und die gefeierten Hits in einer mitreißenden Konzertatmosphäre.",
    image: "/images/we-will-rock-you/wwry-szene-04.webp",
    heroImage: "/images/we-will-rock-you/wwry-szene-04.webp",
    keyvisual: "/images/we-will-rock-you/wwry-keyvisual.webp",
    keyvisualLink: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    ticketCtaUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    eventimUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    awinHeroUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    awinStickyUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    awinBoxUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart",
    youtubeTrailerId: "q2cWpBQX62Q",
    featured: false,
    tags: ["Rock", "Queen", "Ensuite"],
    uspItems: [
      { icon: "Music", title: "24 unsterbliche Queen-Hits", text: "Bohemian Rhapsody, We Are The Champions, I Want To Break Free, Don't Stop Me Now und viele mehr" },
      { icon: "Star", title: "Über 15 Millionen Fans weltweit", text: "Ein globales Phänomen in 17 Ländern – 12 Jahre Londoner West End, 4.600 Shows" },
      { icon: "Zap", title: "Mitreißende Konzertatmosphäre", text: "Stimmgewaltige Darsteller, grandiose Bühnenbilder und Live-Band-Feeling" },
      { icon: "Users", title: "3 Mio. Besucher in Deutschland", text: "Der Musical-Welterfolg zurück im Stage Palladium Theater Stuttgart" },
    ],
    tourDates: [
      { city: "Stuttgart", venue: "Stage Palladium Theater", startDate: "2026-07-02", endDate: "2026-08-30", eventimUrl: "https://www.stage-entertainment.de/musicals-shows/we-will-rock-you-stuttgart" },
    ],
    quotes: [
      { text: "Die futuristische musikalische Komödie gilt als globales Phänomen.", source: "Musical1" },
      { text: "Grandiose Bühnenbilder, stimmgewaltige Darsteller und die gefeierten Hits.", source: "Musicalzentrale" },
    ],
    gallery: [
      { url: "/images/we-will-rock-you/wwry-szene-01.webp", alt: "Killer Queen und Ensemble (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-szene-02.webp", alt: "Galileo, Scaramouche und Brit auf dem Motorrad (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-szene-03.webp", alt: "Galileo mit Mikrofon (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-szene-04.webp", alt: "Galileo und Scaramouche mit Ensemble (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-szene-05.webp", alt: "Galileo und Scaramouche tanzen (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-szene-06.webp", alt: "Finale mit gesamtem Ensemble (c) Johan Persson" },
      { url: "/images/we-will-rock-you/wwry-theater.webp", alt: "Stage Palladium Theater Stuttgart" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Palladium Theater, Stuttgart" },
      { label: "Spielzeit", value: "02.07.2026 – 30.08.2026" },
      { label: "Tickets ab", value: "48,49 € (bei Stage Entertainment)" },
      { label: "Sprache", value: "Songs auf Englisch, Dialoge auf Deutsch" },
      { label: "Veranstalter", value: "Stage Entertainment" },
    ],
    storyHeadline: "REBELLION GEGEN DIE MASCHINE – DIE GESCHICHTE",
    storyText: "In einer 50 Jahre entfernten Zukunft ist jede Form von Individualität strafbar und die gleichgeschaltete Welt bietet keinen Platz für künstlerischen Ausdruck. Neben dem Denken ist auch die uniformierte Mode und die computergenerierte Musik seelenlos. Instrumente sind verboten, die Rockmusik längst vergessen.\n\nBis sich ein sympathischer Außenseiter einer Gruppe junger Bohemians anschließt, um gegen das System zu rebellieren. WE WILL ROCK YOU erzählt aktueller als je zuvor die Geschichte einer Rebellion gegen die Technisierung der Gesellschaft, vom Glauben an die echte, wahre Musik und von der großen Liebe inmitten dieses Kampfes – all das mit den unsterblichen Hits der legendären Band QUEEN.",
    faqItems: [
      { question: "Worum geht es in WE WILL ROCK YOU?", answer: "In einer dystopischen Zukunft ist Individualität verboten und Rockmusik vergessen. Ein Außenseiter schließt sich den Bohemians an, um gegen das System zu rebellieren – begleitet von den größten Queen-Hits." },
      { question: "Welche Songs sind zu hören?", answer: "24 Queen-Klassiker, darunter Bohemian Rhapsody, We Are The Champions, I Want To Break Free, Don't Stop Me Now, Somebody To Love und viele mehr." },
      { question: "In welcher Sprache wird gespielt?", answer: "Die Songs werden im englischen Original gesungen, die Dialoge sind auf Deutsch." },
      { question: "Wo wird WE WILL ROCK YOU aufgeführt?", answer: "Im Stage Palladium Theater in Stuttgart." },
      { question: "Wann ist Spielzeit?", answer: "Vom 02. Juli 2026 bis 30. August 2026." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 48,49 € erhältlich." },
    ],
    seoTitle: "WE WILL ROCK YOU – Das Queen-Musical Stuttgart 2026 | Tickets ab 48,49 €",
    seoDescription: "WE WILL ROCK YOU – Das Rock-Musical mit den 24 größten Queen-Hits im Stage Palladium Theater Stuttgart. Bohemian Rhapsody, We Are The Champions & mehr. Tickets ab 48,49 €. Jetzt sichern!",
  },
  {
    id: "salon-rosie",
    experienceCategory: "besondere-geschichten",
    slug: "salon-rosie",
    title: "SALON ROSIE",
    subtitle: "Zwei Frauen an der Kippe",
    provider: "Plate & Sommer",
    priceFrom: "68,49",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Berlin",
    venue: "Stage Theater des Westens",
    cities: ["Berlin"],
    description: "SALON ROSIE – Zwei Frauen an der Kippe. Das neue Musical von Peter Plate, Ulf Leo Sommer und Joshua Lange mit Steffi Irmen und Kathi Damerow im Stage Theater des Westens Berlin. Tickets ab 68,49 €.",
    detailHeadline: "DIE LUSTIGSTE SHOW DER STADT – MIT STEFFI IRMEN & KATHI DAMEROW",
    detailDescription: "Nach dem Triumph von \"Die Amme\" bekommt Berlins größter Musicalstar Steffi Irmen ihre nächste Show am Theater des Westens: \"Salon Rosie\" – die lustigste Show der Stadt.\n\n**Friseurmeisterin Rosi Fröhlich steht vor dem Aus**\n\nIhr Salon muss schließen. Ihr Lebenswerk zerbricht. Und dann steht plötzlich ihre Schwester Gabi (Kathi Damerow) im Laden – einst gefeierter DDR-Schlagerstar, heute fast vergessen. Was folgt: ein Wiedersehen mit Sprengkraft.\n\n**Zwei Schwestern. Zwei Leben. Zwei Wahrheiten.**\n\nZwischen Neid, verletztem Stolz und alten Rechnungen knallt es gewaltig – und vor allem: komisch. Mit den größten Hits und brandneuen Songs von Peter Plate und Ulf Leo Sommer kämpfen, lachen und singen sie sich durch die Vergangenheit – und vielleicht in eine Zukunft.",
    image: "/images/salon-rosie/salon-rosie-keyvisual.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/WSXgvIyplbYVoXzA.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "/images/salon-rosie/salon-rosie-keyvisual.webp",
    keyvisual: "/images/salon-rosie/salon-rosie-keyvisual.webp",
    keyvisualLink: SALON_ROSIE_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL,
    eventimUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL,
    awinHeroUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL,
    awinStickyUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL,
    awinBoxUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "o7OjpWsGkbY",
    featured: false,
    tags: ["Komödie", "Plate & Sommer", "Steffi Irmen"],
    sale: {
      label: "AKTION:",
      discount: "2 FÜR 1",
      note: "Zwei Tickets zum Preis von einem",
    },
    uspItems: [
      { icon: "Star", title: "Steffi Irmen & Kathi Damerow", text: "Berlins größter Musicalstar und eine gefeierte Musicaldarstellerin gemeinsam auf der Bühne" },
      { icon: "Music", title: "Hits von Plate & Sommer", text: "Die größten Hits und brandneue Songs von Peter Plate, Ulf Leo Sommer und Joshua Lange" },
      { icon: "Star", title: "Die lustigste Show der Stadt", text: "So lustig war ein Musical schon lange nicht mehr – Komödie mit Herz und Sprengkraft" },
      { icon: "Users", title: "Vom Team hinter DIE AMME", text: "Buch & Regie: Franziska Kuropka & Lukas Nimscheck, Choreographie: Nele Neugebauer" },
    ],
    tourDates: [
      { city: "Berlin", venue: "Stage Theater des Westens", startDate: "2026-10-30", endDate: "2027-02-26", eventimUrl: SALON_ROSIE_STAGE_TEXT_LINK_URL },
    ],
    // Vorübergehend keine Stimmen zur Show: Verifizierte unabhängige Pressestimmen werden nachgereicht.
    gallery: [
      { url: "/images/salon-rosie/salon-rosie-keyvisual.webp", alt: "SALON ROSIE Keyvisual © Stage Entertainment" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Theater des Westens, Berlin" },
      { label: "Spielzeit", value: "30.10.2026 – 26.02.2027" },
      { label: "Tickets ab", value: "68,49 € (bei Stage Entertainment)" },
      { label: "Musik", value: "Peter Plate, Ulf Leo Sommer & Joshua Lange" },
      { label: "Buch & Regie", value: "Franziska Kuropka & Lukas Nimscheck" },
    ],
    storyHeadline: "ZWEI SCHWESTERN. ZWEI LEBEN. EINE FRAGE.",
    storyText: "Friseurmeisterin Rosi Fröhlich steht vor dem Aus: Ihr Salon muss schließen. Ihr Lebenswerk zerbricht. Und dann steht plötzlich ihre Schwester Gabi im Laden – einst gefeierter DDR-Schlagerstar, heute fast vergessen.\n\nWas folgt: ein Wiedersehen mit Sprengkraft. Zwischen Neid, verletztem Stolz und alten Rechnungen knallt es gewaltig – und vor allem: komisch. Und die eine Frage, die alles zerreißt: \"Was hat sie, was ich nicht habe?\"\n\nMit den größten Hits und brandneuen Songs von Peter Plate und Ulf Leo Sommer kämpfen, lachen und singen sie sich durch die Vergangenheit – und vielleicht in eine Zukunft.",
    faqItems: [
      { question: "Worum geht es in SALON ROSIE?", answer: "Friseurmeisterin Rosi muss ihren Salon schließen. Als ihre Schwester Gabi – ein ehemaliger DDR-Schlagerstar – auftaucht, knallt es gewaltig. Eine Musical-Komödie über Schwestern, Neid und die große Versöhnung." },
      { question: "Wer spielt die Hauptrollen?", answer: "Steffi Irmen als Rosi Fröhlich und Kathi Damerow als Gabi." },
      { question: "Von wem ist die Musik?", answer: "Die Musik stammt von Peter Plate, Ulf Leo Sommer und Joshua Lange." },
      { question: "Wo wird SALON ROSIE aufgeführt?", answer: "Im Stage Theater des Westens in Berlin." },
      { question: "Wann ist Spielzeit?", answer: "Vom 30. Oktober 2026 bis 26. Februar 2027." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 68,49 € erhältlich." },
    ],
    seoTitle: "SALON ROSIE – Das Musical Berlin 2026 | Tickets ab 68,49 €",
    seoDescription: "SALON ROSIE – Zwei Frauen an der Kippe. Das neue Musical mit Steffi Irmen & Kathi Damerow im Stage Theater des Westens Berlin. Hits von Plate & Sommer. Jetzt Tickets sichern!",
  },
  {
    id: "und-julia",
    experienceCategory: "pop-rock-filmhits",
    slug: "und-julia",
    title: "& JULIA",
    subtitle: "Das Pop-Musical",
    provider: "Stage Entertainment",
    priceFrom: "49,99",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene", "familie"],
    city: "Stuttgart",
    venue: "Stage Palladium Theater",
    cities: ["Stuttgart"],
    description: "& JULIA – Das Pop-Musical mit 24 Nummer-1-Hits im Stage Palladium Theater Stuttgart. Roar, Can't Stop The Feeling, Perfect und viele mehr. Tickets ab 49,99 €.",
    detailHeadline: "WE CAN'T STOP THE FEELING! DAS MUSICAL MIT PARTY-GARANTIE.",
    detailDescription: "Was wäre, wenn Julia nach Romeos Tod nicht sterben würde – sondern eine zweite Chance auf das Leben und die Liebe bekäme?\n\nGenau davon erzählt & JULIA – Das Pop-Musical: eine freche, turbulente und überraschend moderne Neuerzählung von Shakespeares berühmtester Liebesgeschichte. Nach dem gefeierten Erfolg in Hamburg ist das Feel-Good-Musical seit dem 30. September 2026 im Stage Palladium Theater Stuttgart zu sehen. Die Spielzeit läuft bis zum 2. Mai 2027.\n\n**Aus dem tragischen Ende wird ein euphorischer Neuanfang**\n\nNach Romeos Tod lässt Julia das Drama von Verona hinter sich und bricht nach Paris auf. Dort warten neue Abenteuer, große Gefühle und Herausforderungen – und die Chance, ihr Schicksal selbst in die Hand zu nehmen.\n\n& JULIA verbindet Humor, Herz und Empowerment zu einer mitreißenden Komödie, in der das 16. Jahrhundert auf die Popkultur der 90er- und 2000er-Jahre trifft. Mit Welthits wie \"Roar\" von Katy Perry, \"Can't Stop The Feeling!\" von Justin Timberlake, \"Perfect\" von P!nk und insgesamt 24 Nummer-1-Pop-Hits in englischer Originalfassung.",
    image: "/images/und-julia/und-julia-szene-04.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RReTvaQxygwhnHmi.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "/images/und-julia/und-julia-szene-04.webp",
    keyvisual: "/images/und-julia/und-julia-keyvisual.webp",
    keyvisualLink: UND_JULIA_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: UND_JULIA_STAGE_TEXT_LINK_URL,
    eventimUrl: UND_JULIA_STAGE_TEXT_LINK_URL,
    awinHeroUrl: UND_JULIA_STAGE_TEXT_LINK_URL,
    awinStickyUrl: UND_JULIA_STAGE_TEXT_LINK_URL,
    awinBoxUrl: UND_JULIA_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "2W1AQr11rqo",
    featured: true,
    tags: ["Pop-Musical", "Feel-Good", "Party-Garantie"],
    uspItems: [
      { icon: "Music", title: "24 Nummer-1-Pop-Hits", text: "Roar, Can't Stop The Feeling, Perfect, Overprotected, Domino und viele mehr in englischer Originalfassung" },
      { icon: "Star", title: "Feel-Good-Show mit Party-Garantie", text: "Bunt, energiegeladen und mit echtem Konfetti-Regen – die unbeschwerteste Show der Saison" },
      { icon: "Heart", title: "Shakespeares Julia neu erzählt", text: "Was wäre, wenn Julia überlebt? Eine moderne Emanzipationsgeschichte mit Happy End" },
      { icon: "Users", title: "Nach dem Erfolg in Hamburg", text: "Seit dem 30. September 2026 im Stage Palladium Theater Stuttgart – bis zum 2. Mai 2027" },
    ],
    tourDates: [
      { city: "Stuttgart", venue: "Stage Palladium Theater", startDate: "2026-09-30", endDate: "2027-05-02", eventimUrl: UND_JULIA_STAGE_TEXT_LINK_URL },
    ],
    quotes: [
      { text: "Das Broadway-Musical & JULIA ist wie eine Urgewalt. Von der ersten Sekunde reißt & JULIA das Publikum mit und steckt mit guter Laune und Tanzlust an.", source: "dpa" },
      { text: "& JULIA ist bunt, wild, laut, temporeich, lustig, dramatisch, ironisch, auch mal gesellschaftspolitisch und insgesamt ein Musical mit ganz viel Charme.", source: "t-online.de" },
      { text: "Die Zuschauer wirken während der ganzen Vorstellung wie elektrisiert.", source: "Stern" },
    ],
    gallery: [
      { url: "/images/und-julia/und-julia-szene-01.webp", alt: "& JULIA Blow-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-02.webp", alt: "& JULIA Domino-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-03.webp", alt: "& JULIA Problem-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-04.webp", alt: "& JULIA Roar-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-05.webp", alt: "& JULIA Show Me Love-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-06.webp", alt: "& JULIA Overprotected-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-08.webp", alt: "& JULIA Cast Larger Than Life (c) Johan Persson / Morris Mac Matzen / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-09.webp", alt: "& JULIA Problem 2-Szene (c) Johan Persson / Stage Entertainment" },
      { url: "/images/und-julia/und-julia-szene-11.webp", alt: "& JULIA William Shakespeare und Anne Hathaway (c) Stage Entertainment" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Palladium Theater, Stuttgart" },
      { label: "Spielzeit", value: "30.09.2026 – 02.05.2027" },
      { label: "Tickets ab", value: "49,99 € (bei Stage Entertainment)" },
      { label: "Songs", value: "24 Nummer-1-Pop-Hits in englischer Originalfassung" },
      { label: "Veranstalter", value: "Stage Entertainment" },
    ],
    storyHeadline: "JULIA LEBT – UND BRICHT NACH PARIS AUF",
    storyText: "Was wäre, wenn Julia nach Romeos Tod nicht sterben würde – sondern eine zweite Chance auf das Leben und die Liebe bekäme? Genau davon erzählt & JULIA: eine freche, turbulente und überraschend moderne Neuerzählung von Shakespeares berühmtester Liebesgeschichte.\n\nNach Romeos Tod lässt Julia das Drama von Verona hinter sich und bricht nach Paris auf. Dort warten neue Abenteuer, große Gefühle und Herausforderungen – und die Chance, ihr Schicksal selbst in die Hand zu nehmen. & JULIA verbindet Humor, Herz und Empowerment zu einer mitreißenden Komödie, in der das 16. Jahrhundert auf die Popkultur der 90er- und 2000er-Jahre trifft.\n\nErlebe eine unbeschwerte, romantische Feel-Good-Show voller Energie, Spaß und Überraschungen – und natürlich mit einem Happy End.",
    faqItems: [
      { question: "Worum geht es in & JULIA?", answer: "& JULIA erzählt, was wäre, wenn Julia nach Romeos Tod nicht stirbt, sondern eine zweite Chance bekommt. Sie bricht nach Paris auf und erlebt neue Abenteuer – mit 24 Pop-Hits als Soundtrack." },
      { question: "Welche Songs sind zu hören?", answer: "24 Nummer-1-Pop-Hits, darunter Roar (Katy Perry), Can't Stop The Feeling (Justin Timberlake), Perfect (P!nk), Overprotected (Britney Spears), Domino (Jessie J) und viele mehr." },
      { question: "Ist & JULIA für Kinder geeignet?", answer: "& JULIA ist für alle ab ca. 10 Jahren geeignet – eine bunte, energiegeladene Feel-Good-Show für die ganze Familie." },
      { question: "Wo wird & JULIA aufgeführt?", answer: "Im Stage Palladium Theater in Stuttgart." },
      { question: "Wann ist Spielzeit?", answer: "Vom 30. September 2026 bis 02. Mai 2027." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind ab 49,99 € erhältlich." },
    ],
    seoTitle: "& JULIA – Das Pop-Musical Stuttgart 2026 | Tickets ab 49,99 €",
    seoDescription: "& JULIA – Das Pop-Musical mit 24 Nummer-1-Hits im Stage Palladium Theater Stuttgart. Roar, Can't Stop The Feeling, Perfect & mehr. Seit 30.09.2026 – bis 02.05.2027. Jetzt Tickets sichern!",
  },
  {
    id: "tina-das-musical",
    experienceCategory: "pop-rock-filmhits",
    slug: "tina-das-tina-turner-musical",
    title: "TINA – DAS TINA TURNER MUSICAL",
    subtitle: "Das Original von Tina Turner",
    provider: "Stage Entertainment",
    priceFrom: "53,99",
    category: "ensuite",
    categories: ["fester-standort", "erwachsene"],
    city: "Hamburg",
    venue: "Stage Operettenhaus",
    venuePerCity: { "Hamburg": "Stage Operettenhaus" },
    cities: ["Hamburg"],
    description: "TINA – Das Tina Turner Musical kehrt ab April 2027 für kurze Zeit ins Stage Operettenhaus Hamburg zurück. Die autorisierte Originalproduktion erzählt die Geschichte der Queen of Rock’n’Roll mit ihren größten Hits. Tickets ab 53,99 €.",
    detailHeadline: "DIE QUEEN OF ROCK’N’ROLL KEHRT NACH HAMBURG ZURÜCK.",
    detailDescription: "TINA – Das Tina Turner Musical kehrt ab April 2027 für kurze Zeit nach Hamburg zurück. Die von Tina Turner autorisierte Originalproduktion erzählt den Weg einer außergewöhnlichen Künstlerin – von ihren Anfängen in Nutbush, Tennessee, bis an die Weltspitze des Rock’n’Roll.\n\n**Eine Stimme. Eine Geschichte. Eine Legende.**\n\nMit Welthits wie \"Proud Mary\", \"The Best\", \"Private Dancer\" und \"We Don’t Need Another Hero\" wird Tina Turners Musik live auf die Bühne gebracht. Die energiegeladene Inszenierung verbindet große Konzertmomente mit der persönlichen Geschichte hinter der Ikone.\n\n**Das Original von Tina Turner**\n\nSeit der Weltpremiere im Londoner West End begeistert die Produktion Publikum auf der ganzen Welt. Mehr als acht Millionen Menschen haben TINA bereits erlebt – in Deutschland sahen die Show zwischen 2019 und 2024 über eine Million Gäste in Hamburg und Stuttgart.\n\n**Ab April 2027 im Stage Operettenhaus**\n\nJetzt kommt die gefeierte Produktion zurück an die Reeperbahn. Erlebe eine große Rock-Biografie voller Rhythmus, Mut und unvergesslicher Songs im Stage Operettenhaus Hamburg.",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ERPlohtxlWfFpfJE.webp",
    homepageArtworkImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/UWpTHsymdzTwPhRy.webp",
    homepageArtworkObjectPosition: "center center",
    heroImage: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ERPlohtxlWfFpfJE.webp",
    keyvisual: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/PQObqPVEcqxSqgEF.webp",
    keyvisualLink: TINA_STAGE_SHOW_PAGE_URL,
    ticketCtaUrl: TINA_STAGE_TEXT_LINK_URL,
    eventimUrl: TINA_STAGE_TEXT_LINK_URL,
    awinHeroUrl: TINA_STAGE_TEXT_LINK_URL,
    awinStickyUrl: TINA_STAGE_TEXT_LINK_URL,
    awinBoxUrl: TINA_STAGE_TEXT_LINK_URL,
    youtubeTrailerId: "N5BdeG7SVug",
    featured: true,
    tags: ["Rock-Legende", "Biografie", "Hamburg"],
    uspItems: [
      { icon: "Music", title: "Die größten Tina-Turner-Hits", text: "Proud Mary, The Best, Private Dancer und viele weitere Songs live auf der Bühne" },
      { icon: "Star", title: "Das Original von Tina Turner", text: "Die autorisierte Produktion über den Weg der Queen of Rock’n’Roll" },
      { icon: "Users", title: "Über 8 Millionen Gäste weltweit", text: "Seit der Weltpremiere im Londoner West End international gefeiert" },
      { icon: "MapPin", title: "Zurück im Operettenhaus", text: "Ab April 2027 für kurze Zeit im Herzen der Hamburger Reeperbahn" },
    ],
    tourDates: [
      { city: "Hamburg", venue: "Stage Operettenhaus", startDate: "2027-04-06", eventimUrl: TINA_STAGE_TEXT_LINK_URL, displayLabel: "Ab April 2027" },
    ],
    gallery: [
      { url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ERPlohtxlWfFpfJE.webp", alt: "TINA – Das Tina Turner Musical im Stage Operettenhaus Hamburg © Manuel Harlan" },
    ],
    showFacts: [
      { label: "Spielort", value: "Stage Operettenhaus, Hamburg" },
      { label: "Start", value: "Ab April 2027" },
      { label: "Tickets ab", value: "53,99 € (bei Stage Entertainment)" },
      { label: "Altersempfehlung", value: "Empfohlen ab 14 Jahren; Einlass ab 3 Jahren" },
      { label: "Hinweis", value: "Die Vorstellung enthält Blitz- und Stroboskoplichter" },
    ],
    storyHeadline: "VON NUTBUSH AUF DIE WELTBÜHNEN",
    storyText: "TINA erzählt die Geschichte einer Frau, die nie aufgehört hat, ihren eigenen Weg zu gehen. Aus den frühen Jahren in Tennessee wird eine Weltkarriere – mit einer unverwechselbaren Stimme, grenzenloser Energie und Songs, die bis heute ganze Generationen bewegen.\n\nDie Bühnenbiografie verbindet intime Momente mit den großen Auftritten einer Legende. Dabei steht nicht nur die Musik im Mittelpunkt, sondern auch der Mut, sich immer wieder neu zu erfinden.",
    faqItems: [
      { question: "Wo wird TINA – Das Tina Turner Musical gespielt?", answer: "Ab April 2027 im Stage Operettenhaus am Spielbudenplatz in Hamburg." },
      { question: "Wann beginnt die Spielzeit?", answer: "Die Rückkehr nach Hamburg ist ab April 2027 angekündigt. Der erste aktuell gelistete Termin ist der 6. April 2027." },
      { question: "Wie viel kosten die Tickets?", answer: "Tickets sind bei Stage Entertainment ab 53,99 € erhältlich. Der Preis hängt von Vorstellung und Sitzplatzkategorie ab." },
      { question: "Ist TINA für Kinder geeignet?", answer: "Einlass ist ab drei Jahren möglich. Aufgrund der Themen sowie der Licht- und Soundeffekte wird die Show laut Stage Entertainment ab 14 Jahren empfohlen." },
      { question: "Gibt es besondere Hinweise zur Show?", answer: "In der Vorstellung werden Blitz- und Stroboskoplichter eingesetzt. Empfindliche Personen sollten dies bei ihrer Planung berücksichtigen." },
    ],
    seoTitle: "TINA – Das Tina Turner Musical Hamburg 2027 | Tickets ab 53,99 €",
    seoDescription: "TINA – Das Tina Turner Musical kehrt ab April 2027 ins Stage Operettenhaus Hamburg zurück. Das Original von Tina Turner – Tickets ab 53,99 €.",
  },
];
export const cities: City[] = [
  {
    slug: "berlin",
    name: "Berlin",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/city-berlin-isrpM3SJSsQbjuVy58kX5V.webp",
    description: "Berlin lockt mit dem Theater des Westens und dem BlueMax Theater. Kultur, Musical und zahlreiche Tournee-Gastspiele vereint in einer Stadt.",
    musicalCount: 9,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-berlin&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252555133%26orderBy%3DRecommendations",
  },

  {
    slug: "bochum",
    name: "Bochum",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/stex-buehne-2024_5c3e57c4.webp",
    description: "Bochum ist die Heimat von STARLIGHT EXPRESS – dem weltweit am längsten laufenden Musical an einem Standort. Seit 1988 begeistert die Rollschuh-Show im eigens erbauten Theater am Stadionring Millionen von Besuchern.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-bochum&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252510009%26orderBy%3DRecommendations",
  },

  {
    slug: "bremen",
    name: "Bremen",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80&auto=format",
    description: "Die Hafenstadt Bremen ist ein wachsender Musical-Standort mit modernen Veranstaltungshallen und Tournee-Gastspielen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-bremen&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%2525145363%26orderBy%3DRecommendations",
  },

  {
    slug: "dresden",
    name: "Dresden",
    image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=600&q=80&auto=format",
    description: "Die Kulturhauptstadt Sachsens mit der Semperoper ist ein wichtiger Spielort für Musical-Tourneen und Opernaufführungen.",
    musicalCount: 0,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-dresden&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252530396%26orderBy%3DRecommendations",
  },

  {
    slug: "duesseldorf",
    name: "Düsseldorf",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80&auto=format",
    description: "Die Landeshauptstadt NRWs ist ein beliebter Stopp für Musical-Tourneen mit dem Capitol Theater als Hauptspielstätte.",
    musicalCount: 0,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-duesseldorf&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252597205%26orderBy%3DRecommendations",
  },

  {
    slug: "duisburg",
    name: "Duisburg",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80&auto=format",
    description: "Die Ruhrstadt Duisburg ist ein wichtiger Spielort für Musical-Tourneen mit modernen Veranstaltungshallen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-duisburg&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252553981%26orderBy%3DRecommendations",
  },

  {
    slug: "frankfurt",
    name: "Frankfurt",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80&auto=format",
    description: "Die Mainmetropole bietet mit der Alten Oper und dem Jahrhunderthalle-Komplex erstklassige Veranstaltungsorte für Musical-Events.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-frankfurt&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252591191%26orderBy%3DRecommendations",
  },

  {
    slug: "graz",
    name: "Graz",
    image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=600&q=80&crop=entropy&cs=tinysrgb&auto=format",
    description: "Die steirische Hauptstadt Österreichs ist ein wichtiger Spielort für Musical-Tourneen mit modernen Veranstaltungshallen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-graz&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252554680%26orderBy%3DRecommendations",
  },

  {
    slug: "halle",
    name: "Halle (Saale)",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80&auto=format",
    description: "Die Kulturstadt Halle ist ein wachsender Musical-Standort mit der Händel-Halle als wichtiger Spielstätte.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-halle&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252584676%26orderBy%3DRecommendations",
  },

  {
    slug: "hamburg",
    name: "Hamburg",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/city-hamburg-hiqvQVm59Z9s8oonK6znyR.webp",
    description: "Die Musical-Hauptstadt Deutschlands. Mit großen Musical-Theatern und Weltklasse-Shows wie Moulin Rouge! bietet Hamburg das vielfältigste Musical-Angebot des Landes.",
    musicalCount: 9,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-hamburg&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%2525107905%26orderBy%3DRecommendations",
  },

  {
    slug: "hannover",
    name: "Hannover",
    image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=600&q=80&auto=format",
    description: "Die niedersächsische Hauptstadt ist ein wichtiger Stopp für Tournee-Musicals mit modernen Spielstätten.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-hannover&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252557198%26orderBy%3DRecommendations",
  },

  {
    slug: "innsbruck",
    name: "Innsbruck",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80&auto=format",
    description: "Die Tiroler Hauptstadt ist ein wichtiger Spielort für Musical-Tourneen mit modernen Veranstaltungshallen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-innsbruck&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252554702%26orderBy%3DRecommendations",
  },

  {
    slug: "koeln",
    name: "Köln",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80&auto=format",
    description: "Köln ist ab 2026 Heimat von Das Phantom der Oper im Musical Dome Köln – und Gastspielort für weitere große Tournee-Produktionen.",
    musicalCount: 2,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-koeln&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252562901%26orderBy%3DRecommendations",
  },

  {
    slug: "leipzig",
    name: "Leipzig",
    image: "https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=600&q=80&auto=format",
    description: "Die sächsische Kulturstadt ist ein wachsender Musical-Standort mit der Oper Leipzig und dem Gewandhaus als Spielstätten.",
    musicalCount: 0,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-leipzig&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252565248%26orderBy%3DRecommendations",
  },

  {
    slug: "muenchen",
    name: "München",
    image: "https://images.unsplash.com/photo-1595867818082-083862f3d630?w=600&q=80&auto=format",
    description: "Das Deutsches Theater München ist eine der wichtigsten Tournee-Spielstätten. Zahlreiche Musical-Highlights gastieren hier regelmäßig.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-muenchen&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252570801%26orderBy%3DRecommendations",
  },

  {
    slug: "nuernberg",
    name: "Nürnberg",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80&auto=format",
    description: "Die fränkische Metropole ist ein wichtiger Spielort für Musical-Tourneen mit der Meistersingerhalle als Hauptspielstätte.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-nuernberg&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252531353%26orderBy%3DRecommendations",
  },

  {
    slug: "oberhausen",
    name: "Oberhausen",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80&auto=format",
    description: "Das Metronom Theater in Oberhausen ist eine der modernsten Musical-Spielstätten Deutschlands und Heimat großer Tournee-Produktionen.",
    musicalCount: 0,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-oberhausen&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252547249%26orderBy%3DRecommendations",
  },

  {
    slug: "stuttgart",
    name: "Stuttgart",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/city-stuttgart-jTG7sLRjCNSW9LsE43iiZb.webp",
    description: "Stuttgart verbindet große Stage-Musicals im Apollo und Palladium Theater mit abwechslungsreichen Tournee-Gastspielen. Entdecke aktuelle Termine für Familien-, Kult- und Pop-Musicals.",
    musicalCount: 7,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-stuttgart&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252531002%26orderBy%3DRecommendations",
  },

  {
    slug: "hildesheim",
    name: "Hildesheim",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/QRlJWAPtbVeaqWeY.webp",
    description: "Die niedersächsische Kulturstadt Hildesheim ist ein wachsender Spielort für Musical-Tourneen mit modernen Veranstaltungshallen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-hildesheim&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252565009%26orderBy%3DRecommendations",
  },

  {
    slug: "linz",
    name: "Linz",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/BpHtfGxBrEcAXpaB.webp",
    description: "Die oberösterreichische Hauptstadt Linz ist ein wichtiger Spielort für Musical-Tourneen mit der TipsArena als großer Veranstaltungshalle.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-linz&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%2525104133%26orderBy%3DRecommendations",
  },

  {
    slug: "solingen",
    name: "Solingen",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/KoMKEIjarelQAgwI.webp",
    description: "Die bergische Klingenstadt Solingen ist ein Spielort für Musical-Tourneen mit dem Theater Solingen als Hauptspielstätte.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-solingen&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252532939%26orderBy%3DRecommendations",
  },

  {
    slug: "wien",
    name: "Wien",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/vaBnXeTiryzVlxMI.webp",
    description: "Die österreichische Hauptstadt ist berühmt für ihre Theatertradition und beherbergt renommierte Musical-Produktionen.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-wien&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252545883%26orderBy%3DRecommendations",
  },

  {
    slug: "zuerich",
    name: "Zürich",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80&auto=format",
    description: "Die größte Stadt der Schweiz empfängt Musical-Fans im Theater 11 – einem der modernsten Veranstaltungsorte der Schweiz.",
    musicalCount: 1,
    hotelSearchUrl: "https://www.awin1.com/cread.php?awinmid=15152&awinpid=2865727&clickref=hotel-zuerich&ued=https%3A%2F%2Fwww.hrs.de%2Fde%2Flist%3Flocation%3D%252548099%26orderBy%3DRecommendations",
  }
];

// Hilfsfunktionen
// Hilfsfunktionen
export function getMusicalBySlug(slug: string, catalog: Musical[] = musicals): Musical | undefined {
  return getActiveMusicals(catalog).find((m) => m.slug === slug);
}

// Liste der aktiv freigeschalteten Musical-IDs/Slugs
// Hier eintragen, wenn ein neues Musical live geht
export const ACTIVE_MUSICAL_IDS = ["titanic", "burlesque", "dracula", "moulinrouge", "phantom-der-oper", "der-kleine-lord", "fack-ju-goehte", "dreihaselnuesse", "rapunzel", "schoene-und-das-biest", "gloeckner-von-notre-dame", "starlight-express", "eiskoenigin", "koenig-der-loewen", "mj-musical", "ziz", "teufel-traegt-prada", "wir-sind-am-leben", "tanz-der-vampire", "salon-rosie", "und-julia", "tina-das-musical", "weihnachten-mit-bibi-tina"];

export function getActiveMusicals(catalog: Musical[] = musicals): Musical[] {
  return catalog.filter((m) => ACTIVE_MUSICAL_IDS.includes(m.id) || ACTIVE_MUSICAL_IDS.includes(m.slug));
}

// Zusätzlicher Startseitenschutz; Tarzan ist auch global deaktiviert, sein Datensatz bleibt gespeichert.
export const HOME_HIDDEN_MUSICAL_IDS = ["tarzan"] as const;

export function getHomepageMusicals(catalog: Musical[] = musicals): Musical[] {
  const hiddenIds = new Set<string>(HOME_HIDDEN_MUSICAL_IDS);
  return getActiveMusicals(catalog).filter((musical) => !hiddenIds.has(musical.id) && !hiddenIds.has(musical.slug));
}

export function getMusicalsByCity(cityName: string, catalog: Musical[] = musicals): Musical[] {
  return catalog.filter((m) => m.city === cityName || m.cities?.includes(cityName));
}

export function hasActiveTourDateForCity(musical: Musical, cityName: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (musical.tourDates && musical.tourDates.length > 0) {
    // A missing end date denotes an announced or open-ended run and stays visible.
    return musical.tourDates.some(
      (td) => td.city === cityName && (td.endDate == null || new Date(td.endDate) >= today)
    );
  }
  // No tour dates defined: fall back to city field match (always show)
  return musical.city === cityName || (musical.cities?.includes(cityName) ?? false);
}

export function getActiveMusicalsByCity(cityName: string, catalog: Musical[] = musicals): Musical[] {
  const cityMusicals = getActiveMusicals(catalog).filter((m) => {
    const matchesCity = m.city === cityName || m.cities?.includes(cityName);
    if (!matchesCity) return false;
    return hasActiveTourDateForCity(m, cityName);
  });
  return sortCityMusicals(cityMusicals, catalog);
}
/**
 * Nutzerwunsch 29.11.2026 (immer): Auf Städteseiten zuerst alle Stage-Entertainment-Shows
 * in der Reihenfolge der Startseite, danach alle übrigen Shows ebenfalls in Startseitenreihenfolge.
 */
export function isStageEntertainmentMusical(musical: Pick<Musical, "provider">): boolean {
  return musical.provider === "Stage Entertainment";
}
export function sortCityMusicals(cityMusicals: Musical[], catalog: Musical[] = musicals): Musical[] {
  const homeOrder = [...getFeaturedMusicals(catalog), ...getAdditionalMusicals(catalog)].map((m) => m.id);
  const rank = (m: Musical) => {
    const index = homeOrder.indexOf(m.id);
    return index < 0 ? Number.MAX_SAFE_INTEGER : index;
  };
  return [...cityMusicals].sort((a, b) => {
    const stage = Number(isStageEntertainmentMusical(b)) - Number(isStageEntertainmentMusical(a));
    return stage !== 0 ? stage : rank(a) - rank(b);
  });
}

export function getActiveMusicalCountByCity(cityName: string, catalog: Musical[] = musicals): number {
  return getActiveMusicalsByCity(cityName, catalog).length;
}

/** Nur Städte mit laufendem, künftigem oder offen angekündigtem aktivem Programm. */
export function getActiveCities(catalog: Musical[] = musicals): City[] {
  return cities.filter((city) => getActiveMusicalCountByCity(city.name, catalog) > 0);
}

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export const FEATURED_MUSICAL_IDS = [
  "starlight-express",
  "koenig-der-loewen",
  "mj-musical",
  "dreihaselnuesse",
  "teufel-traegt-prada",
  "moulinrouge",
  "phantom-der-oper",
  "eiskoenigin",
  "ziz",
  "tanz-der-vampire",
  "weihnachten-mit-bibi-tina",
  "und-julia",
  "burlesque",
] as const;

export function getFeaturedMusicals(catalog: Musical[] = musicals): Musical[] {
  const musicalsById = new Map(catalog.map((musical) => [musical.id, musical]));
  return FEATURED_MUSICAL_IDS.map((id) => musicalsById.get(id)).filter(
    (musical): musical is Musical => Boolean(musical),
  );
}

export function getAdditionalMusicals(catalog: Musical[] = musicals): Musical[] {
  const featuredMusicalIds = new Set<string>(FEATURED_MUSICAL_IDS);
  const additional = getActiveMusicals(catalog).filter((musical) => !featuredMusicalIds.has(musical.id));
  // Nutzer 11.12.2026: nur die übrigen Shows alphabetisch, die Tops bleiben redaktionell sortiert.
  return additional.sort((a, b) => a.title.localeCompare(b.title, "de"));
}

export function getEditorialOverviewMusicals(includeHighlights: boolean, catalog: Musical[] = musicals): Musical[] {
  const homepageMusicals = getHomepageMusicals(catalog);
  if (!includeHighlights) return getAdditionalMusicals(homepageMusicals);

  const activeMusicals = homepageMusicals;
  const activeIds = new Set(activeMusicals.map((musical) => musical.id));
  const featuredMusicals = getFeaturedMusicals(homepageMusicals).filter((musical) => activeIds.has(musical.id));

  // Bei einer bewussten Auswahl folgen die stärksten, passenden Top-Musicals zuerst.
  // Ohne Auswahl bleibt die Übersicht darunter doppelfrei.
  return [...featuredMusicals, ...getAdditionalMusicals(homepageMusicals)];
}

/** Die wichtigsten verlinkbaren Musical-Städte im deutschsprachigen Raum für den Footer. */
export const FOOTER_DACH_CITY_SLUGS = [
  "berlin",
  "bochum",
  "bremen",
  "duisburg",
  "frankfurt",
  "hamburg",
  "koeln",
  "muenchen",
  "stuttgart",
  "wien",
  "zuerich",
] as const;

export function getFooterDachCities(catalog: Musical[] = musicals): City[] {
  const citiesBySlug = new Map(getActiveCities(catalog).map((city) => [city.slug, city]));
  return FOOTER_DACH_CITY_SLUGS.map((slug) => citiesBySlug.get(slug)).filter(
    (city): city is City => Boolean(city),
  );
}
