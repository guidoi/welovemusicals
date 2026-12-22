import { describe, expect, it } from "vitest";
import { getAffiliateOverridePartner, getSafeAffiliateTicketLink, isSafeAffiliateTicketUrl } from "./affiliate-link-safety";

describe("Affiliate-Link-Sicherheitsnetz", () => {
  const directStage = "https://visit.stage-entertainment.de/click?p=394206&a=3492604&g=26149398";
  const tradeDoublerCampaign = "https://clk.tradedoubler.com/click?p=377032&a=3492604&g=26137318";
  const awinTextLink = "https://www.awin1.com/awclick.php?gid=492097&mid=11388&awinaffid=2865727&linkid=4568988&clickref=kdl-cta";
  const awinCreative = "https://www.awin1.com/cread.php?s=4568827&v=11388&q=492097&r=2865727";
  const awinWrappedEventim = "https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&ued=https%3A%2F%2Fwww.eventim.de%2Fartist%2Fexample%2F";

  it("akzeptiert die gelieferten Prada-URLs am TradeDoubler-Stage-Endpunkt ohne Fallback", () => {
    for (const groupId of ["26185640", "26185638"]) {
      const link = `https://clk.tradedoubler.com/click?p=394206&a=3492604&g=${groupId}`;
      expect(getAffiliateOverridePartner(link)).toBe("stage");
      expect(getSafeAffiliateTicketLink(link)).toEqual({ url: link, usedFallback: false });
      for (const invalid of [
        link.replace("p=394206", "p=999"),
        link.replace("a=3492604", "a=999"),
        link.replace(`&g=${groupId}`, ""),
        `${link}&ttid=18`,
        `${link}&url=https%3A%2F%2Fexample.com`,
        link.replace("/click?", "/imp?"),
        link.replace("https:", "http:"),
        link.replace("clk.tradedoubler.com", "clk.tradedoubler.com.example.com"),
      ]) expect(isSafeAffiliateTicketUrl(invalid)).toBe(false);
    }
  });

  it("ordnet kontrollierbare Ziele der korrekten Partnergruppe zu", () => {
    expect(getAffiliateOverridePartner(directStage)).toBe("stage");
    expect(getAffiliateOverridePartner(tradeDoublerCampaign)).toBe("tradedoubler");
    expect(getAffiliateOverridePartner("https://www.awin1.com/cread.php?s=4882557&v=111888&q=614186&r=2865727")).toBe("atg");
  });

  it("erkennt das eigene Oeticket-Programm13859 getrennt von Eventim und behält den passenden Fehler-Fallback", () => {
    const oeticket = `https://www.awin1.com/cread.php?awinmid=13859&awinaffid=2865727&ued=${encodeURIComponent("https://www.oeticket.com/artist/dracula-das-musical/?cityname=Wien")}`;
    expect(getAffiliateOverridePartner(oeticket)).toBe("awin");
    expect(getSafeAffiliateTicketLink(oeticket)).toEqual({ url: oeticket, usedFallback: false });
    expect(getAffiliateOverridePartner(awinWrappedEventim)).toBe("eventim");
    expect(getSafeAffiliateTicketLink(oeticket.replace("awinaffid=2865727", "awinaffid=wrong"))).toEqual({
      url: "https://www.oeticket.com/",
      usedFallback: true,
      reason: "invalid-affiliate-parameters",
    });
  });

  it("behält gültige direkte Stage- und Awin-Ziele unverändert", () => {
    expect(isSafeAffiliateTicketUrl(directStage)).toBe(true);
    expect(isSafeAffiliateTicketUrl(tradeDoublerCampaign)).toBe(true);
    expect(isSafeAffiliateTicketUrl(awinTextLink)).toBe(true);
    expect(isSafeAffiliateTicketUrl(awinCreative)).toBe(true);
    expect(isSafeAffiliateTicketUrl(awinWrappedEventim)).toBe(true);
    expect(getSafeAffiliateTicketLink(directStage)).toEqual({ url: directStage, usedFallback: false });
  });

  it("sperrt defekte Netzwerkparameter statt einen ungetrackten oder doppelten Link zu öffnen", () => {
    expect(isSafeAffiliateTicketUrl("https://visit.stage-entertainment.de/click?p=394206&a=3492604")).toBe(false);
    expect(isSafeAffiliateTicketUrl("https://visit.stage-entertainment.de/click?p=394206&a=3492604&g=26149398&ttid=18")).toBe(false);
    expect(isSafeAffiliateTicketUrl("https://www.awin1.com/awclick.php?gid=492097&mid=11388&linkid=4568988")).toBe(false);
    expect(isSafeAffiliateTicketUrl("https://www.awin1.com/cread.php?awinmid=11388&awinaffid=2865727&ued=javascript%3Aalert%281%29")).toBe(false);
  });

  it("verwendet bei fehlerhaften Links einen gültigen show-spezifischen Primärpfad und sonst die offizielle Anbieteradresse", () => {
    expect(getSafeAffiliateTicketLink("javascript:alert(1)", directStage)).toEqual({
      url: directStage,
      usedFallback: true,
      reason: "invalid-url",
    });
    expect(getSafeAffiliateTicketLink("https://visit.stage-entertainment.de/click?p=394206&a=wrong&g=26149398")).toEqual({
      url: "https://www.stage-entertainment.de/",
      usedFallback: true,
      reason: "invalid-affiliate-parameters",
    });
    expect(getSafeAffiliateTicketLink("https://www.awin1.com/awclick.php?mid=111888")).toEqual({
      url: "https://www.atgtickets.de/",
      usedFallback: true,
      reason: "invalid-affiliate-parameters",
    });
  });
});
