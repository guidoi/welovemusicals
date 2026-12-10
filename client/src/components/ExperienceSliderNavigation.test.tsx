import React, { type KeyboardEvent, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getHeroNavigationItems, type HeroNavigationItem } from "@/lib/hero-navigation";
import ExperienceSliderNavigation from "./ExperienceSliderNavigation";

const items = getHeroNavigationItems([], []);
const categoryItems = items.filter((item) => item.kind === "category");
const expectedIds = [
  "category-blockbuster-spektakel",
  "category-kult-klassiker",
  "category-familie-maerchen-magie",
  "category-weihnachten",
  "category-pop-rock-filmhits",
  "category-besondere-geschichten",
];
const expectedLabels = [
  "Blockbuster",
  "Kult & Klassiker",
  "Familie & Kids",
  "Weihnachten",
  "Pop, Rock & Film",
  "Drama & Komödie",
];

function render(activeCategoryId?: string) {
  return renderToStaticMarkup(
    <ExperienceSliderNavigation items={items} onNavigate={vi.fn()} activeCategoryId={activeCategoryId} />,
  );
}

type ButtonProps = { onClick: () => void };
type NavProps = {
  children: ReactElement<ButtonProps>[];
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

function navigation(onNavigate = vi.fn<(item: HeroNavigationItem, placement: "hero-mobile" | "hero-desktop") => void>()) {
  return ExperienceSliderNavigation({ items, onNavigate }) as ReactElement<NavProps>;
}

afterEach(() => vi.unstubAllGlobals());

describe("ExperienceSliderNavigation", () => {
  it("rendert genau sechs echte Kategoriebuttons in unveränderter Reihenfolge, Drama rechts zuletzt", () => {
    const markup = render();
    expect(markup).toContain('data-testid="experience-slider-navigation"');
    expect(markup).toContain('aria-label="Musicals nach Erlebniswelt entdecken"');
    expect(markup.match(/<button\b/g)).toHaveLength(6);
    expect(Array.from(markup.matchAll(/data-testid="hero-anchor-([^"]+)"/g)).map((match) => match[1])).toEqual(expectedIds);
    expect(Array.from(markup.matchAll(/<span[^>]*>(.*?)<\/span>/g)).map((match) => match[1].replaceAll("&amp;", "&"))).toEqual(expectedLabels);
    expect(markup.match(/type="button"/g)).toHaveLength(6);
    expect(markup).not.toContain("href=");
    expect(markup).not.toContain("hero-anchor-all-musicals");
    expect(markup).not.toContain("hero-anchor-more-musicals");
  });

  it("hält Overflow in der links beginnenden Navi und erlaubt Swipe, Snap und versteckte Scrollbars", () => {
    const markup = render();
    const navTag = markup.match(/<nav[^>]*>/)?.[0] ?? "";
    for (const className of [
      "w-full", "min-w-0", "flex-nowrap", "justify-start", "gap-2", "overflow-x-auto", "overflow-y-hidden",
      "overscroll-x-contain", "touch-auto", "snap-x", "snap-mandatory", "[scrollbar-width:none]", "[&amp;::-webkit-scrollbar]:hidden",
    ]) {
      expect(navTag).toContain(className);
    }
    expect(navTag).toContain('tabindex="0"');
    expect(markup).not.toContain("gradient");
    expect(markup).not.toContain("touch-pan-x");
    expect(markup).not.toContain("justify-center gap");
  });

  it("beginnt die Desktop-Navigation links, lässt die Buttonbeschriftungen aber überall zentriert", () => {
    const markup = render();
    const navTag = markup.match(/<nav[^>]*>/)?.[0] ?? "";
    expect(navTag).toContain("md:mx-0 md:max-w-none");
    for (const button of markup.match(/<button[^>]*>/g) ?? []) {
      expect(button).not.toContain("md:justify-start");
      expect(button).not.toContain("md:text-left");
      expect(button).toContain("text-center");
      expect(button).toContain("items-center justify-center");
    }
  });

  it.each([320, 393])("zeigt bei %ipx zwei volle Buttons plus einen halben dritten", (viewportWidth) => {
    const markup = render();
    const buttonTags = markup.match(/<button[^>]*>/g) ?? [];
    expect(buttonTags).toHaveLength(6);
    for (const tag of buttonTags) {
      expect(tag).toContain("basis-[calc(40%-6.4px)]");
      expect(tag).toContain("min-w-0");
      expect(tag).toContain("min-h-[52px]");
      expect(tag).toContain("shrink-0");
      expect(tag).toContain("snap-start");
      expect(tag).toContain("whitespace-normal");
      expect(tag).toContain("md:min-w-[136px]");
      expect(tag).toContain("md:flex-1");
    }
    const gap = 8;
    const buttonWidth = viewportWidth * 0.4 - 6.4;
    const visibleThirdWidth = viewportWidth - 2 * buttonWidth - 2 * gap;
    expect(visibleThirdWidth / buttonWidth).toBeCloseTo(0.5);
    expect(markup).toContain("break-words");
    expect(markup).not.toContain("truncate");
    expect(markup).not.toContain("line-clamp");
  });

  it("verwendet gleichwertige weiße Outline-Buttons und kennzeichnet nur die aktive Kategorie gold", () => {
    const inactiveMarkup = render();
    expect(inactiveMarkup.match(/aria-pressed="false"/g)).toHaveLength(6);
    const inactiveTags = inactiveMarkup.match(/<button[^>]*>/g) ?? [];
    for (const tag of inactiveTags) {
      expect(tag).toContain("border-white text-white");
      expect(tag).toContain("bg-transparent");
      expect(tag).toContain("hover:border-gold");
      expect(tag).toContain("focus-visible:ring-gold");
    }
    const activeMarkup = render("kult-klassiker");
    expect(activeMarkup.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(activeMarkup).toMatch(/<button[^>]*data-testid="hero-anchor-category-kult-klassiker"[^>]*aria-pressed="true"[^>]*border-gold text-gold/);
    expect(activeMarkup.match(/aria-pressed="false"/g)).toHaveLength(5);
  });

  it.each([
    [false, "hero-mobile"],
    [true, "hero-desktop"],
  ] as const)("bestimmt Placement zur Klickzeit per matchMedia (%s)", (matches, placement) => {
    const matchMedia = vi.fn(() => ({ matches }));
    vi.stubGlobal("window", { matchMedia });
    const onNavigate = vi.fn();
    const nav = navigation(onNavigate);
    nav.props.children.forEach((button, index) => {
      button.props.onClick();
      expect(onNavigate).toHaveBeenNthCalledWith(index + 1, categoryItems[index], placement);
    });
    expect(onNavigate).toHaveBeenCalledTimes(6);
    expect(matchMedia).toHaveBeenCalledWith("(min-width: 768px)");
  });

  it("unterstützt Pfeile, Home und End mit Fokus und lokalem Scrollen, ohne Enter/Tab abzufangen", () => {
    const buttons = categoryItems.map(() => ({ focus: vi.fn(), scrollIntoView: vi.fn() }));
    const nav = navigation();
    const press = (key: string, currentIndex: number) => {
      const preventDefault = vi.fn();
      nav.props.onKeyDown({
        key,
        target: buttons[currentIndex],
        currentTarget: { querySelectorAll: () => buttons },
        preventDefault,
      } as unknown as KeyboardEvent<HTMLElement>);
      return preventDefault;
    };
    expect(press("ArrowRight", 0)).toHaveBeenCalledOnce();
    expect(buttons[1].focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(buttons[1].scrollIntoView).toHaveBeenCalledWith({ block: "nearest", inline: "nearest" });
    press("ArrowLeft", 1);
    expect(buttons[0].focus).toHaveBeenCalledOnce();
    press("End", 0);
    expect(buttons[5].focus).toHaveBeenCalledOnce();
    press("Home", 5);
    expect(buttons[0].focus).toHaveBeenCalledTimes(2);
    press("ArrowRight", 5);
    expect(buttons[5].focus).toHaveBeenCalledTimes(2);
    expect(press("Enter", 0)).not.toHaveBeenCalled();
    expect(press(" ", 0)).not.toHaveBeenCalled();
    expect(press("Tab", 0)).not.toHaveBeenCalled();
  });
});
