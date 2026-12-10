import React, { type KeyboardEvent } from "react";
import type { HeroNavigationItem } from "@/lib/hero-navigation";

export interface ExperienceSliderNavigationProps {
  items: readonly HeroNavigationItem[];
  onNavigate: (item: HeroNavigationItem, placement: "hero-mobile" | "hero-desktop") => void;
  activeCategoryId?: string;
}

export default function ExperienceSliderNavigation({
  items,
  onNavigate,
  activeCategoryId,
}: ExperienceSliderNavigationProps) {
  const categoryItems = items.filter((item) => item.kind === "category");

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    if (!buttons.length) return;
    const currentIndex = buttons.indexOf(event.target as HTMLButtonElement);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? buttons.length - 1
        : Math.max(0, Math.min(buttons.length - 1, currentIndex + (event.key === "ArrowRight" ? 1 : -1)));

    event.preventDefault();
    buttons[nextIndex].focus({ preventScroll: true });
    buttons[nextIndex].scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <nav
      aria-label="Musicals nach Erlebniswelt entdecken"
      data-testid="experience-slider-navigation"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mx-auto flex w-full min-w-0 max-w-6xl flex-nowrap justify-start gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain touch-auto snap-x snap-mandatory py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset md:mx-0 md:max-w-none"
    >
      {categoryItems.map((item) => (
        <button
          key={item.id}
          type="button"
          data-testid={`hero-anchor-${item.id}`}
          aria-pressed={item.categoryId === activeCategoryId && activeCategoryId !== undefined}
          onClick={() => onNavigate(
            item,
            window.matchMedia("(min-width: 768px)").matches ? "hero-desktop" : "hero-mobile",
          )}
          // Two complete buttons, two gaps and half a third fit the mobile viewport.
          className={`inline-flex min-h-[52px] min-w-0 shrink-0 basis-[calc(40%-6.4px)] snap-start items-center justify-center whitespace-normal rounded-full border bg-transparent px-2 py-2 text-center text-[13px] font-bold leading-tight tracking-[0.04em] transition-colors duration-150 motion-reduce:transition-none hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset md:min-w-[136px] md:basis-0 md:flex-1 md:justify-start md:px-3 md:text-left md:text-sm ${item.categoryId === activeCategoryId && activeCategoryId !== undefined ? "border-gold text-gold" : "border-white text-white"}`}
        >
          <span className="min-w-0 break-words">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
