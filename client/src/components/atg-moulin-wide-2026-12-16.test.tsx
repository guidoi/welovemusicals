import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import AwinShowCampaignBanner, {
  getAwinShowCampaign,
} from "./AwinShowCampaignBanner";

function renderBanner(format: "wide" | "square") {
  const campaign = getAwinShowCampaign("moulinrouge");
  if (!campaign) throw new Error("Missing Moulin Rouge campaign");

  return renderToStaticMarkup(
    <ConsentProvider>
      <AwinShowCampaignBanner campaign={campaign} format={format} />
    </ConsentProvider>,
  );
}

describe("Moulin Rouge ATG wide creative 2026-12-16", () => {
  it("uses the exact replacement wide IDs, URLs, native format, and project image path", () => {
    const campaign = getAwinShowCampaign("moulinrouge");
    const wide = campaign?.creatives.wide;

    expect(campaign?.partner).toBe("atg");
    expect(campaign?.wideDetailParagraphIndex).toBe(4);
    expect(wide).toMatchObject({
      creativeId: "5030563",
      clickUrl: "https://www.awin1.com/cread.php?s=5030563&v=111888&q=597568&r=2865727",
      impressionUrl: "https://www.awin1.com/cshow.php?s=5030563&v=111888&q=597568&r=2865727",
      width: 728,
      height: 90,
    });
    expect(wide?.imageUrl).toContain("/manus-storage/public/atg-moulin-5030563_");
  });

  it("renders a real SSR banner with image, Anzeige, and ATG while omitting tracking src without consent", () => {
    const markup = renderBanner("wide");

    expect(markup).toContain('data-campaign-id="5030563"');
    expect(markup).toContain("/manus-storage/public/atg-moulin-5030563_");
    expect(markup).toContain('width="728"');
    expect(markup).toContain('height="90"');
    expect(markup).toContain("Anzeige");
    expect(markup).toContain("ATG Tickets");
    expect(markup).toContain('data-testid="affiliate-impression-pixel"');
    expect(markup).not.toContain('data-testid="affiliate-impression-pixel" src=');
  });

  it("keeps the original Moulin Rouge square creative unchanged", () => {
    const campaign = getAwinShowCampaign("moulinrouge");
    const square = campaign?.creatives.square;

    expect(square).toMatchObject({
      creativeId: "4782560",
      clickUrl: "https://www.awin1.com/cread.php?s=4782560&v=111888&q=597568&r=2865727",
      impressionUrl: "https://www.awin1.com/cshow.php?s=4782560&v=111888&q=597568&r=2865727",
      imageUrl:
        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/LLbYiHYYucAcIsfS.jpg",
      width: 600,
      height: 600,
    });
  });
});
