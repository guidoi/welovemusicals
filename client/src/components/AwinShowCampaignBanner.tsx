import React from "react";
import AffiliateImpressionPixel from "@/components/AffiliateImpressionPixel";
import { useConsent } from "@/contexts/ConsentContext";
import { trackAffiliateTicketClick } from "@/lib/category-analytics";
import { useSafeAffiliateTicketLink } from "@/lib/use-affiliate-link-target";
import { useAffiliateLinkFallbackLogging } from "@/lib/affiliate-link-fallback-logger";

export type AwinShowCampaignFormat = "wide" | "square";
type AwinPartner = "eventim" | "atg";

type AwinShowCreative = {
  creativeId: string;
  clickUrl: string;
  impressionUrl: string;
  imageUrl: string;
  width: number;
  height: number;
};

export type AwinShowCampaign = {
  musicalId: string;
  title: string;
  partner: AwinPartner;
  wideDetailParagraphIndex: number;
  creatives: Record<AwinShowCampaignFormat, AwinShowCreative>;
};

const createAwinCreative = ({
  creativeId,
  merchantId,
  queryId,
  imageUrl,
  width,
  height,
}: {
  creativeId: string;
  merchantId: string;
  queryId: string;
  imageUrl: string;
  width: number;
  height: number;
}): AwinShowCreative => {
  const parameters = `s=${creativeId}&v=${merchantId}&q=${queryId}&r=2865727`;
  return {
    creativeId,
    clickUrl: `https://www.awin1.com/cread.php?${parameters}`,
    impressionUrl: `https://www.awin1.com/cshow.php?${parameters}`,
    imageUrl,
    width,
    height,
  };
};

/**
 * Native creatives avoid executing advertiser document.write snippets.  The image
 * itself is hosted by the project; AWIN impressions only load after affiliate consent.
 */
export const AWIN_SHOW_CAMPAIGNS: readonly AwinShowCampaign[] = [
  {
    musicalId: "titanic",
    title: "TITANIC – Die letzte Nacht",
    partner: "eventim",
    wideDetailParagraphIndex: 2,
    creatives: {
      wide: createAwinCreative({
        creativeId: "4303139",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "/images/eventim-titanic-4303139.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "4303132",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "/images/eventim-titanic-4303132.jpg",
        width: 300,
        height: 250,
      }),
    },
  },
  {
    musicalId: "burlesque",
    title: "Burlesque – Das Musical",
    partner: "eventim",
    wideDetailParagraphIndex: 2,
    creatives: {
      wide: createAwinCreative({
        creativeId: "3742375",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "/images/eventim-burlesque-3742375.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "4643443",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "/images/eventim-burlesque-4643443.jpg",
        width: 300,
        height: 250,
      }),
    },
  },
  {
    musicalId: "der-kleine-lord",
    title: "Der Kleine Lord – Das Musical",
    partner: "eventim",
    // Nach dem vollständigen Abschnitt zu Ceddies Reise und vor dem Cast-Abschnitt.
    wideDetailParagraphIndex: 2,
    creatives: {
      wide: createAwinCreative({
        creativeId: "3663000",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/uVQHbJxsGeZwpXYA.jpeg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "3662990",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/AkVpArEaKdeKaAcN.jpeg",
        width: 300,
        height: 250,
      }),
    },
  },
  {
    musicalId: "fackjugoehte",
    title: "Fack Ju Göhte – Das Musical",
    partner: "eventim",
    // Nach dem vollständigen oberen Fließtext, unterhalb des Keyvisual-Kontexts.
    wideDetailParagraphIndex: 6,
    creatives: {
      wide: createAwinCreative({
        creativeId: "4568825",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/PGhNOeeTILmvQnrv.jpg",
        width: 320,
        height: 50,
      }),
      square: createAwinCreative({
        creativeId: "4568821",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/EQwzPBnYGrQFUlxB.jpg",
        width: 180,
        height: 150,
      }),
    },
  },
  {
    musicalId: "dreihaselnuesse",
    title: "Drei Haselnüsse für Aschenbrödel",
    partner: "eventim",
    wideDetailParagraphIndex: 3,
    creatives: {
      wide: createAwinCreative({
        creativeId: "3980776",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/QnxiMgIPvccVyvto.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "3980773",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/iPsFKigUrFQWvbNt.jpg",
        width: 300,
        height: 250,
      }),
    },
  },
  {
    musicalId: "gloeckner-von-notre-dame",
    title: "Disney Der Glöckner von Notre-Dame",
    partner: "atg",
    wideDetailParagraphIndex: 4,
    creatives: {
      wide: createAwinCreative({
        creativeId: "4882556",
        merchantId: "111888",
        queryId: "614926",
        imageUrl: "/images/atg-gloeckner-4882556.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "4882597",
        merchantId: "111888",
        queryId: "614926",
        imageUrl: "/images/atg-gloeckner-4882597.jpg",
        width: 160,
        height: 600,
      }),
    },
  },
  {
    musicalId: "phantom-der-oper",
    title: "Das Phantom der Oper",
    partner: "atg",
    wideDetailParagraphIndex: 4,
    creatives: {
      wide: createAwinCreative({
        creativeId: "4804894",
        merchantId: "111888",
        queryId: "602812",
        imageUrl: "/images/atg-phantom-4804894.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "4804879",
        merchantId: "111888",
        queryId: "602812",
        imageUrl: "/images/atg-phantom-4804879.jpg",
        width: 160,
        height: 600,
      }),
    },
  },
  {
    musicalId: "moulinrouge",
    title: "Moulin Rouge! Das Musical",
    partner: "atg",
    // Nach dem vollständigen Abschnitt zur Theaterverwandlung,
    // vor dem abschließenden Tony-Award-Kontext.
    wideDetailParagraphIndex: 4,
    creatives: {
      wide: createAwinCreative({
        creativeId: "5030563",
        merchantId: "111888",
        queryId: "597568",
        imageUrl: "/images/atg-moulin-5030563.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "5030565",
        merchantId: "111888",
        queryId: "597568",
        imageUrl: "/images/atg-moulin-5030565.jpg",
        width: 600,
        height: 600,
      }),
    },
  },
  {
    musicalId: "starlight-express",
    title: "Starlight Express",
    partner: "atg",
    // Nach dem vollständigen Rollschuh-Action-Abschnitt,
    // vor der Geschichte von Rusty.
    wideDetailParagraphIndex: 2,
    creatives: {
      wide: createAwinCreative({
        creativeId: "3861515",
        merchantId: "111888",
        queryId: "508544",
        imageUrl: "/images/atg-stex-3861515.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "3861568",
        merchantId: "111888",
        queryId: "508544",
        imageUrl: "/images/atg-stex-3861568.jpg",
        width: 160,
        height: 600,
      }),
    },
  },
  {
    musicalId: "schoene-und-das-biest",
    title: "Die Schöne und das Biest – Das neue Musical",
    partner: "eventim",
    // Nach dem vollständigen Familienabschnitt, vor den Tourneestädten.
    wideDetailParagraphIndex: 3,
    creatives: {
      wide: createAwinCreative({
        creativeId: "3736769",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/ofkQWvwvsFFYcItR.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "3736775",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/GDrhbvoacicMlOjP.jpg",
        width: 300,
        height: 250,
      }),
    },
  },
  {
    musicalId: "rapunzel",
    title: "Rapunzel – Das märchenhafte Musical",
    partner: "eventim",
    // Nach dem vollständigen Märchen- und Musikabschnitt,
    // vor dem kreativen Traumteam.
    wideDetailParagraphIndex: 2,
    creatives: {
      wide: createAwinCreative({
        creativeId: "4573325",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/kXTJLZsyeoxkPzcT.jpg",
        width: 728,
        height: 90,
      }),
      square: createAwinCreative({
        creativeId: "4573313",
        merchantId: "11388",
        queryId: "492097",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/NnlhNtybfKuJEoGP.jpg",
        width: 300,
        height: 250,
      }),
    },
  },
] as const;

