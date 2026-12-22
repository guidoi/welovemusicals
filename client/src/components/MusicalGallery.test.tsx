import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import MusicalGallery from "./MusicalGallery";
import { getActiveMusicals } from "@/lib/data";
import { getMusicalInstagramPosts } from "@/lib/musical-instagram";

const css = readFileSync(new URL("./MusicalGallery.css", import.meta.url), "utf8");
const source = readFileSync(new URL("./MusicalGallery.tsx", import.meta.url), "utf8");
const images = [
  { url: "https://images.example.com/landscape.webp", alt: "Vollständige Szene im Querformat © Fotograf" },
  { url: "https://images.example.com/portrait.webp", alt: "Vollständige Szene im Hochformat" },
];

describe("MusicalGallery – Bühne & Backstage", () => {
  it("verwendet die freigegebene Headline bei sämtlichen aktiven Shows mit Galerie, ohne leere Abschnitte", () => {
    for (const show of getActiveMusicals()) {
      const photos = show.gallery ?? [];
      const posts = getMusicalInstagramPosts(show.id);
      const html = renderToStaticMarkup(<MusicalGallery images={photos} instagramPosts={posts} />);
      if (photos.length || posts.length) {
        expect(html).toContain('class="text-3xl font-bold mb-8 text-foreground text-center">Bühne &amp; Backstage</h2>');
        expect(html).not.toContain("Einblicke in die Show");
      } else {
        expect(html).toBe("");
      }
    }
    expect(source).toContain('<Dialog.Title className="sr-only">Bühne & Backstage</Dialog.Title>');
  });

  it("zeigt jede bereitgestellte Aufnahme statt die Galerie nach sechs Bildern zu begrenzen", () => {
    const photos = Array.from({ length: 21 }, (_, index) => ({
      url: `https://images.example.com/fjg-${index + 1}.webp`,
      alt: `Fack Ju Göhte Pressefoto ${index + 1}`,
    }));
    const markup = renderToStaticMarkup(<MusicalGallery images={photos} />);
    expect((markup.match(/https:\/\/images\.example\.com\/fjg-\d+\.webp/g) ?? [])).toHaveLength(21);
    expect(markup).toContain("fjg-21.webp");
    expect(markup).toContain("1 / 21");
  });

  it("behält die Punktnavigation für kurze Fotoreihen bei", () => {
    const markup = renderToStaticMarkup(<MusicalGallery images={images} />);
    expect(markup).toContain('aria-label="Bild 1"');
    expect(markup).toContain('aria-label="Bild 2"');
    expect(markup).toContain('aria-current="true"');
  });

  it("zeigt dieselben einheitlichen Vorschauen unabhängig von alten Originalformat-Flags", () => {
    const standard = renderToStaticMarkup(<MusicalGallery images={images} />);
    const preserved = renderToStaticMarkup(<MusicalGallery images={images} preserveAspectRatio />);
    const notPreserved = renderToStaticMarkup(<MusicalGallery images={images} preserveAspectRatio={false} />);
    // Radix-IDs werden für jedes Rendering neu generiert; sie gehören nicht zum Bildvertrag.
    const normalize = (markup: string) => markup.replace(/radix-[^" ]+/g, "radix-id");
    expect(normalize(preserved)).toBe(normalize(standard));
    expect(normalize(notPreserved)).toBe(normalize(standard));
    expect(css).toContain("aspect-ratio: 3 / 4");
    expect(css).toContain("flex: 0 0 86%");
    expect(css).toContain("flex-basis: calc((100% - 32px) / 3)");
    expect(css).toContain("object-fit: cover");
  });

  it("bewahrt Original-URLs, Alttexte, Credits, Reihenfolge und schonendes Laden", () => {
    const markup = renderToStaticMarkup(<MusicalGallery images={images} />);
    const tags = markup.match(/<img\b[^>]*>/g) ?? [];
    expect(tags).toHaveLength(2);
    expect(tags.map(tag => tag.match(/\bsrc="([^"]+)"/)?.[1])).toEqual(images.map(image => image.url));
    tags.forEach((tag, index) => {
      expect(tag).toContain(`alt="${images[index].alt}"`);
      expect(tag).toContain('class="musical-gallery-preview"');
      expect(tag).toContain('loading="lazy"');
      expect(tag).toContain('decoding="async"');
    });
    expect(markup).toContain("Bühne &amp; Backstage");
    expect(markup.match(/aria-haspopup="dialog"/g)).toHaveLength(2);
  });

  it.each([1, 2])("lässt bei %i Fotos den mobilen Zusatzabstand außerhalb der farbigen Fläche und bewahrt Desktop", (count) => {
    const markup = renderToStaticMarkup(<MusicalGallery images={images.slice(0, count)} />);
    const section = markup.match(/<section\b[^>]*>/)?.[0];
    expect(section).toContain('class="musical-tone-section musical-gallery py-12 mb-8 md:py-16 md:mb-0"');
    expect(section).not.toContain("pb-20");
  });

  it("verwendet weiße Pfeile und Punkte statt goldener Navigation", () => {
    expect(css).toMatch(/\.musical-gallery-arrow\s*\{[^}]*color: #fff/);
    expect(css).toMatch(/\.musical-gallery-dot span\s*\{[^}]*background: #fff/);
    expect(css).toContain('.musical-gallery-dot[aria-current="true"] span { opacity: 1; }');
  });

  it("öffnet das Original im zugänglichen Dialog ohne Beschnitt oder neue Bildquelle", () => {
    expect(source).toContain('<Dialog.Content');
    expect(source).toContain('<Dialog.Title');
    expect(source).toContain('<Dialog.Description');
    expect(source).toContain('src={activePhoto.url}');
    expect(source).toContain('alt={activePhoto.alt}');
    expect(css).toMatch(/\.musical-gallery-original\s*\{[^}]*object-fit: contain/);
    expect(source).toContain('onCloseAutoFocus');
    expect(source).toContain('openerRef.current?.focus({ preventScroll: true })');
    expect(source).toContain('event.key === "ArrowLeft"');
    expect(source).toContain('event.key === "ArrowRight"');
    expect(source).toContain('onTouchEnd');
  });

  it("blendet leere Galerien aus und zeigt bei einem Foto keine unnötige Navigation", () => {
    expect(renderToStaticMarkup(<MusicalGallery images={[]} />)).toBe("");
    const single = renderToStaticMarkup(<MusicalGallery images={[images[0]]} />);
    expect(single).not.toContain('aria-label="Nächstes Bild"');
    expect(single).not.toContain('aria-label="Bild 1"');
    expect(single).toContain('aria-haspopup="dialog"');
  });
});
