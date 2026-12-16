import React from "react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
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

const imagePath = "/images/atg-moulin-5030563.jpg";

describe("Moulin Rouge ATG wide creative 2026-12-16", () => {
  it("uses the exact replacement wide IDs, URLs, native format, and static image path", () => {
    const campaign = getAwinShowCampaign("moulinrouge");
    const wide = campaign?.creatives.wide;

    expect(campaign?.partner).toBe("atg");
    expect(campaign?.wideDetailParagraphIndex).toBe(4);
    expect(wide).toMatchObject({
      creativeId: "5030563",
      clickUrl: "https://www.awin1.com/cread.php?s=5030563&v=111888&q=597568&r=2865727",
      impressionUrl: "https://www.awin1.com/cshow.php?s=5030563&v=111888&q=597568&r=2865727",
      imageUrl: imagePath,
      width: 728,
      height: 90,
    });
  });

  it("renders a real SSR banner with image, Anzeige, and ATG while omitting tracking src without consent", () => {
    const markup = renderBanner("wide");

    expect(markup).toContain('data-campaign-id="5030563"');
    expect(markup).toContain(`src="${imagePath}"`);
    expect(markup).toContain('width="728"');
    expect(markup).toContain('height="90"');
    expect(markup).toContain("Anzeige");
    expect(markup).toContain("ATG Tickets");
    expect(markup).toContain('data-testid="affiliate-impression-pixel"');
    expect(markup).not.toContain('data-testid="affiliate-impression-pixel" src=');
  });

  it("ships the unchanged 728×90 original rather than relying on a storage fallback", () => {
    const bytes = readFileSync(`client/public${imagePath}`);
    expect(bytes.length).toBe(38619);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(
      "7a18ace7b865782e259d8668b7e79c6fc14040d7bb6e2a5ba2780462d896b9e8",
    );
    expect(bytes.subarray(0, 2).toString("hex")).toBe("ffd8");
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
