import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { primaryNavigationItems } from "@/lib/header-navigation";
import Header from "./Header";
import { Router } from "wouter";

vi.mock("wouter", async (importOriginal) => ({ ...(await importOriginal<typeof import("wouter")>()), useLocation: () => ["/", vi.fn()] }));
beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const headerSource = readFileSync("client/src/components/Header.tsx", "utf8");
const topbarSource = headerSource.slice(
  headerSource.indexOf("        {/* Desktop Nav */}"),
  headerSource.indexOf("      {/* PLZ-Overlay */}"),
);
const utilityControls = [
  ["header-location-control", "Umkreissuche öffnen", "map-pin"],
  ["header-search-control", "Suche öffnen", "search"],
  ["header-location-control-mobile", "Umkreissuche", "map-pin"],
  ["header-search-control-mobile", "Suche", "search"],
  ["header-menu-control-mobile", "Menü", "menu"],
] as const;

function utilityButtons(markup: string) {
  return (markup.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [])
    .filter((button) => /data-testid="header-(?:location|search|menu)-control(?:-mobile)?"/.test(button));
}

describe("Header-Hauptnavigation", () => {
  it("rendert das Logo als echten internen Router-Link und scrollt ohne Reload zur Startseite", () => {
    const markup = renderToStaticMarkup(React.createElement(Router, { ssrPath: "/", children: React.createElement(Header) }));
    const logo = markup.match(/<a[^>]*data-testid="header-logo"[^>]*>/)?.[0];
    expect(logo).toContain('href="/"');
    expect(headerSource).toContain('<Link href="/" onClick={handleLogoClick}');
    const handler = headerSource.match(/const handleLogoClick =[\s\S]*?\n  \};/)![0];
    expect(handler).toContain('event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey');
    expect(handler).toContain('if (location === "/") resetScrollToTop((options) => window.scrollTo(options));');
    for (const setter of ["setMobileOpen", "setSearchOpen", "setPlzOpen"]) expect(handler).toContain(`${setter}(false)`);
    expect(handler).not.toMatch(/window\.location|location\.reload|preventDefault/);
  });

  it("verwendet die abgestimmten Beschriftungen in Desktop- und Burger-Menü", () => {
    expect(primaryNavigationItems).toEqual([
      { label: "Musicals & Shows", href: "/#musicals" },
      { label: "Städte", href: "/#staedte" },
      { label: "News", href: "/news" },
    ]);
  });

  it("vergrößert nur die Desktop-Navigation und den Ticketbutton, nicht das mobile Menü", () => {
    const source = readFileSync("client/src/components/Header.tsx", "utf8");
    const desktop = source.slice(source.indexOf("{/* Desktop Nav */}"), source.indexOf("{/* Mobile Right:"));
    const mobile = source.slice(source.indexOf("{/* Mobile Menu */}"));

    expect(desktop).toContain("gap-3 lg:gap-6 xl:gap-8");
    expect(desktop).toContain("header-navigation-link text-base lg:text-lg font-medium");
    expect(desktop).toContain("uppercase whitespace-nowrap");
    expect(desktop).toContain("hidden lg:inline-flex whitespace-nowrap px-5 py-2");
    expect(desktop).toContain("font-semibold text-base lg:text-lg rounded-sm");
    expect(mobile).toContain("header-navigation-link text-lg font-display");
    expect(mobile).not.toContain("lg:text-lg");
  });

  it("fasst die Geo-Suche ohne erklärende zweite Zeile zusammen", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).toContain("Musicals in deiner Nähe");
    expect(headerSource).not.toContain("PLZ eingeben oder Standort verwenden");
    expect(headerSource).toContain('placeholder="Postleitzahl"');
    expect(headerSource).not.toContain("5-stellig DE · 4-stellig AT/CH");
  });

  it("stellt die mobile Umkreissuche mit großen Bedienelementen und separatem Standortbutton dar", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).toContain('className="header-panel-title"');
    expect(headerSource).toContain('className="header-panel-input"');
    expect(headerSource).toContain("Standort verwenden");
    expect(headerSource).toContain('className="header-panel-location"');
    expect(headerSource).toContain('header-panel-radius-option');
    expect(headerSource).toContain("Finden");
  });

  it("teilt genau eine Goldklasse auf zwei Desktop- und drei mobile Topbarbuttons", () => {
    const sharedClass = headerSource.match(/const roundUtilityButtonClass =\s*"([^"]+)";/)?.[1];
    expect(sharedClass).toBeDefined();
    const classes = sharedClass!.split(/\s+/);
    for (const className of [
      "inline-flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full",
      "bg-gold", "text-[#111111]", "border-0", "shadow-none",
    ]) expect(classes).toContain(className);
    expect(classes.filter((className) => /^(?:bg-|text-|border|shadow)/.test(className)))
      .toEqual(expect.arrayContaining(["bg-gold", "text-[#111111]", "border-0", "shadow-none"]));
    expect(classes.filter((className) => /^(?:bg-|text-)/.test(className)))
      .toEqual(["bg-gold", "text-[#111111]"]);
    expect(sharedClass).not.toMatch(/(?:^|\s)(?:border(?!-0\b)\S*|shadow(?!-none\b)\S*|bg-background\S*|text-(?:gold|foreground|background)\b|hover:(?:-translate|border|shadow)\S*)/);
    expect(classes).toContain("hover:bg-gold-light");
    expect(classes).toContain("focus-visible:ring-2");
    expect(classes).toContain("focus-visible:ring-gold");

    const sourceButtons = topbarSource.match(/<button\n[\s\S]*?<\/button>/g) ?? [];
    expect(sourceButtons).toHaveLength(5);
    expect(topbarSource.match(/roundUtilityButtonClass/g)).toHaveLength(5);
    sourceButtons.forEach((button, index) => {
      expect(button).toContain(`data-testid="${utilityControls[index][0]}"`);
      expect(button.match(/className=.*$/m)?.[0]).toContain("roundUtilityButtonClass");
      expect(button.match(/className=.*$/m)?.[0]).not.toMatch(/border-gold|text-background|bg-background|shadow-sm/);
    });
  });

  it("variiert offene/aktive Suche und das Menü nur in der Goldfüllung und erhält die PLZ-Aktivmarkierung", () => {
    expect(topbarSource.match(/plzActive \|\| plzOpen \? "bg-gold-light" : ""/g)).toHaveLength(2);
    expect(topbarSource.match(/searchOpen \? "bg-gold-light" : ""/g)).toHaveLength(2);
    expect(topbarSource.match(/mobileOpen \? "bg-gold-light" : ""/g)).toHaveLength(1);
    expect(topbarSource.match(/\{plzActive && \(/g)).toHaveLength(2);
    expect(topbarSource.match(/absolute -top-0\.5 -right-0\.5 w-2 h-2 rounded-full border border-gold bg-background/g)).toHaveLength(2);
  });

  it.each(utilityControls)("rendert %s als 36px-Goldkreis (32px unter 360px) mit schwarzem 20px-Symbol", (testId, label, icon) => {
    const markup = renderToStaticMarkup(React.createElement(Router, { ssrPath: "/", children: React.createElement(Header) }));
    const buttons = utilityButtons(markup);
    expect(buttons).toHaveLength(5);
    const button = buttons.find((item) => item.includes(`data-testid="${testId}"`));
    expect(button).toBeDefined();
    const classes = button!.match(/class="([^"]+)"/)![1].split(/\s+/);
    for (const className of [
      "h-9", "w-9", "rounded-full", "bg-gold", "text-[#111111]", "border-0", "shadow-none",
      "shrink-0", "max-[359px]:h-8", "max-[359px]:w-8",
    ])
      expect(classes).toContain(className);
    expect(button).toContain(`aria-label="${label}"`);
    const svg = button!.match(/<svg\b[^>]*>/)?.[0];
    expect(svg).toContain(`lucide-${icon}`);
    expect(svg).toContain("w-5 h-5");
    expect(svg).toContain('stroke="currentColor"');
    expect(svg).toContain('stroke-width="2.75"');
    expect(svg).not.toMatch(/text-(?:gold|foreground|background)/);
  });

  it("hält auch die drei Close-X-Zustände der Suche und des Menüs bei 20px und 2.75 Strichstärke", () => {
    const icons = topbarSource.match(/<(?:MapPin|Search|X|Menu)\b[^>]*\/>/g) ?? [];
    expect(icons).toHaveLength(8);
    expect(icons.filter((icon) => /^<X\b/.test(icon))).toHaveLength(3);
    for (const icon of icons) {
      expect(icon).toContain('className="w-5 h-5"');
      expect(icon).toContain("strokeWidth={2.75}");
    }
    expect(topbarSource.match(/searchOpen \? <X\b/g)).toHaveLength(2);
    expect(topbarSource).toContain("mobileOpen ? <X");
  });

  it("belässt Headerlogik, Topbar und Burger-Menü außerhalb freigegebener Suchfenster und Logo-Navigation bytegleich", () => {
    // Offline-Baseline ac2363e: Nur die zwei freigegebenen Panel-Markups
    // und ihr CSS-Import werden ausgenommen. Nutzer 20:32 erlaubt zusätzlich
    // exakt den Logo-Link, seinen Handler und den bestehenden Scrollhelper-Import.
    const panelsStart = headerSource.indexOf("      {/* PLZ-Overlay */}");
    const panelsEnd = headerSource.indexOf("      {/* Mobile Menu */}");
    expect(panelsStart).toBeGreaterThan(0);
    expect(panelsEnd).toBeGreaterThan(panelsStart);
    const normalized = (headerSource.slice(0, panelsStart) + headerSource.slice(panelsEnd))
      .replace('import "./Header.search.css";\n', "")
      .replace("h-20 md:h-20", "h-16 md:h-20")
      .replace('import { resetScrollToTop } from "@/lib/route-scroll";\n', "")
      .replace(/  const handleLogoClick = \(event: React.MouseEvent<HTMLAnchorElement>\) => \{[\s\S]*?\n  \};\n\n/, "")
      .replace('<Link href="/" onClick={handleLogoClick} className="flex items-center gap-2 group" data-testid="header-logo">', '<a href="/" className="flex items-center gap-2 group">')
      .replace('        </Link>', '        </a>');
    expect(createHash("sha256").update(normalized).digest("hex"))
      .toBe("bf1ee43d2693537d15e02021a1b03fde75e77db8c356f7ec85c065eda0aba5b9");

    const markup = renderToStaticMarkup(React.createElement(Router, { ssrPath: "/", children: React.createElement(Header) }));
    expect(markup).toContain('href="/#more-musicals"');
    expect(markup).toContain('href="/news"');
    expect(markup).not.toContain("Musical, Stadt oder Kategorie suchen...");
    expect(markup).not.toContain("PLZ eingeben oder Standort verwenden");
  });

  it("gibt den mobilen Navi-Kreisen 12px Luft, unter 360px 8px bei unverändertem Logo", () => {
    expect(topbarSource).toContain("md:hidden flex shrink-0 items-center gap-2 min-[360px]:gap-3");
    expect(headerSource).toContain("h-20 md:h-20 max-[359px]:px-3");
    expect(headerSource).toContain("text-xl md:text-2xl font-extrabold tracking-[0.15em]");
  });

  it("hält Logo und Burger-Menü auch auf der Startseite mobil dauerhaft fixiert", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).not.toContain("staticOnMobile");
    expect(headerSource).toContain('className="fixed inset-x-0 top-0 z-50 border-b border-gold/10 bg-[#111111]"');
  });

  it("zeigt den Header nahezu schwarz #111111 und deckend, bei unveränderter Seitenfarbe #171717", () => {
    const headerSource = readFileSync("client/src/components/Header.tsx", "utf8");
    const cssSource = readFileSync("client/src/index.css", "utf8");
    const headerClass = headerSource.match(/<header className="([^"]+)"/)?.[1];

    expect(cssSource).toContain("--background: #171717;");
    expect(headerClass?.split(" ")).toContain("bg-[#111111]");
    expect(headerClass).not.toMatch(/bg-\S+\/\d+/);
    expect(headerClass?.split(" ")).not.toContain("bg-black");
    expect(headerClass).not.toContain("backdrop-blur");
  });
});
