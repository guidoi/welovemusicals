import React from "react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import AwinShowCampaignBanner, {
  getAwinShowCampaign,
} from "./AwinShowCampaignBanner";

const squareImagePath = "/images/atg-moulin-5030565.jpg";
const wideImagePath = "/images/atg-moulin-5030563.jpg";

function renderBanner(format: "wide" | "square") {
  const campaign = getAwinShowCampaign("moulinrouge");
  if (!campaign) throw new Error("Missing Moulin Rouge campaign");

  return renderToStaticMarkup(
    <ConsentProvider>
      <AwinShowCampaignBanner campaign={campaign} format={format} />
    </ConsentProvider>,
  );
}

function jpegDimensions(bytes: Buffer) {
  const startOfFrameMarkers = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6,
    0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
  ]);

  for (let offset = 2; offset + 8 < bytes.length; ) {
    if (bytes[offset] !== 0xff) throw new Error("Invalid JPEG segment");
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset++];
    if (startOfFrameMarkers.has(marker)) {
      return {
        width: bytes.readUInt16BE(offset + 5),
        height: bytes.readUInt16BE(offset + 3),
      };
    }
    if (marker === 0xda || marker === 0xd9) break;
    offset += bytes.readUInt16BE(offset);
  }

  throw new Error("Missing JPEG frame dimensions");
}

describe("Moulin Rouge ATG square creative 2026-12-16", () => {
  it("uses the exact replacement click and impression URLs and local image at 600×600 display size", () => {
    const campaign = getAwinShowCampaign("moulinrouge");

    expect(campaign?.partner).toBe("atg");
    expect(campaign?.creatives.square).toEqual({
      creativeId: "5030565",
      clickUrl: "https://www.awin1.com/cread.php?s=5030565&v=111888&q=597568&r=2865727",
      impressionUrl: "https://www.awin1.com/cshow.php?s=5030565&v=111888&q=597568&r=2865727",
      imageUrl: squareImagePath,
      width: 600,
      height: 600,
    });
  });

  it("renders the square after the gallery in SSR with Anzeige and ATG but no impression request without consent", () => {
    const markup = renderBanner("square");
    const pixel = markup.match(/<img\b[^>]*data-testid="affiliate-impression-pixel"[^>]*>/)?.[0];

    expect(markup).toContain('data-campaign-id="5030565"');
    expect(markup).toContain(`src="${squareImagePath}"`);
    expect(markup).toContain('width="600"');
    expect(markup).toContain('height="600"');
    expect(markup).toContain('style="max-width:600px"');
    expect(markup).toContain("relative mx-auto my-8 w-full");
    expect(markup).toContain("nach der Bildergalerie");
    expect(markup).toContain("Anzeige");
    expect(markup).toContain("ATG Tickets");
    expect(markup).toContain('loading="eager"');
    expect(markup).toContain('decoding="sync"');
    expect(pixel).toBeDefined();
    expect(pixel).not.toMatch(/\ssrc\s*=/);
    expect(markup).not.toContain("awin1.com/cshow.php");
    expect(markup).not.toContain("4782560");
    expect(markup).not.toContain("LLbYiHYYucAcIsfS.jpg");
  });

  it("ships the byte-identical 1200×1200 original JPEG without resizing the source to its 600×600 display size", () => {
    const bytes = readFileSync(`client/public${squareImagePath}`);

    expect(bytes.length).toBe(478737);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(
      "164781eec9115031cbe06a35eb3a48c8f89994807cc441b326ab91776d0585b5",
    );
    expect(bytes.subarray(0, 2).toString("hex")).toBe("ffd8");
    expect(bytes.subarray(-2).toString("hex")).toBe("ffd9");
    expect(jpegDimensions(bytes)).toEqual({ width: 1200, height: 1200 });
  });

  it("keeps wide creative 5030563, its image, 728×90 format and fourth body-text placement unchanged", () => {
    const campaign = getAwinShowCampaign("moulinrouge");
    const markup = renderBanner("wide");

    expect(campaign?.wideDetailParagraphIndex).toBe(4);
    expect(campaign?.creatives.wide).toEqual({
      creativeId: "5030563",
      clickUrl: "https://www.awin1.com/cread.php?s=5030563&v=111888&q=597568&r=2865727",
      impressionUrl: "https://www.awin1.com/cshow.php?s=5030563&v=111888&q=597568&r=2865727",
      imageUrl: wideImagePath,
      width: 728,
      height: 90,
    });
    expect(markup).toContain('data-campaign-id="5030563"');
    expect(markup).toContain(`src="${wideImagePath}"`);
    expect(markup).toContain('width="728"');
    expect(markup).toContain('height="90"');
    expect(markup).toContain("im Fließtext");
    expect(markup).not.toContain(squareImagePath);
  });
});
