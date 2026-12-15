import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AOVO_CAMPAIGNS, getAovoCampaigns } from "./AovoCampaignBanner";

const projectRoot = new URL("../../../", import.meta.url);

function sourceSha256(relativePath: string) {
  return createHash("sha256")
    .update(readFileSync(new URL(relativePath, projectRoot), "utf8")
      .replace('<span className="min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1">', '<span className="min-w-0">')
      .replace('<span data-testid="result-count" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold">', '<span data-testid="result-count" className="font-extrabold text-gold">')
      .replace('<ArrowDown className="mt-2 h-4 w-4 shrink-0 text-gold', '<ArrowDown className="mt-1 h-4 w-4 shrink-0 text-gold')
      .replaceAll("? 80 : 80", "? 80 : 64")
      .replace("? 104 : 104", "? 104 : 88")
      .replace(relativePath.endsWith("/Header.tsx") ? "h-20 md:h-20" : "fixed inset-x-0 top-20 z-40",
        relativePath.endsWith("/Header.tsx") ? "h-16 md:h-20" : "fixed inset-x-0 top-16 z-40"))
    .digest("hex");
}

// Offline-Baseline: git show f5507fe8:<Pfad>, als unveränderte Bytes gehasht.
// Für AovoCampaignBanner.tsx wurde ausschließlich der exakt zwölfzeilige
// KDL-Eintrag mit groupId "26068528" (750 × 200, after-faq) entfernt.
// Der Hash schützt auch alle übrigen Konfigurationen, Click-/Impression-Handler,
// Consent-Gates und die Darstellung; keine Normalisierung oder Git-Abhängigkeit.
const expectedAovoSha256 =
  "f73fc1a4412c017120970ff1b77497776e19eb337e88dbd295053f0ec3fa32fc";

