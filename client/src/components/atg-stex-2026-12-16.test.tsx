import React from "react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import AwinShowCampaignBanner, {
  getAwinShowCampaign,
  type AwinShowCampaignFormat,
} from "./AwinShowCampaignBanner";

const STEX_CREATIVES = [
  {
    format: "wide",
    creativeId: "3861515",
    imageUrl: "/images/atg-stex-3861515.jpg",
    width: 728,
    height: 90,
    bytes: 64536,
    sha256: "60a7e13c856691a851eec096b15145514135906579677fbe8eb016290f988bd7",
  },
  {
    format: "square",
    creativeId: "3861568",
    imageUrl: "/images/atg-stex-3861568.jpg",
    width: 160,
    height: 600,
    bytes: 112286,
    sha256: "075841df2b61e8f1fdf41fdce15a96d79e1bfbd3a3718a369657f56a92b1fd08",
  },
] as const;

function requireCampaign(musicalId: string) {
  const campaign = getAwinShowCampaign(musicalId);
  if (!campaign) throw new Error(`Missing campaign for ${musicalId}`);
  return campaign;
}

function renderBanner(musicalId: string, format: AwinShowCampaignFormat) {
  return renderToStaticMarkup(
    <ConsentProvider>
      <AwinShowCampaignBanner campaign={requireCampaign(musicalId)} format={format} />
    </ConsentProvider>,
  );
}

function imageTags(markup: string) {
  return markup.match(/<img\b[^>]*>/g) ?? [];
}

function expectVisibleCreative(
  markup: string,
  creative: { creativeId: string; imageUrl: string; width: number; height: number },
) {
  expect(markup).toContain(`data-campaign-id="${creative.creativeId}"`);
  const images = imageTags(markup).filter((tag) => tag.includes(`src="${creative.imageUrl}"`));
  expect(images).toHaveLength(1);
  expect(images[0]).toContain(`width="${creative.width}"`);
  expect(images[0]).toContain(`height="${creative.height}"`);
  expect(images[0]).toContain('loading="eager"');
  expect(images[0]).toContain('decoding="sync"');
}

describe("ATG Starlight Express approved originals – 2026-12-16", () => {
  it("keeps the exact approved IDs, AWIN click/impression URLs, native formats and placement paths", () => {
    const campaign = requireCampaign("starlight-express");
    expect(campaign.partner).toBe("atg");
    expect(campaign.wideDetailParagraphIndex).toBe(2);

    for (const expected of STEX_CREATIVES) {
      const parameters = `s=${expected.creativeId}&v=111888&q=508544&r=2865727`;
      expect(campaign.creatives[expected.format]).toEqual({
        creativeId: expected.creativeId,
        clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
        impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
        imageUrl: expected.imageUrl,
        width: expected.width,
        height: expected.height,
      });
    }

    // Keep the existing wide theater-text placement and the lower gallery slot.
    const detailSource = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(detailSource).toMatch(
      /awinShowCampaign && i === awinShowCampaign\.wideDetailParagraphIndex && \([\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="wide" \/>/,
    );
    expect(detailSource).toMatch(
      /data-testid="after-gallery-campaign-section"[\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="square" \/>/,
    );
  });

  it("renders both real banners with Anzeige, ATG and native images but no pixel src without consent", () => {
    expect(typeof window).toBe("undefined");

    for (const expected of STEX_CREATIVES) {
      const markup = renderBanner("starlight-express", expected.format);
      expectVisibleCreative(markup, expected);
      const placement = expected.format === "wide" ? "im Fließtext" : "nach der Bildergalerie";
      expect(markup).toContain(`aria-label="Anzeige: Starlight Express ${placement}"`);
      expect(markup).toContain('aria-label="Starlight Express bei ATG Tickets ansehen (Anzeige)"');
      expect(markup).toContain('alt="Starlight Express bei ATG Tickets"');
      expect(markup).toMatch(/<p\b[^>]*>Anzeige<\/p>/);
      expect(markup).toContain(`style="max-width:${expected.width}px"`);

      const pixels = imageTags(markup).filter((tag) =>
        tag.includes('data-testid="affiliate-impression-pixel"'),
      );
      expect(pixels).toHaveLength(1);
      expect(pixels[0]).not.toMatch(/\s(?:src|srcset)\s*=/i);
      expect(pixels[0]).toContain('width="1"');
      expect(pixels[0]).toContain('height="1"');
      expect(markup).not.toContain("www.awin1.com/cshow.php");
      expect(markup).not.toContain("4785482");
      expect(markup).not.toContain("4785481");
    }
  });

  it("preserves both supplied single-frame JPEG originals byte-for-byte and SHA-256", () => {
    for (const expected of STEX_CREATIVES) {
      const image = readFileSync(new URL(`../../public${expected.imageUrl}`, import.meta.url));
      expect(image.byteLength).toBe(expected.bytes);
      expect(createHash("sha256").update(image).digest("hex")).toBe(expected.sha256);
      // The exact original hash also protects against animation/conversion or recompression.
      expect(image.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    }
  });

  it("does not change Moulin Rouge IDs, image paths or the 728×90 and 600×600 display formats", () => {
    const campaign = requireCampaign("moulinrouge");
    expect(campaign.partner).toBe("atg");
    expect(campaign.wideDetailParagraphIndex).toBe(4);

    const originals = [
      { format: "wide", creativeId: "5030563", imageUrl: "/images/atg-moulin-5030563.jpg", width: 728, height: 90 },
      { format: "square", creativeId: "5030565", imageUrl: "/images/atg-moulin-5030565.jpg", width: 600, height: 600 },
    ] as const;

    for (const expected of originals) {
      const parameters = `s=${expected.creativeId}&v=111888&q=597568&r=2865727`;
      expect(campaign.creatives[expected.format]).toEqual({
        creativeId: expected.creativeId,
        clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
        impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
        imageUrl: expected.imageUrl,
        width: expected.width,
        height: expected.height,
      });
      const markup = renderBanner("moulinrouge", expected.format);
      expectVisibleCreative(markup, expected);
      expect(markup).toContain("ATG Tickets");
    }
  });
});