export function getAwinShowCampaign(musicalId: string) {
  return AWIN_SHOW_CAMPAIGNS.find((campaign) => campaign.musicalId === musicalId);
}

export default function AwinShowCampaignBanner({
  campaign,
  format,
}: {
  campaign: AwinShowCampaign;
  format: AwinShowCampaignFormat;
}) {
  const { consent } = useConsent();
  const creative = campaign.creatives[format];
  const placementLabel = format === "wide" ? "im Fließtext" : "nach der Bildergalerie";
  const safeClickLink = useSafeAffiliateTicketLink(creative.clickUrl, {
    musicalId: campaign.musicalId,
    partner: campaign.partner,
    placement: "campaign-banner",
  });
  useAffiliateLinkFallbackLogging([{
    link: safeClickLink,
    musicalId: campaign.musicalId,
    placement: "campaign-banner",
    partner: campaign.partner,
  }]);

  return (
    <aside
      className={format === "wide" ? "relative mx-auto mt-3 mb-8 w-full md:my-8" : "relative mx-auto my-8 w-full"}
      style={{ maxWidth: creative.width }}
      aria-label={`Anzeige: ${campaign.title} ${placementLabel}`}
      data-campaign-id={creative.creativeId}
    >
      <AffiliateImpressionPixel
        url={creative.impressionUrl}
        enabled={consent?.affiliateTracking === true}
      />
      <p className="mb-2 text-right text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
        Anzeige
      </p>
      <button
        type="button"
        onClick={() => {
          trackAffiliateTicketClick({
            musicalId: campaign.musicalId,
            partner: campaign.partner,
            placement: "campaign-banner",
            analyticsConsent: consent?.analytics === true,
          });
          window.open(safeClickLink.url, "_blank", "noopener");
        }}
        className="block w-full overflow-hidden rounded-sm text-left transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        aria-label={`${campaign.title} bei ${campaign.partner === "atg" ? "ATG Tickets" : "Eventim"} ansehen (Anzeige)`}
      >
        <img
          src={creative.imageUrl}
          alt={`${campaign.title} bei ${campaign.partner === "atg" ? "ATG Tickets" : "Eventim"}`}
          width={creative.width}
          height={creative.height}
          className="block h-auto w-full"
          loading="eager"
          decoding="sync"
        />
      </button>
    </aside>
  );
}
