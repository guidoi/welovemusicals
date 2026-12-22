import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import InstagramEmbed from "./InstagramEmbed";

const consentState = vi.hoisted(() => ({
  consent: null as null | {
    analytics: boolean;
    affiliateTracking: boolean;
    externalMedia: boolean;
  },
  openSettings: vi.fn(),
}));

vi.mock("@/contexts/ConsentContext", () => ({
  useConsent: () => consentState,
}));

const props = {
  url: "https://www.instagram.com/reel/DhN9zThBxl6/?igsh=tracking",
  title: "Dracula – ein Blick hinter die Kulissen",
  account: "@draculamusical.de",
};

function expectNoExternalResources(markup: string) {
  expect(markup).not.toMatch(/<iframe\b/i);
  expect(markup).not.toMatch(/<script\b/i);
  expect(markup).not.toMatch(/<link\b/i);
  expect(markup).not.toMatch(/\bsrc=["']https?:/i);
  expect(markup).not.toContain("/embed/");
  expect(markup).not.toMatch(/preconnect|dns-prefetch|embed\.js/i);
}

describe("InstagramEmbed SSR", () => {
  beforeEach(() => {
    consentState.consent = null;
    consentState.openSettings.mockClear();
  });

  it("renders only the local preview and a settings button without a consent decision", () => {
    const markup = renderToStaticMarkup(
      <InstagramEmbed
        {...props}
        previewImage="/images/dracula/instagram-preview.webp"
        previewAlt="Die Dracula-Cast auf der Bühne"
      />,
    );

    expectNoExternalResources(markup);
    expect(markup).toContain('src="/images/dracula/instagram-preview.webp"');
    expect(markup).toContain('alt="Die Dracula-Cast auf der Bühne"');
    expect(markup).toMatch(/<button[^>]+type="button"/);
    expect(markup).toContain("Datenschutz-Einstellungen öffnen");
    expect(markup).toContain("dann den Beitrag bewusst laden");
    expect(consentState.openSettings).not.toHaveBeenCalled();
  });

  it("keeps external media blocked after necessary-only consent", () => {
    consentState.consent = { analytics: false, affiliateTracking: false, externalMedia: false };
    const markup = renderToStaticMarkup(<InstagramEmbed {...props} />);

    expectNoExternalResources(markup);
    expect(markup).toContain("Datenschutz-Einstellungen öffnen");
    expect(markup).not.toContain("Instagram-Beitrag laden");
  });

  it("does not automatically load Instagram with external-media consent alone", () => {
    consentState.consent = { analytics: false, affiliateTracking: false, externalMedia: true };
    const markup = renderToStaticMarkup(<InstagramEmbed {...props} />);

    expectNoExternalResources(markup);
    expect(markup).toContain("Instagram-Beitrag laden");
    expect(markup).toContain("Du entscheidest, wann dieser Beitrag geladen wird.");
    expect(markup).not.toContain("Datenschutz-Einstellungen öffnen");
  });

  it("explains data transmission and provides a conscious canonical external fallback", () => {
    const markup = renderToStaticMarkup(<InstagramEmbed {...props} />);

    expect(markup).toContain("Die Vorschau lädt ohne Instagram-Verbindung. Der Beitrag lädt erst nach Zustimmung und Ladeklick. Dabei können Daten an Meta übertragen werden – auch in Drittländer.");
    expect(markup).toContain('<a href="/datenschutz">Mehr im Datenschutz.</a>');
    expect(markup).not.toContain("Das eigene Standbild");
    expect(markup).not.toContain("IP-Adresse");
    expect(markup).not.toContain("Geräteinformationen");
    expect(markup).toContain("Drittländer");
    expect(markup).toContain('href="/datenschutz"');
    expect(markup).toContain('href="https://www.instagram.com/reel/DhN9zThBxl6/"');
    expect(markup).toContain('target="_blank"');
    expect(markup).toContain('rel="noopener noreferrer"');
    expect(markup).toContain("Direkt auf Instagram ansehen (neuer Tab)");
    expect(markup).not.toContain("igsh");
    expect(markup).not.toContain("tracking");
  });

  it.each([
    "https://www.instagram.com/preview.jpg",
    "https://scontent.cdninstagram.com/preview.jpg",
    "//instagram.com/preview.jpg",
    "data:image/svg+xml,<svg/>",
    "/images/../redirect.jpg",
  ])("never renders an unsafe preview %s", (previewImage) => {
    const markup = renderToStaticMarkup(<InstagramEmbed {...props} previewImage={previewImage} />);

    expectNoExternalResources(markup);
    expect(markup).not.toMatch(/<img\b/i);
  });

  it.each([
    "https://instagram.com.evil.test/reel/abc/",
    "javascript:alert(1)",
    "https://www.instagram.com/reel/abc/embed/",
  ])("does not offer a load button or external link for invalid URLs %s", (url) => {
    consentState.consent = { analytics: false, affiliateTracking: false, externalMedia: true };
    const markup = renderToStaticMarkup(<InstagramEmbed {...props} url={url} />);

    expectNoExternalResources(markup);
    expect(markup).not.toMatch(/<button\b/i);
    expect(markup).not.toContain('target="_blank"');
    expect(markup).toContain("Dieser Instagram-Beitrag ist nicht verfügbar.");
  });

  it("escapes editorial text and uses a decorative preview by default", () => {
    const markup = renderToStaticMarkup(
      <InstagramEmbed
        {...props}
        title={'Dracula <script>alert("x")</script>'}
        previewImage="/images/dracula/preview.jpg"
      />,
    );

    expectNoExternalResources(markup);
    expect(markup).toContain("&lt;script&gt;");
    expect(markup).toContain('alt=""');
    expect(markup).toContain('aria-labelledby="');
    expect(markup).toContain('aria-describedby="');
  });
});
