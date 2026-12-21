import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ConsentProvider } from "@/contexts/ConsentContext";
import { DRACULA_CAST_INSTAGRAM, getMusicalInstagramPosts } from "@/lib/musical-instagram";
import { getNewsBySlug, getLatestNews } from "@/lib/news";
import MusicalInstagramSection from "./MusicalInstagramSection";

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const render = (id: string) => renderToStaticMarkup(
  <ConsentProvider><MusicalInstagramSection musicalId={id} /></ConsentProvider>,
);

describe("MusicalInstagramSection – beibehaltene, nicht auf Detailseiten eingebundene Komponente", () => {
  it("verwendet für News und die Dracula-Zuordnung genau denselben bestätigten Beitrag", () => {
    const article = getNewsBySlug("dracula-star-cast-borchert-ammann-strocchi-2027-2028")!;
    expect(article.instagram).toEqual(DRACULA_CAST_INSTAGRAM);
    expect(getMusicalInstagramPosts("dracula")).toEqual([article.instagram]);
    expect(getLatestNews()).toContain(article);
    expect(getLatestNews()[0].slug).toBe("burlesque-musical-tour-2028");
  });

  it("zeigt ohne Einwilligung nur Erklärung und bewusste Optionen, keine Meta-Ressource", () => {
    const html = render("dracula");
    expect(html).toContain('data-testid="musical-instagram-section"');
    expect(html).toContain("@draculamusical.de");
    expect(html).toContain("Datenschutz-Einstellungen öffnen");
    expect(html).toContain('href="https://www.instagram.com/reel/DhN9zThBxl6/"');
    expect(html).toContain(DRACULA_CAST_INSTAGRAM.previewImage!);
    expect(html).not.toMatch(/<iframe|<script|<video[^>]*\ssrc=|rel="(?:preload|preconnect|dns-prefetch)"/);
    expect(html).not.toMatch(/\bsrc="https:\/\/(?:[^/]+\.)?(?:instagram|cdninstagram|facebook|fbcdn)\./);
  });

  it.each(["mj", "koenig-der-loewen", "unbekannt", "tarzan"])("zeigt für %s weder fremde Beiträge noch leere Abschnitte", (id) => {
    expect(getMusicalInstagramPosts(id)).toEqual([]);
    expect(render(id)).toBe("");
  });
});
