import { afterEach, describe, expect, it, vi } from "vitest";
import { FEATURED_MUSICAL_IDS, getFeaturedMusicals, musicals } from "./data";
import {
  HOME_KDL_RAFIKI_PHOTO,
  HOME_SHOW_SLIDE_DURATION_MS,
  canRotateHomeShows,
  getHomeShowFallbackImage,
  getHomeShowPhoto,
  getHomeShowLocations,
  getHomeShowSlideIndex,
  getHomeShowSlides,
  scheduleHomeShowAdvance,
  type HomeShowRotationState,
} from "./home-show-carousel";

const running: HomeShowRotationState = {
  count: FEATURED_MUSICAL_IDS.length,
  paused: false,
  hovered: false,
  focused: false,
  hidden: false,
  offscreen: false,
  reducedMotion: false,
  imagePending: false,
};

afterEach(() => vi.useRealTimers());

describe("Startseiten-Show-Auswahl", () => {
  it("zeigt genau alle Empfehlungen in getFeaturedMusicals-Reihenfolge", () => {
    const catalogue = Object.freeze([...musicals].reverse());
    const result = getHomeShowSlides(catalogue);
    expect(result).toEqual(getFeaturedMusicals());
    expect(result.map(show => show.id)).toEqual(FEATURED_MUSICAL_IDS);
    expect(result).toHaveLength(FEATURED_MUSICAL_IDS.length);
    expect(catalogue[0]).toBe(musicals.at(-1));
  });

  it("ignoriert andere Shows und toleriert unvollständige verwaltete Daten", () => {
    expect(getHomeShowSlides([])).toEqual([]);
    const featured = getFeaturedMusicals();
    const last = featured[featured.length - 1];
    expect(getHomeShowSlides([last, featured[0]])).toEqual([featured[0], last]);
  });

  it("navigiert vorwärts und rückwärts endlos ohne ungültige Indizes", () => {
    const count = FEATURED_MUSICAL_IDS.length;
    expect(getHomeShowSlideIndex(count, count)).toBe(0);
    expect(getHomeShowSlideIndex(-1, count)).toBe(count - 1);
    expect(getHomeShowSlideIndex(count * 2, count)).toBe(0);
    expect(getHomeShowSlideIndex(4, 0)).toBe(0);
  });
});

