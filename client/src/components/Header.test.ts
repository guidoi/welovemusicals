import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { primaryNavigationItems } from "@/lib/header-navigation";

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

  it("verwendet für die Kopfbereich-Werkzeuge kompakte runde Icon-Buttons", () => {
    const headerSource = readFileSync(
      "client/src/components/Header.tsx",
      "utf8",
    );

    expect(headerSource).toContain("roundUtilityButtonClass");
    expect(headerSource).toContain("h-9 w-9 items-center justify-center rounded-full");
    expect(headerSource).toContain('data-testid="header-location-control"');
    expect(headerSource).toContain('data-testid="header-search-control"');
    expect(headerSource).toContain('data-testid="header-location-control-mobile"');
    expect(headerSource).toContain('data-testid="header-search-control-mobile"');
    expect(headerSource).toContain('data-testid="header-menu-control-mobile"');
    expect(headerSource).toContain('plzActive || plzOpen ? "border-gold bg-gold text-background hover:bg-gold-light"');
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
