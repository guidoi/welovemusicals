import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import AwinShowCampaignBanner, {
  AWIN_SHOW_CAMPAIGNS,
  getAwinShowCampaign,
} from "./AwinShowCampaignBanner";

function renderBanner(musicalId: string, format: "wide" | "square") {
  const campaign = getAwinShowCampaign(musicalId);
  if (!campaign) throw new Error(`Missing campaign for ${musicalId}`);

  return renderToStaticMarkup(
    <ConsentProvider>
      <AwinShowCampaignBanner campaign={campaign} format={format} />
    </ConsentProvider>,
  );
}

describe("AwinShowCampaignBanner", () => {
  it("uses the supplied Titanic native creatives and exact publisher identifiers", () => {
    const campaign = getAwinShowCampaign("titanic")!;
    for (const [format, id, width, height] of [["wide", "4303139", 728, 90], ["square", "4303132", 300, 250]] as const) {
      const creative = campaign.creatives[format];
      expect(creative.clickUrl).toBe(`https://www.awin1.com/cread.php?s=${id}&v=11388&q=492097&r=2865727`);
      expect(creative.impressionUrl).toBe(`https://www.awin1.com/cshow.php?s=${id}&v=11388&q=492097&r=2865727`);
      const html = renderBanner("titanic", format);
      expect(html).toContain(`src="/images/eventim-titanic-${id}.jpg"`);
      expect(html).toContain(`width="${width}"`);
      expect(html).toContain(`height="${height}"`);
      expect(html).not.toContain('<script');
      expect(html).not.toContain(`src="${creative.impressionUrl}"`);
    }
  });

  it("keeps the supplied Eventim creatives for Der Kleine Lord at native dimensions", () => {
    const campaign = getAwinShowCampaign("der-kleine-lord");
    const wide = renderBanner("der-kleine-lord", "wide");
    const square = renderBanner("der-kleine-lord", "square");

    expect(campaign?.partner).toBe("eventim");
    expect(campaign?.wideDetailParagraphIndex).toBe(2);
    expect(campaign?.creatives.wide.clickUrl).toContain("s=3663000");
    expect(campaign?.creatives.square.clickUrl).toContain("s=3662990");
    expect(wide).toContain('data-campaign-id="3663000"');
    expect(wide).toContain('width="728"');
    expect(wide).toContain('height="90"');
    expect(square).toContain('data-campaign-id="3662990"');
    expect(square).toContain('width="300"');
    expect(square).toContain('height="250"');
  });

  it("keeps the supplied native Fack Ju Göhte creatives and Awin paths", () => {
    const campaign = getAwinShowCampaign("fackjugoehte");
    const wide = renderBanner("fackjugoehte", "wide");
    const square = renderBanner("fackjugoehte", "square");

    expect(campaign?.partner).toBe("eventim");
    expect(campaign?.wideDetailParagraphIndex).toBe(6);
    expect(campaign?.creatives.wide.clickUrl).toContain("s=4568825");
    expect(campaign?.creatives.wide.impressionUrl).toContain("s=4568825");
    expect(campaign?.creatives.wide.imageUrl).toContain("PGhNOeeTILmvQnrv.jpg");
    expect(campaign?.creatives.square.clickUrl).toContain("s=4568821");
    expect(campaign?.creatives.square.impressionUrl).toContain("s=4568821");
    expect(campaign?.creatives.square.imageUrl).toContain("EQwzPBnYGrQFUlxB.jpg");
    expect(wide).toContain('data-campaign-id="4568825"');
    expect(wide).toContain('width="320"');
    expect(wide).toContain('height="50"');
    expect(square).toContain('data-campaign-id="4568821"');
    expect(square).toContain('width="180"');
    expect(square).toContain('height="150"');
  });

  it("keeps the supplied Eventim creatives for Drei Haselnüsse", () => {
    const campaign = getAwinShowCampaign("dreihaselnuesse");
    const wide = renderBanner("dreihaselnuesse", "wide");
    const square = renderBanner("dreihaselnuesse", "square");

    expect(campaign?.creatives.wide.clickUrl).toContain("s=3980776");
    expect(campaign?.creatives.square.clickUrl).toContain("s=3980773");
    expect(wide).toContain('data-campaign-id="3980776"');
    expect(wide).toContain('width="728"');
    expect(wide).toContain('height="90"');
    expect(square).toContain('data-campaign-id="3980773"');
    expect(square).toContain('width="300"');
    expect(square).toContain('height="250"');
  });

  it("keeps the supplied ATG creative IDs and formats for Glöckner and Phantom", () => {
    const gloeckner = getAwinShowCampaign("gloeckner-von-notre-dame");
    const phantom = getAwinShowCampaign("phantom-der-oper");
    const phantomSquare = renderBanner("phantom-der-oper", "square");

    expect(gloeckner?.partner).toBe("atg");
    expect(gloeckner?.creatives.wide.clickUrl).toContain("s=4882556");
    expect(gloeckner?.creatives.square.clickUrl).toContain("s=4882597");
    expect(phantom?.creatives.wide.clickUrl).toContain("s=4804894");
    expect(phantom?.creatives.square.clickUrl).toContain("s=4804879");
    expect(phantomSquare).toContain('width="160"');
    expect(phantomSquare).toContain('height="600"');
    expect(phantomSquare).toContain("ATG Tickets");
  });

  it("uses the supplied Moulin Rouge, Starlight, Biest and Rapunzel creative pairs at native dimensions", () => {
    const moulinRouge = getAwinShowCampaign("moulinrouge");
    const starlight = getAwinShowCampaign("starlight-express");
    const biest = getAwinShowCampaign("schoene-und-das-biest");
    const rapunzel = getAwinShowCampaign("rapunzel");
    const moulinRougeSquare = renderBanner("moulinrouge", "square");
    const starlightSquare = renderBanner("starlight-express", "square");

    expect(moulinRouge?.partner).toBe("atg");
    expect(moulinRouge?.wideDetailParagraphIndex).toBe(4);
    expect(moulinRouge?.creatives.wide.clickUrl).toContain("s=5030563");
    expect(moulinRouge?.creatives.square.clickUrl).toContain("s=5030565");
    expect(moulinRouge?.creatives.wide.imageUrl).toBe("/images/atg-moulin-5030563.jpg");
    expect(moulinRouge?.creatives.square.imageUrl).toBe("/images/atg-moulin-5030565.jpg");
    expect(moulinRougeSquare).toContain('width="600"');
    expect(moulinRougeSquare).toContain('height="600"');
    expect(moulinRougeSquare).toContain('loading="eager"');
    expect(moulinRougeSquare).toContain('decoding="sync"');

    expect(starlight?.partner).toBe("atg");
    expect(starlight?.wideDetailParagraphIndex).toBe(2);
    expect(starlight?.creatives.wide.clickUrl).toContain("s=3861515");
    expect(starlight?.creatives.square.clickUrl).toContain("s=3861568");
    expect(starlight?.creatives.wide.imageUrl).toBe("/images/atg-stex-3861515.jpg");
    expect(starlight?.creatives.square.imageUrl).toBe("/images/atg-stex-3861568.jpg");
    expect(starlightSquare).toContain('width="160"');
    expect(starlightSquare).toContain('height="600"');

    expect(biest?.partner).toBe("eventim");
    expect(biest?.wideDetailParagraphIndex).toBe(3);
    expect(biest?.creatives.wide.clickUrl).toContain("s=3736769");
    expect(biest?.creatives.square.clickUrl).toContain("s=3736775");
    expect(biest?.creatives.wide.imageUrl).toContain("ofkQWvwvsFFYcItR.jpg");
    expect(biest?.creatives.square.imageUrl).toContain("GDrhbvoacicMlOjP.jpg");

    expect(rapunzel?.partner).toBe("eventim");
    expect(rapunzel?.wideDetailParagraphIndex).toBe(2);
    expect(rapunzel?.creatives.wide.clickUrl).toContain("s=4573325");
    expect(rapunzel?.creatives.square.clickUrl).toContain("s=4573313");
    expect(rapunzel?.creatives.wide.imageUrl).toContain("kXTJLZsyeoxkPzcT.jpg");
    expect(rapunzel?.creatives.square.imageUrl).toContain("NnlhNtybfKuJEoGP.jpg");
    expect(renderBanner("rapunzel", "wide")).toContain('loading="eager"');
    expect(renderBanner("rapunzel", "wide")).toContain('decoding="sync"');
    const rapunzelWide = renderBanner("rapunzel", "wide");
    const rapunzelSquare = renderBanner("rapunzel", "square");
    expect(rapunzelWide).toContain("relative mx-auto mt-3 mb-8 w-full md:my-8");
    expect(rapunzelSquare).toContain("relative mx-auto my-8 w-full");
    expect(rapunzelWide).toContain('data-testid="affiliate-impression-pixel"');
  });

  it("contains every supplied Awin and ATG campaign pair", () => {
    expect(AWIN_SHOW_CAMPAIGNS.map((campaign) => campaign.musicalId)).toEqual([
      "titanic",
      "burlesque",
      "der-kleine-lord",
      "fackjugoehte",
      "dreihaselnuesse",
      "gloeckner-von-notre-dame",
      "phantom-der-oper",
      "moulinrouge",
      "starlight-express",
      "schoene-und-das-biest",
      "rapunzel",
    ]);
  });
});