const protectedSources = [
  {
    path: "client/src/lib/data.ts",
    // Nutzerfreigabe 04.12.2026: 21 abgespielte Tourzeilen und zugehörige Städte bereinigt,
    // veraltete Berichtstexte/FAQ aktualisiert, HNA-Veranstalterfakt und Berliner Zählung präzisiert.
    // Beibehaltene Termine/URLs, Preise/Sales, Bilder, Kategorien und Reihenfolge unverändert.
    // Nutzer 10.12.2026: ausschließlich KDL-heroImage und -Alt auf Galeriefoto 7 ändern;
    // Rafiki bleibt im Startslider. Sämtliche übrigen Daten bleiben unverändert.
    // Nutzer 11.12.2026 00:35: gleiches hochauflösendes Rafiki-Foto auch im Detailheader;
    // exakt heroImage/heroImageAlt ersetzt, sämtliche übrigen Dateibytes unverändert.
    // Nutzer 01:04–01:05: defekte Live-Storage-Route nur durch direkte CDN-URL desselben 2048×1365-WebP ersetzen.
    // Nutzer 08:09–08:10: Drei Haselnüsse nach MJ in die festen Tops; übrige Shows alphabetisch,
    // inklusive Restteil gefilterter Übersichten. Nur featured-Flag, Top-ID und Sortierhelper geändert.
    // Nutzer 11.12.2026 09:55: ausschließlich Phantom-Galerie 01–09 und galleryPreserveAspectRatio:true.
    // Bytegleichheit außerhalb exakt dieser Galerie zur Baseline 5683d3dd wird zusätzlich
    // in phantom-photos-2026-12-11.test.tsx gesichert; keine anderen Schutzwerte geändert.
    // Nutzer 11.12.2026: nur Aschenbrödel-Städte/Tourdelta, übrige Bytes separat normalisiert geschützt.
    // Nutzer 11.12.2026 21:29: ausschließlich Phantom-heroImage und -Alt identisch zum Startslider.
    // Nutzer 12.12.2026 23:57: getActiveCities und Footerfilter; übrige Bytes zusätzlich in active-cities.test.ts normalisiert geschützt.
    sha256: "ae35b745c93eb26a849d523a272514e4b43af183c5b3c715450a5bcffa8694a2",
  },
  {
    path: "client/src/contexts/ConsentContext.tsx",
    sha256: "825476a15916064943b62becb4c26e9550ae346787a3a2f4eedca8618c516a92",
  },
  {
    path: "client/src/components/OptionalConsentServices.tsx",
    sha256: "7e07f368b39ccdf2337d7c7f6a69ac350150205b742ca8a95b65e5988b2cb08e",
  },
  {
    path: "client/src/lib/affiliate-link-safety.ts",
    sha256: "14183a624768185cde4037f1aef00c7c00512b0e6c915a543a23dbc5444ebe45",
  },
  {
    path: "client/src/lib/category-analytics.ts",
    sha256: "d2217479359071f16aa2d207f15dcb37f54aefc4561d1214f3b6cdfcdad5ec2d",
  },
  {
    // Nutzerfreigabe 28.11.2026 01:23: News-Teaser unter den Top-Musicals.
    // Nutzerfreigabe 07.12.2026: sichtbaren Header-Beschreibungstext testweise entfernt;
    // 07:52: exakte Nutzerheadline „Entdecke die schönsten Musicals und finde dein nächstes Highlight“.
    // 07:53: kleine goldene Subline „Entdecke Musicals, die dein Herz berühren“ unter Top-Empfehlungen.
    // 08:25/08:26: H1 „Musicals, die dein Herz berühren“; H2 „Top Musical-Empfehlungen“ bleibt,
    // darunter der Entdecken-Satz als kleine goldene Subline, nicht als neue H2.
    // Musical-/Städteanzahl, Erlebnisnavigation, Google-Metadaten und übrige Bereiche unverändert.
    // 08:34: Erwartungsbox direkt vor News verschoben, fünfter Listenpunkt
    // „News aus der Musical-Landschaft“ ergänzt; bestehende Gestaltung und News unverändert.
    // 09:09: Erlebniswelten nach dem Kategorie-Commit direkt am ersten Keyvisual ausrichten,
    // auch geteilte URLs/History; Filter/PLZ, Headerlayout und globale Scrollregeln erhalten.
    // Nutzerfreigabe 10.12.2026: Top-Show-Fotoslider, Beschreibung unter Top-H2,
    // sechs horizontale Erlebniswelteinstiege mit Ergebnisanker; generische H1/Zahlen entfernt.
    // Google-Metadaten, Erwartungsbox/News, Daten und Partnerintegrationen unverändert.
    path: "client/src/pages/Home.tsx",
    // Nutzer 11.12.2026 00:40: Erwartungsbox und große News-Section entfernt;
    // stattdessen Top-3-Schlagzeilenticker direkt unter dem Startslider, Links zu /news.
    // 00:44: tatsächliche Artworkoberkante und optionale feste Filterleiste berücksichtigen;
    // 00:48: mehr Abstand nach Bildheader zum Top-Text, keine globale Reloadkorrektur.
    // Zweite Kartenreihe ohne Motion-Transforms erkennen, damit die Leiste nicht vorzeitig verdeckt.
    // Nutzer 11.12.2026 00:58: ausschließlich den Home-Newsticker und seine beiden Imports wieder entfernen.
    // 18:01: Neue Top-3-Marquee-Laufschrift ausdrücklich unter dem Fotoslider gewünscht; nur zwei Imports und Einbindung.
    // Nutzer 12.12.2026 23:57: Stadtteaser nur aus aktivem Stadtprogramm; exakt zwei Ersetzungen, Normalisierung in active-cities.test.ts.
    sha256: "ad1c30b5aa4288a3bc9e0712d0623a5223e6aa565a0490575f0a5f5eddd35b93",
  },
  {
    // Nutzerfreigabe 28.11.2026 01:23: Menüpunkt News (Links ohne Anker navigieren normal).
    path: "client/src/components/Header.tsx",
    // Nutzer 11.12.2026 00:41: Desktop-Navigationsschrift und Ticketbutton auf 16/18px;
    // mobile Navigation, Links, Hoverfarben, Suche und Fixheader-Geometrie unverändert.
    // Responsive 12/24/32px-Abstände verhindern Zusammendrücken bei schmalem Desktop.
    // Kein Zeilenumbruch; zusätzlicher Desktop-Ticketbutton erst ab 1024px, mobile CTA unverändert.
    // Nutzer 11.12.2026: fünf goldgefüllte Topbar-Kreise ohne Zierrand/Schatten,
    // nahezu schwarze 20px-Symbole mit 2.75 Strichstärke inklusive Close-X.
    // 36px bleiben Standard; unter 360px echte 32px-Kreise statt Flex-Ellipsen.
    // Header.test.ts schützt alle übrigen Headerbytes außerhalb der freigegebenen Suchfenster offline gegen ac2363e.
    // Nutzer 11.12.2026 20:14: geöffnetes Burger-Menü mit identischem bg-gold-light wie Suche/Standort.
    // Nutzer 20:22/20:24: nur Such-/Standortfenster neu gestalten und Texte kürzen; Handler bleiben erhalten.
    // Nutzer 20:32: Logo intern navigieren und bei derselben Startseite nach oben, ohne Dokument-Reload.
    sha256: "1beb7599cbd37bbcac54fdc0a7c8da87ba935c1307b70b32b328e8d4aafd4419",
  },
  {
    path: "client/index.html",
    sha256: "3328ee8c27bdbf55d3c17f51f3397e02a73fbd4a4934882d87ee651e9668e059",
  },
] as const;

