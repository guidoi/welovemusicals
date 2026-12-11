import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { primaryNavigationItems } from "@/lib/header-navigation";
import Header from "./Header";

vi.mock("wouter", () => ({ useLocation: () => ["/", vi.fn()] }));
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

  it("bezeichnet die Geo-Suche als Musicals und Shows in der Nähe", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).toContain("Musicals &amp; Shows in deiner Nähe");
    expect(headerSource).toContain("PLZ eingeben oder Standort verwenden");
    expect(headerSource).not.toContain("5-stellig DE · 4-stellig AT/CH");
  });

  it("stellt die mobile Umkreissuche mit großen Bedienelementen und separatem Standortbutton dar", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).toContain('text-base font-semibold text-foreground md:text-sm');
    expect(headerSource).toContain('py-3.5 pl-12 pr-11 text-base');
    expect(headerSource).toContain("Meinen Standort verwenden");
    expect(headerSource).toContain('className="mb-5 flex w-full items-center justify-center gap-2');
    expect(headerSource).toContain('min-h-10 rounded-sm border px-3 text-sm');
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
    const markup = renderToStaticMarkup(React.createElement(Header));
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

  it("belässt Funktionen, Panelinhalte und übrige Headerbytes unverändert gegenüber 310ed40", () => {
    // Offline-Hash von git show 310ed40:client/src/components/Header.tsx.
    // Nur die gemeinsame Buttonklasse sowie die Klassen/Symbolstärke der fünf
    // Topbarbuttons werden normalisiert, nicht Handler, Bedingungen oder Panels.
    const normalizedTopbar = topbarSource.replace("md:hidden flex shrink-0 items-center gap-2 min-[360px]:gap-3", "md:hidden flex items-center gap-1").replace(/<button\n[\s\S]*?<\/button>/g, (button) => button
      .replace(/^([ \t]*)className=.*$/m, '$1className="/* freigegebener Buttonstil */"')
      .replace(/<(?:MapPin|Search|X|Menu)\b[^>]*?\/>/g, (icon) => icon
        .replace(/className="[^"]*"/, 'className="/* freigegebene Symbolgröße */"')
        .replace(/ strokeWidth=\{2\.75\}/, "")));
    const normalized = headerSource
      .replace(topbarSource, normalizedTopbar)
      .replace("h-16 md:h-20 max-[359px]:px-3", "h-16 md:h-20")
      .replace(/(const roundUtilityButtonClass =\n\s*)"[^"\n]*";/, '$1"/* freigegebener Buttonstil */";');
    expect(createHash("sha256").update(normalized).digest("hex"))
      .toBe("b55e2ea9b81216aa492ab23b346e901ef4766aa9b723a123928622099d200bed");

    const markup = renderToStaticMarkup(React.createElement(Header));
    expect(markup).toContain('href="/#more-musicals"');
    expect(markup).toContain('href="/news"');
    expect(markup).not.toContain("Musical, Stadt oder Kategorie suchen...");
    expect(markup).not.toContain("PLZ eingeben oder Standort verwenden");
  });

  it("gibt den mobilen Navi-Kreisen 12px Luft, unter 360px 8px bei unverändertem Logo", () => {
    expect(topbarSource).toContain("md:hidden flex shrink-0 items-center gap-2 min-[360px]:gap-3");
    expect(headerSource).toContain("h-16 md:h-20 max-[359px]:px-3");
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
