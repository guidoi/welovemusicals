import express from "express";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { registerCityAvailabilityRoutes } from "./cityAvailability";
import { serveCanonicalSeoRoute } from "../functions/_seo-static";

let server: Server;
let origin: string;
beforeAll(async () => {
  const app = express();
  registerCityAvailabilityRoutes(app);
  app.use((_req, res) => res.send("active page"));
  server = createServer(app);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));

describe("Ausgeblendete Stadtseiten – HTTP statt leerem SPA-Fallback", () => {
  it.each(["oberhausen", "solingen", "unbekannt"])("liefert für %s GET/HEAD 404 und noindex in beiden Auslieferungen", async (slug) => {
    for (const method of ["GET", "HEAD"]) {
      for (const suffix of ["", "/"]) {
        const response = await fetch(`${origin}/stadt/${slug}${suffix}?quelle=test`, { method });
        expect(response.status).toBe(404);
        expect(response.headers.get("X-Robots-Tag")).toBe("noindex");
        expect(response.headers.get("Cache-Control")).toBe("no-store");
        expect(await response.text()).toContain(method === "HEAD" ? "" : "Stadt aktuell nicht verfügbar");
      }
      const assets = vi.fn().mockResolvedValue(new Response("SPA fallback"));
      const edge = await serveCanonicalSeoRoute({ request: new Request(`${origin}/stadt/${slug}`, { method }), params: { slug }, env: { ASSETS: { fetch: assets } } }, "stadt");
      expect(edge.status).toBe(404);
      expect(edge.headers.get("X-Robots-Tag")).toBe("noindex");
      expect(edge.headers.get("Cache-Control")).toBe("no-store");
      expect(assets).not.toHaveBeenCalled();
      if (method === "HEAD") expect(await edge.text()).toBe("");
    }
  });

  it.each(["hamburg", "zuerich"])("erhält aktive und angekündigte Stadtseiten wie %s", async (slug) => {
    expect((await fetch(`${origin}/stadt/${slug}`)).status).toBe(200);
    const assets = vi.fn().mockResolvedValue(new Response("active SEO page"));
    const edge = await serveCanonicalSeoRoute({ request: new Request(`${origin}/stadt/${slug}?quelle=test`), params: { slug }, env: { ASSETS: { fetch: assets } } }, "stadt");
    expect(edge.status).toBe(200);
    expect(String(assets.mock.calls[0][0])).toBe(`${origin}/stadt/${slug}/?quelle=test`);
  });
});
