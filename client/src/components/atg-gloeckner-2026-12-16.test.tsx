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

const GLOECKNER_CREATIVES = [
  {
    format: "wide",
    creativeId: "4804814",
    imageUrl: "/images/atg-gloeckner-4804814.jpg",
    width: 728,
    height: 90,
    bytes: 37491,
    sha256: "69cb89abb30c770944001c392fae5e8577123f56bd27184ed2bc8a8b8be60631",
  },
  {
    format: "square",
    creativeId: "4804793",
    imageUrl: "/images/atg-gloeckner-4804793.jpg",
    width: 160,
    height: 600,
    bytes: 50964,
    sha256: "35d32f3891e48cab6d4c09c3ae97462f418eb910aa7ff45a07a03e55b7f0688d",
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

describe("ATG Glöckner approved originals – 2026-12-16", () => {
  it("keeps the exact replacement IDs, URLs, native dimensions, local paths and existing placements", () => {
    const campaign = requireCampaign("gloeckner-von-notre-dame");
    expect(campaign.musicalId).toBe("gloeckner-von-notre-dame");
    expect(campaign.partner).toBe("atg");
    expect(campaign.wideDetailParagraphIndex).toBe(4);

    for (const expected of GLOECKNER_CREATIVES) {
      const parameters = `s=${expected.creativeId}&v=111888&q=614926&r=2865727`;
      const creative = campaign.creatives[expected.format];
      expect(creative).toEqual({
        creativeId: expected.creativeId,
        clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
        impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
        imageUrl: expected.imageUrl,
        width: expected.width,
        height: expected.height,
      });
      for (const url of [creative.clickUrl, creative.impressionUrl]) {
        expect(new URL(url).searchParams.get("q")).toBe("614926");
        expect(url).not.toContain("614186");
        expect(url).not.toContain("4882557");
        expect(url).not.toContain("4882583");
      }
    }

    // The generic square slot keeps its existing placement, now using native 160×600.
    const detailSource = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(detailSource).toMatch(
      /awinShowCampaign && i === awinShowCampaign\.wideDetailParagraphIndex && \([\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="wide" \/>/,
    );
    expect(detailSource).toMatch(
      /data-testid="after-gallery-campaign-section"[\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="square" \/>/,
    );
  });

  it("renders both real SSR banners with Anzeige, ATG and native images but no impression src without consent", () => {
    expect(typeof window).toBe("undefined");

    for (const expected of GLOECKNER_CREATIVES) {
      const markup = renderBanner("gloeckner-von-notre-dame", expected.format);
      expectVisibleCreative(markup, expected);
      const placement = expected.format === "wide" ? "im Fließtext" : "nach der Bildergalerie";
      expect(markup).toContain(`aria-label="Anzeige: Disney Der Glöckner von Notre-Dame ${placement}"`);
      expect(markup).toContain('aria-label="Disney Der Glöckner von Notre-Dame bei ATG Tickets ansehen (Anzeige)"');
      expect(markup).toContain('alt="Disney Der Glöckner von Notre-Dame bei ATG Tickets"');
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
      expect(markup).not.toContain("4882557");
      expect(markup).not.toContain("4882583");
      expect(markup).not.toContain("614186");
    }
  });

  it("preserves both supplied native JPEG originals byte-for-byte and SHA-256", () => {
    for (const expected of GLOECKNER_CREATIVES) {
      const image = readFileSync(new URL(`../../public${expected.imageUrl}`, import.meta.url));
      expect(image.byteLength).toBe(expected.bytes);
      expect(createHash("sha256").update(image).digest("hex")).toBe(expected.sha256);
      // The original hashes also reject conversion, recompression or resizing.
      expect(image.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    }
  });

  it("protects Moulin Rouge, STEX and Phantom IDs, queries, URLs, local paths and native display formats", () => {
    const protectedCampaigns = [
      {
        musicalId: "moulinrouge",
        queryId: "597568",
        wideDetailParagraphIndex: 4,
        creatives: [
          { format: "wide", creativeId: "5030563", imageUrl: "/images/atg-moulin-5030563.jpg", width: 728, height: 90 },
          { format: "square", creativeId: "5030565", imageUrl: "/images/atg-moulin-5030565.jpg", width: 600, height: 600 },
        ],
      },
      {
        musicalId: "starlight-express",
        queryId: "508544",
        wideDetailParagraphIndex: 2,
        creatives: [
          { format: "wide", creativeId: "3861515", imageUrl: "/images/atg-stex-3861515.jpg", width: 728, height: 90 },
          { format: "square", creativeId: "3861568", imageUrl: "/images/atg-stex-3861568.jpg", width: 160, height: 600 },
        ],
      },
      {
        musicalId: "phantom-der-oper",
        queryId: "602812",
        wideDetailParagraphIndex: 4,
        creatives: [
          { format: "wide", creativeId: "4804894", imageUrl: "/images/atg-phantom-4804894.jpg", width: 728, height: 90 },
          { format: "square", creativeId: "4804879", imageUrl: "/images/atg-phantom-4804879.jpg", width: 160, height: 600 },
        ],
      },
    ] as const;

    for (const protectedCampaign of protectedCampaigns) {
      const campaign = requireCampaign(protectedCampaign.musicalId);
      expect(campaign.partner).toBe("atg");
      expect(campaign.wideDetailParagraphIndex).toBe(protectedCampaign.wideDetailParagraphIndex);

      for (const expected of protectedCampaign.creatives) {
        const parameters = `s=${expected.creativeId}&v=111888&q=${protectedCampaign.queryId}&r=2865727`;
        expect(campaign.creatives[expected.format]).toEqual({
          creativeId: expected.creativeId,
          clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
          impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
          imageUrl: expected.imageUrl,
          width: expected.width,
          height: expected.height,
        });
        const markup = renderBanner(protectedCampaign.musicalId, expected.format);
        expectVisibleCreative(markup, expected);
        expect(markup).toContain("ATG Tickets");
      }
    }
  });
});
