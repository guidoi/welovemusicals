import type { Express } from "express";
import { getActiveCities } from "../client/src/lib/data";

/** Prevent hidden city URLs from falling through to a successful SPA document. */
export function registerCityAvailabilityRoutes(app: Express): void {
  app.get(/^\/stadt\/([^/]+)\/?$/, (req, res, next) => {
    if (getActiveCities().some((city) => city.slug === req.params[0])) {
      next();
      return;
    }
    res.status(404).set({
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    }).type("html").send('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Stadt nicht verfügbar | We Love Musicals</title></head><body><main><h1>Stadt aktuell nicht verfügbar</h1><p>Für diese Stadt sind derzeit keine Musicals gelistet.</p><a href="/#staedte">Zu den Musical-Städten</a></main></body></html>');
  });
}
