import React from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Router } from "wouter";
import NewsTeaserSection from "./NewsTeaserSection";
import { getNewsArticles } from "../lib/news";

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

const css = readFileSync(new URL("./NewsTeaserSection.css", import.meta.url), "utf8");
const list = readFileSync(new URL("../pages/NewsList.tsx", import.meta.url), "utf8");
const section = readFileSync(new URL("./NewsTeaserSection.tsx", import.meta.url), "utf8");
const homeCss = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("Backstage-Ticker mit identischer Startheader-Titelhinterlegung", () => {
  it("hinterlegt die bestehende Beschriftung im gemeinsamen Newsbereich und behält Goldschrift und Icon", () => {
    const markup = renderToStaticMarkup(<Router ssrPath="/news"><NewsTeaserSection articles={getNewsArticles()} heading="News zur Show" /></Router>);
    const label = markup.match(/<span[^>]*data-testid="news-backstage-label"[^>]*>[\s\S]*?<\/span>/)?.[0];
    expect(label).toContain("news-backstage-label");
    expect(label).toContain("text-gold");
    expect(label).toContain("Backstage-Ticker");
    expect(label).toContain("lucide-newspaper");
    expect(markup.match(/data-testid="news-backstage-label"/g)).toHaveLength(1);
  });

  it("verwendet dieselbe Beschriftungsfläche im Newsheader ohne Fotooverlay", () => {
    expect(section).toContain('import "./NewsTeaserSection.css";');
    expect(list).toContain('data-testid="news-backstage-label" className="news-backstage-label mb-2');
    expect(list).not.toContain("bg-gradient-to-b");
    expect(list).toContain('data-testid="news-list-content" className="container pt-6 pb-10 md:pt-8 md:pb-14"');
  });

  it("verwendet exakt den neutralen Startheader-Hinterlegungsstil nur am Label statt am Foto", () => {
    const homeDeclarations = homeCss.match(/\[data-testid="home-show-carousel"\] \.home-show-title-backdrop\s*\{([^}]+)\}/)?.[1].trim();
    const labelDeclarations = css.match(/\.news-backstage-label\s*\{([^}]+)\}/)?.[1].trim();
    expect(homeDeclarations).toBeTruthy();
    expect(labelDeclarations).toBe(homeDeclarations);
    expect(css).toContain(".news-backstage-label {");
    expect(css).toContain("border-radius: 0.2em;");
    expect(css).toContain("background: rgb(10 10 10 / 46%);");
    expect(css).toContain("box-shadow: 0 2px 14px rgb(0 0 0 / 16%);");
    expect(css).not.toContain("12 28 56");
    expect(css).toContain("text-shadow: none;");
    expect(css).not.toMatch(/\b(img|h1|body)\b/);
  });
});