describe("Startseiten-Autoplay-Scheduler", () => {
  it("wechselt exakt nach 5000 ms, nicht früher", () => {
    vi.useFakeTimers();
    const advance = vi.fn();
    const cleanup = scheduleHomeShowAdvance(advance, running);
    expect(HOME_SHOW_SLIDE_DURATION_MS).toBe(5000);
    vi.advanceTimersByTime(4999);
    expect(advance).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(advance).toHaveBeenCalledTimes(1);
    // Each slide schedules its own full dwell only once its photo has settled.
    vi.advanceTimersByTime(5000);
    expect(advance).toHaveBeenCalledTimes(1);
    cleanup();
  });

  it("durchläuft alle empfohlenen Shows und beginnt erneut beim König der Löwen", () => {
    vi.useFakeTimers();
    let index = 0;
    const visited = [index];
    const advance = () => {
      index = getHomeShowSlideIndex(index + 1, running.count);
      visited.push(index);
      scheduleHomeShowAdvance(advance, running);
    };
    scheduleHomeShowAdvance(advance, running);
    vi.advanceTimersByTime(running.count * 5000);
    expect(visited).toEqual([...Array.from({ length: running.count }, (_, slideIndex) => slideIndex), 0]);
    vi.clearAllTimers();
  });

  it.each(["paused", "hovered", "focused", "hidden", "offscreen", "reducedMotion", "imagePending"] as const)(
    "pausiert vollständig bei %s", blocker => {
      vi.useFakeTimers();
      const state = { ...running, [blocker]: true };
      const advance = vi.fn();
      expect(canRotateHomeShows(state)).toBe(false);
      scheduleHomeShowAdvance(advance, state)();
      vi.advanceTimersByTime(50_000);
      expect(advance).not.toHaveBeenCalled();
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it.each([0, 1])("startet keinen Timer mit %i Slides", count => {
    vi.useFakeTimers();
    scheduleHomeShowAdvance(vi.fn(), { ...running, count });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("räumt beim Unmount/Pausieren auf und startet eine volle neue Verweildauer", () => {
    vi.useFakeTimers();
    const advance = vi.fn();
    const cleanup = scheduleHomeShowAdvance(advance, running);
    vi.advanceTimersByTime(3000);
    cleanup();
    cleanup();
    vi.advanceTimersByTime(20_000);
    expect(advance).not.toHaveBeenCalled();
    const resumedCleanup = scheduleHomeShowAdvance(advance, running);
    vi.advanceTimersByTime(4999);
    expect(advance).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(advance).toHaveBeenCalledOnce();
    resumedCleanup();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("Spielort- und Bildsicherheit", () => {
  it("nutzt für KDL das hochauflösende gelieferte Rafiki-Foto statt der kleinen Galeriedatei", () => {
    const show = getFeaturedMusicals().find(show => show.id === "koenig-der-loewen")!;
    const rafiki = show.gallery!.find(image => /Rafiki/i.test(image.alt))!;
    expect(getHomeShowPhoto(show)).toEqual(HOME_KDL_RAFIKI_PHOTO);
    expect(HOME_KDL_RAFIKI_PHOTO.src).toBe("https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/RMDBEhHgvmvGGyNH.webp");
    expect(new URL(HOME_KDL_RAFIKI_PHOTO.src).hostname).toBe("files.manuscdn.com");
    expect(HOME_KDL_RAFIKI_PHOTO.src).not.toBe(rafiki.url);
    expect(HOME_KDL_RAFIKI_PHOTO.alt).toContain("Rafiki");
  });

  it("zeigt dasselbe hochauflösende Rafiki-Foto im KDL-Detailheader und Startslider; Galerie-Foto sieben bleibt erhalten", () => {
    const show = getFeaturedMusicals().find(show => show.id === "koenig-der-loewen")!;
    expect(show.heroImage).toBe(HOME_KDL_RAFIKI_PHOTO.src);
    expect(show.heroImageAlt).toBe(HOME_KDL_RAFIKI_PHOTO.alt);
    expect(getHomeShowPhoto(show).src).toBe(HOME_KDL_RAFIKI_PHOTO.src);
    expect(getHomeShowPhoto(show).src).toBe(show.heroImage);
    expect(show.gallery![6].url).toBe("https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/mMNweQOXINWOIQJp.webp");
    expect(show.gallery![6].alt).toBe("Schattenland (c) Dewynters Photography");
  });

  it("verwendet das gelieferte KDL-Motiv auch bei fehlender Detailgalerie und bewahrt den showeigenen Fehlerfallback", () => {
    const show = getFeaturedMusicals().find(show => show.id === "koenig-der-loewen")!;
    const withoutRafiki = { ...show, gallery: show.gallery!.filter(image => !/Rafiki/i.test(image.alt)) };
    expect(getHomeShowPhoto(withoutRafiki)).toEqual(HOME_KDL_RAFIKI_PHOTO);
    expect(getHomeShowPhoto({ ...withoutRafiki, gallery: undefined, heroImage: undefined, heroImageAlt: undefined })).toEqual(HOME_KDL_RAFIKI_PHOTO);
    expect(getHomeShowFallbackImage(show, HOME_KDL_RAFIKI_PHOTO.src)).toBe(show.image);
  });

  it("belässt andere Showfotos und Alttexte unverändert", () => {
    for (const show of getFeaturedMusicals().filter(show => show.id !== "koenig-der-loewen" && show.id !== "phantom-der-oper")) {
      expect(getHomeShowPhoto(show)).toEqual({
        src: show.heroImage || show.image,
        alt: show.heroImageAlt || show.title,
      });
    }
  });

  it.each(getFeaturedMusicals())("zeigt für $id die Detailquelle außer dem freigegebenen Home-only-Phantom-Foto", show => {
    if (show.id === "phantom-der-oper") {
      expect(getHomeShowPhoto(show)).toEqual({
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663510091225/tbtGIwcJwWJQDtge.webp",
        alt: show.gallery![7].alt,
      });
      expect(getHomeShowPhoto(show).src).not.toBe(show.heroImage || show.image);
      return;
    }
    expect(getHomeShowPhoto(show)).toEqual({
      src: show.heroImage || show.image,
      alt: show.heroImageAlt || show.title,
    });
  });

  it("nutzt für KDL Hamburg und Stage Theater im Hafen", () => {
    expect(getHomeShowLocations(getFeaturedMusicals()[0])).toEqual(["Hamburg (Stage Theater im Hafen)"]);
  });

  it("erhält die beiden tatsächlichen WBT-Spielorte", () => {
    const wbt = getFeaturedMusicals().find(show => show.id === "weihnachten-mit-bibi-tina")!;
    expect(getHomeShowLocations(wbt)).toEqual([
      "Berlin (Stage Theater des Westens)",
      "Hamburg (Stage Operettenhaus)",
    ]);
  });

  it("erfindet keine Venue für eine fehlende Mehrstadt-Zuordnung", () => {
    const show = getFeaturedMusicals()[0];
    expect(getHomeShowLocations({ ...show, cities: ["Hamburg", "Berlin"] })).toEqual([
      "Hamburg (Stage Theater im Hafen)", "Berlin",
    ]);
    expect(getHomeShowLocations({ ...show, city: "Berlin", cities: undefined, venue: undefined, venuePerCity: undefined })).toEqual(["Berlin"]);
  });

  it("fällt nur auf das Bild der aktuellen Show zurück und endet nach dessen Fehler", () => {
    const show = getFeaturedMusicals()[0];
    expect(getHomeShowFallbackImage(show, show.heroImage!)).toBe(show.image);
    expect(getHomeShowFallbackImage(show, show.image)).toBeUndefined();
    const phantom = getFeaturedMusicals().find(show => show.id === "phantom-der-oper")!;
    expect(getHomeShowFallbackImage(phantom, phantom.image)).toBeUndefined();
  });
});
