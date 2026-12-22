import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const musicalDetailSource = readFileSync(new URL("./MusicalDetail.tsx", import.meta.url), "utf8");

describe("MJ-Kampagnenplatzierung", () => {
  it("löst Detailseiten ausschließlich aus dem aktiven Katalog auf", () => {
    expect(musicalDetailSource).toContain("getActiveMusicals(managedMusicals).find");
  });

  it("behält das schmale MJ-Banner im vollständigen Fließtext nach den Terminen", () => {
    const inlineCampaign = musicalDetailSource.indexOf('inlineDescriptionCampaign?.placement === "within-detail-description"');
    const tourDates = musicalDetailSource.indexOf("{/* Tour Dates */}");

    expect(inlineCampaign).toBeGreaterThan(-1);
    expect(inlineCampaign).toBeGreaterThan(tourDates);
    expect(musicalDetailSource).toContain('data-testid="within-detail-description-campaign"');
    expect(musicalDetailSource).toContain('data-testid="within-detail-description-campaign-mobile"');
    expect(musicalDetailSource).toContain('className="hidden lg:block" data-testid="within-detail-description-campaign"');
    expect(musicalDetailSource).toContain('className="lg:hidden" data-testid="within-detail-description-campaign-mobile"');
  });

  it("platziert große Kampagnen nach der Bildergalerie und vor dem Wissensbereich", () => {
    const gallery = musicalDetailSource.indexOf("{/* Gallery */}");
    const campaignPlacement = musicalDetailSource.indexOf('visibleAfterGalleryCampaigns.length > 0');
    const showFacts = musicalDetailSource.indexOf("{/* Show Facts + FAQ */}");

    expect(campaignPlacement).toBeGreaterThan(-1);
    expect(campaignPlacement).toBeGreaterThan(gallery);
    expect(showFacts).toBeGreaterThan(campaignPlacement);
    expect(musicalDetailSource).toContain('data-testid="after-gallery-campaign-section"');
  });

  it("platziert die Aovo-Reisekampagne getrennt nach FAQ und Hotelbereich", () => {
    const faqCampaign = musicalDetailSource.indexOf('afterFaqCampaigns.length > 0');
    const hotelSection = musicalDetailSource.indexOf('{/* HRS-Hotelbereich');
    const lowerCampaignSection = musicalDetailSource.indexOf('{/* Kampagnenanzeigen bleiben unabhängig');

    expect(faqCampaign).toBeGreaterThan(hotelSection);
    expect(lowerCampaignSection).toBeGreaterThan(faqCampaign);
    expect(musicalDetailSource).toContain('data-testid="after-faq-campaign-section"');
    expect(musicalDetailSource).toContain("hasCompactAfterFaqCampaign");
    expect(musicalDetailSource).toContain('"bg-background pt-2 pb-10 md:pt-3 md:pb-12"');
  });

  it("rendert platzierte Kampagnen nicht ein zweites Mal im unteren Kampagnenbereich", () => {
    expect(musicalDetailSource).toContain('aovoCampaign && !aovoCampaign.placement');
  });

  it("rendert nach Ende der Fack-Ju-Göhte-Back-to-School-Aktion keine Sale-Creatives", () => {
    expect(musicalDetailSource).not.toContain("EventimFackJuGoehteBanner");
    expect(musicalDetailSource).not.toContain('musical.id === "fackjugoehte" && i === 5');
  });

  it("platziert die Dracula-Creatives im oberen Fließtext und nach der Bildergalerie", () => {
    const wideBanner = musicalDetailSource.indexOf('<EventimDraculaBanner format="wide" />');
    const gallery = musicalDetailSource.indexOf("{/* Gallery */}");
    const squareBanner = musicalDetailSource.indexOf('<EventimDraculaBanner format="square" />');
    const showFacts = musicalDetailSource.indexOf("{/* Show Facts + FAQ */}");

    expect(wideBanner).toBeGreaterThan(-1);
    expect(squareBanner).toBeGreaterThan(gallery);
    expect(squareBanner).toBeLessThan(showFacts);
  });

  it("platziert die neuen Eventim- und ATG-Creatives im Fließtext und nach der Bildergalerie", () => {
    const wideBanner = musicalDetailSource.indexOf('<AwinShowCampaignBanner campaign={awinShowCampaign} format="wide" />');
    const gallery = musicalDetailSource.indexOf("{/* Gallery */}");
    const squareBanner = musicalDetailSource.indexOf('<AwinShowCampaignBanner campaign={awinShowCampaign} format="square" />');
    const showFacts = musicalDetailSource.indexOf("{/* Show Facts + FAQ */}");

    expect(musicalDetailSource).toContain('import AwinShowCampaignBanner, { getAwinShowCampaign }');
    expect(musicalDetailSource).toContain('const awinShowCampaign = getAwinShowCampaign(musical.id)');
    expect(wideBanner).toBeGreaterThan(-1);
    expect(squareBanner).toBeGreaterThan(gallery);
    expect(squareBanner).toBeLessThan(showFacts);
    expect(musicalDetailSource).toContain('data-testid="awin-show-campaign-mobile"');
    expect(musicalDetailSource).toContain('<div className="hidden lg:block">\n                              <AwinShowCampaignBanner campaign={awinShowCampaign} format="wide" />');
  });

  it("rendert ein konfiguriertes DKL-Pressefoto im oberen Fließtext statt eine leere Galerie vorauszusetzen", () => {
    const description = musicalDetailSource.indexOf("musical.detailDescription.split('\\n\\n').map");
    const inlineImage = musicalDetailSource.indexOf("musical.inlineDetailImage && musical.inlineDetailImageAfterParagraphIndex === i");
    const gallery = musicalDetailSource.indexOf("{/* Gallery */}");

    expect(description).toBeGreaterThan(-1);
    expect(inlineImage).toBeGreaterThan(description);
    expect(gallery).toBeLessThan(description);
    expect(musicalDetailSource).toContain('data-testid="inline-detail-image"');
    expect(musicalDetailSource).toContain("src={musical.inlineDetailImage.url}");
  });

  it("bewahrt die definierte Reihenfolge von Keyvisual und Trailer auf Desktop und Mobil", () => {
    const desktopKeyvisual = musicalDetailSource.indexOf('className="hidden lg:block lg:col-span-1 order-1 lg:order-1"');
    const mobileTrailer = musicalDetailSource.indexOf('data-testid="mobile-inline-trailer"');
    const mobileKeyvisual = musicalDetailSource.indexOf("{/* Mobile Keyvisual:");
    const desktopTrailer = musicalDetailSource.indexOf('data-testid="desktop-trailer-section"');
    const tourDates = musicalDetailSource.indexOf("{/* Tour Dates */}");

    expect(desktopKeyvisual).toBeGreaterThan(-1);
    expect(desktopKeyvisual).toBeLessThan(tourDates);
    expect(musicalDetailSource).not.toContain("{musical.youtubeTrailerId ? (");
    expect(mobileTrailer).toBeGreaterThan(-1);
    expect(mobileKeyvisual).toBeGreaterThan(mobileTrailer);
    expect(musicalDetailSource).not.toContain("!musical.youtubeTrailerId && (musical.id === 'moulinrouge'");
    expect(desktopTrailer).toBeGreaterThan(mobileKeyvisual);
    expect(tourDates).toBeLessThan(mobileTrailer);
    expect(musicalDetailSource).toContain("musical.id === 'tina-das-musical'");
    expect(musicalDetailSource).toContain("musical.id === 'tina-das-musical' ? i === 1");
    expect(musicalDetailSource).toContain("const desktopKeyvisual = musical.keyvisual || musical.image");
    expect(musicalDetailSource).toContain('<MusicalKeyVisual image={desktopKeyvisual}');
    expect(musicalDetailSource).not.toContain("keyvisualMobile");
  });
});