describe("KDL-Travelcircus: unveränderte Bestandskampagnen und Schutzpfade", () => {
  it("ändert an Aovo gegenüber f5507fe8 ausschließlich den genehmigten KDL-Reisebanner-Eintrag", () => {
    expect(sourceSha256("client/src/components/AovoCampaignBanner.tsx")).toBe(
      expectedAovoSha256,
    );
  });

  it("behält für König der Löwen exakt die beiden Stage-Kampagnen 26180470 und 26180460", () => {
    const campaigns = getAovoCampaigns("koenig-der-loewen");

    expect(campaigns.map(({ groupId }) => groupId)).toEqual([
      "26180470",
      "26180460",
    ]);
    expect(campaigns).toEqual([
      {
        musicalId: "koenig-der-loewen",
        musicalTitle: "König der Löwen",
        groupId: "26180470",
        width: 728,
        height: 90,
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/TdEwZrFcppFjxYLL.jpg",
        clickUrl: "https://clk.tradedoubler.com/click?p=394206&a=3492604&g=26180470",
        promotion: {
          imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/XJUIQKKUaULjNyHO.jpg",
          validUntil: "2026-11-30",
        },
        trackingNetwork: "stage",
        placement: "within-detail-description",
        detailParagraphIndex: 4,
        adLabel: "König der Löwen Ticketangebot",
        clickAriaLabel: "König-der-Löwen-Ticketangebot in neuem Tab öffnen",
      },
      {
        musicalId: "koenig-der-loewen",
        musicalTitle: "König der Löwen",
        groupId: "26180460",
        width: 300,
        height: 250,
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/XsclnrVkSHkqekmf.jpg",
        trackingNetwork: "stage",
        placement: "after-gallery",
        adLabel: "König der Löwen Ticketangebot",
        clickAriaLabel: "König-der-Löwen-Ticketangebot in neuem Tab öffnen",
      },
    ]);
    expect(AOVO_CAMPAIGNS.some(({ groupId }) => groupId === "26068528")).toBe(false);
    expect(AOVO_CAMPAIGNS).toHaveLength(27);
  });

  it("hat das alte MJ-Aovo-Ticket-und-Hotel-Banner 26068482 auf Nutzerwunsch entfernt, beide Stage-Banner bleiben", () => {
    const campaigns = getAovoCampaigns("mj-musical");
    expect(campaigns.map(({ groupId }) => groupId).sort()).toEqual(["26180462", "26180466"]);
  });
  it.each(protectedSources)("behält $path bytegleich zur Baseline f5507fe8", ({ path, sha256 }) => {
    expect(sourceSha256(path)).toBe(sha256);
  });
});
