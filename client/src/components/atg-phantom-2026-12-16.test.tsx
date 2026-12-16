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

const PHANTOM_CREATIVES = [
  {
    format: "wide",
    creativeId: "4804894",
    imageUrl: "/images/atg-phantom-4804894.jpg",
    width: 728,
    height: 90,
    bytes: 104035,
    sha256: "373d50914e27f9d2ee03d8b173f3f5c2ea5c8b9353739d572ac0e4d8850cd978",
  },
  {
    format: "square",
    creativeId: "4804879",
    imageUrl: "/images/atg-phantom-4804879.jpg",
    width: 160,
    height: 600,
    bytes: 140205,
    sha256: "264f7ec68294f8cc7274f6a952454757dbc3c5679cd1e1b865bc16dabf57d535",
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

describe("ATG Phantom approved originals – 2026-12-16", () => {
  it("keeps the exact approved IDs, AWIN click/impression URLs, native dimensions and placement paths", () => {
    const campaign = requireCampaign("phantom-der-oper");
    expect(campaign.partner).toBe("atg");
    expect(campaign.wideDetailParagraphIndex).toBe(4);

    for (const expected of PHANTOM_CREATIVES) {
      const parameters = `s=${expected.creativeId}&v=111888&q=602812&r=2865727`;
      expect(campaign.creatives[expected.format]).toEqual({
        creativeId: expected.creativeId,
        clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
        impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
        imageUrl: expected.imageUrl,
        width: expected.width,
        height: expected.height,
      });
    }

    // The generic square slot retains the approved 160×600 lower creative.
    const detailSource = readFileSync(new URL("../pages/MusicalDetail.tsx", import.meta.url), "utf8");
    expect(detailSource).toMatch(
      /awinShowCampaign && i === awinShowCampaign\.wideDetailParagraphIndex && \([\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="wide" \/>/,
    );
    expect(detailSource).toMatch(
      /data-testid="after-gallery-campaign-section"[\s\S]*?<AwinShowCampaignBanner campaign=\{awinShowCampaign\} format="square" \/>/,
    );
  });

  it("renders both real banners with Anzeige, ATG and native images but no impression src without consent", () => {
    expect(typeof window).toBe("undefined");

    for (const expected of PHANTOM_CREATIVES) {
      const markup = renderBanner("phantom-der-oper", expected.format);
      expectVisibleCreative(markup, expected);
      const placement = expected.format === "wide" ? "im Fließtext" : "nach der Bildergalerie";
      expect(markup).toContain(`aria-label="Anzeige: Das Phantom der Oper ${placement}"`);
      expect(markup).toContain('aria-label="Das Phantom der Oper bei ATG Tickets ansehen (Anzeige)"');
      expect(markup).toContain('alt="Das Phantom der Oper bei ATG Tickets"');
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
      expect(markup).not.toContain("4804889");
    }
  });

  it("preserves both supplied native JPEG originals byte-for-byte and SHA-256", () => {
    for (const expected of PHANTOM_CREATIVES) {
      const image = readFileSync(new URL(`../../public${expected.imageUrl}`, import.meta.url));
      expect(image.byteLength).toBe(expected.bytes);
      expect(createHash("sha256").update(image).digest("hex")).toBe(expected.sha256);
      // The original hashes also reject conversion, recompression or resizing.
      expect(image.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    }
  });

  it("protects Moulin Rouge and STEX IDs, URLs, local paths and native display formats", () => {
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
