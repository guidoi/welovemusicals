/*
 * Design: Theatrical Noir – Art Deco trifft Film Noir
 * Header: Dunkler, eleganter Header mit goldenem Logo, Art-Deco-Akzenten,
 *         Musical-Suche (Lupe) und PLZ-Umkreissuche (MapPin)
 */
import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Heart, Search, MapPin, Navigation, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getActiveMusicals, type Musical } from "@/lib/data";
import { primaryNavigationItems } from "@/lib/header-navigation";
import { searchByPlz, RADIUS_OPTIONS, type PlzSearchState } from "@/components/PlzSearch";
import "./Header.navigation.css";

// Globaler PLZ-State – wird von Home.tsx über Context oder Props gesteuert.
// Da Header keinen direkten Zugriff auf Home-State hat, verwenden wir ein
// Custom Event um den PLZ-State nach unten zu propagieren.
function dispatchPlzEvent(state: PlzSearchState) {
  window.dispatchEvent(new CustomEvent("plz-search-update", { detail: state }));
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [plzOpen, setPlzOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Musical[]>([]);
  const [location, navigate] = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const plzInputRef = useRef<HTMLInputElement>(null);

  // PLZ-State lokal im Header (wird per Event an Home.tsx weitergegeben)
  const [plzInput, setPlzInput] = useState("");
  const [plzRadius, setPlzRadius] = useState(50);
  const [plzLoading, setPlzLoading] = useState(false);
  const [plzError, setPlzError] = useState<string | null>(null);
  const [plzActive, setPlzActive] = useState(false);
  const [plzLabel, setPlzLabel] = useState<string | null>(null);

  const roundUtilityButtonClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-background/65 text-gold shadow-sm shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  useEffect(() => {
    setIsNavigating(false);
  }, [location]);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
      setPlzOpen(false);
    } else {
      setSearchQuery("");
      setSearchResults([]);
    }
  }, [searchOpen]);

  // Focus PLZ input when PLZ overlay opens
  useEffect(() => {
    if (plzOpen) {
      setTimeout(() => plzInputRef.current?.focus(), 50);
      setSearchOpen(false);
    }
  }, [plzOpen]);

  // Close overlays on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setPlzOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Musical-Suche
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    const q = query.toLowerCase();
    const allMusicals = getActiveMusicals();
    const results = allMusicals.filter((m) => {
      if (m.title.toLowerCase().includes(q)) return true;
      if (m.subtitle?.toLowerCase().includes(q)) return true;
      if (m.city?.toLowerCase().includes(q)) return true;
      if (m.cities?.some((c) => c.toLowerCase().includes(q))) return true;
      if (m.tourDates?.some((t) => t.city.toLowerCase().includes(q))) return true;
      if (m.categories?.some((c) => c.toLowerCase().includes(q))) return true;
      if (m.tags?.some((t) => t.toLowerCase().includes(q))) return true;
      return false;
    });
    setSearchResults(results);
  }, []);

  const handleResultClick = (musical: Musical) => {
    setSearchOpen(false);
    navigate(`/musical/${musical.slug || musical.id}`);
  };

  // PLZ-Suche
  const handlePlzSearch = useCallback(() => {
    searchByPlz(
      plzInput,
      plzRadius,
      (state) => {
        setPlzActive(state.active);
        setPlzLabel(state.active ? `${state.radius} km · PLZ ${state.plz}${state.country ? ` (${state.country})` : ""}` : null);
        dispatchPlzEvent(state);
        if (state.active) {
          setPlzOpen(false);
          // Scrollen wird von Home.tsx via plz-search-update Event übernommen
        }
      },
      setPlzLoading,
      setPlzError
    );
  }, [plzInput, plzRadius]);

  const handlePlzClear = () => {
    setPlzInput("");
    setPlzError(null);
    setPlzActive(false);
    setPlzLabel(null);
    dispatchPlzEvent({ active: false, plz: "", radius: plzRadius, originCoords: null });
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setPlzError("Standortfreigabe nicht möglich – bitte PLZ manuell eingeben");
      return;
    }
    setPlzLoading(true);
    setPlzError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        // Lazy-load DE-PLZ-Datenbank und nächste PLZ finden
        const res = await fetch("/plz_de.json");
        const db: Record<string, [number, number]> = await res.json();
        const { latitude, longitude } = pos.coords;
        let nearestPlz = "";
        let nearestDist = Infinity;
        for (const [plz, coords] of Object.entries(db)) {
          const dLat = latitude - coords[0];
          const dLon = longitude - coords[1];
          const d = Math.sqrt(dLat * dLat + dLon * dLon);
          if (d < nearestDist) { nearestDist = d; nearestPlz = plz; }
        }
        setPlzInput(nearestPlz);
        searchByPlz(
          nearestPlz,
          plzRadius,
          (state) => {
            setPlzActive(state.active);
            setPlzLabel(state.active ? `${state.radius} km · PLZ ${state.plz}${state.country ? ` (${state.country})` : ""}` : null);
            dispatchPlzEvent(state);
            if (state.active) {
              setPlzOpen(false);
              // Scrollen wird von Home.tsx via plz-search-update Event übernommen
            }
          },
          setPlzLoading,
          setPlzError
        );
      },
      () => {
        setPlzError("Standort nicht verfügbar – bitte Standortfreigabe im Browser erlauben oder PLZ manuell eingeben");
        setPlzLoading(false);
      },
      { timeout: 8000 }
    );
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Links ohne Anker (z. B. /news) navigieren normal im Browser.
    if (!href.includes("#")) return;
    e.preventDefault();
    const anchor = href.split("#")[1];
    if (location === "/") {
      const element = document.getElementById(anchor);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsNavigating(true);
      window.location.href = href;
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => {
          const element = document.getElementById(hash);
          element?.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/10 bg-[#111111]">
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="text-xl md:text-2xl font-extrabold tracking-[0.15em] flex items-center gap-1 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <span className="text-gold">We</span>
            <Heart
              className="w-6 h-6 md:w-7 md:h-7 transition-colors mr-1"
              style={{ fill: "none", stroke: "rgb(239, 68, 68)", strokeWidth: 2.5 }}
              onMouseEnter={(e) => (e.currentTarget.style.stroke = "rgb(248, 113, 113)")}
              onMouseLeave={(e) => (e.currentTarget.style.stroke = "rgb(239, 68, 68)")}
            />
            <span className="text-foreground">Musicals</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex shrink-0 items-center gap-3 lg:gap-6 xl:gap-8">
          {primaryNavigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="header-navigation-link text-base lg:text-lg font-medium text-foreground hover:text-gold focus-visible:text-gold transition-colors duration-200 tracking-wide uppercase whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}

          {/* PLZ-Suche Icon Desktop */}
          <button
            onClick={() => setPlzOpen(!plzOpen)}
            className={`relative ${roundUtilityButtonClass} ${plzActive || plzOpen ? "border-gold bg-gold text-background hover:bg-gold-light" : ""}`}
            aria-label="Umkreissuche öffnen"
            title="Musicals in meiner Nähe"
            data-testid="header-location-control"
          >
            <MapPin className="w-4 h-4" />
            {plzActive && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-gold bg-background" />
            )}
          </button>

          {/* Musical-Suche Icon Desktop */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={`${roundUtilityButtonClass} ${searchOpen ? "border-gold bg-gold text-background hover:bg-gold-light" : ""}`}
            aria-label="Suche öffnen"
            data-testid="header-search-control"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <a
            href="/#more-musicals"
            className="hidden lg:inline-flex whitespace-nowrap px-5 py-2 bg-gold text-background font-semibold text-base lg:text-lg rounded-sm hover:bg-gold-light transition-colors tracking-wide"
          >
            Tickets finden
          </a>
        </nav>

        {/* Mobile Right: PLZ + Search + Hamburger */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={() => { setPlzOpen(!plzOpen); setSearchOpen(false); setMobileOpen(false); }}
            className={`relative ${roundUtilityButtonClass} ${plzActive || plzOpen ? "border-gold bg-gold text-background hover:bg-gold-light" : ""}`}
            aria-label="Umkreissuche"
            data-testid="header-location-control-mobile"
          >
            <MapPin className="w-4 h-4" />
            {plzActive && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-gold bg-background" />
            )}
          </button>
          <button
            onClick={() => { setSearchOpen(!searchOpen); setMobileOpen(false); setPlzOpen(false); }}
            className={`${roundUtilityButtonClass} ${searchOpen ? "border-gold bg-gold text-background hover:bg-gold-light" : ""}`}
            aria-label="Suche"
            data-testid="header-search-control-mobile"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
          <button
            onClick={() => { setMobileOpen(!mobileOpen); setSearchOpen(false); setPlzOpen(false); }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-background/65 text-foreground shadow-sm shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Menü"
            data-testid="header-menu-control-mobile"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* PLZ-Overlay */}
      <AnimatePresence>
        {plzOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 bg-background/98 backdrop-blur-xl border-b border-gold/20 shadow-2xl"
          >
            <div className="container py-6 md:py-5">
              {/* Header */}
              <div className="flex items-center gap-3 mb-5 md:mb-4">
                <MapPin className="h-6 w-6 shrink-0 text-gold md:h-5 md:w-5" />
                <div>
                  <p className="text-base font-semibold text-foreground md:text-sm">Musicals &amp; Shows in deiner Nähe</p>
                  <p className="text-sm text-muted-foreground md:text-xs">PLZ eingeben oder Standort verwenden</p>
                </div>
                <button
                  onClick={() => setPlzOpen(false)}
                  className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/5 hover:text-gold md:h-auto md:w-auto"
                  aria-label="Umkreissuche schließen"
                >
                  <X className="h-5 w-5 md:h-4 md:w-4" />
                </button>
              </div>

              {/* Input Row */}
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 md:mb-3 md:flex">
                <div className="relative flex-1">
                  <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold/50 md:h-4 md:w-4" />
                  <input
                    ref={plzInputRef}
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={plzInput}
                    onChange={(e) => {
                      setPlzInput(e.target.value.replace(/\D/g, "").slice(0, 5));
                      setPlzError(null);
                    }}
                    onKeyDown={(e) => { if (e.key === "Enter") handlePlzSearch(); }}
                    placeholder="z.B. 20095 (Hamburg), 1010 (Wien), 8001 (Zürich)…"
                    className="w-full rounded-sm border border-gold/20 bg-white/5 py-3.5 pl-12 pr-11 text-base text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none md:py-3 md:pl-11 md:pr-10 md:text-sm"
                  />
                  {plzInput && (
                    <button
                      onClick={() => { setPlzInput(""); setPlzError(null); }}
                      className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/5 hover:text-gold"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  onClick={handlePlzSearch}
                  disabled={plzLoading || plzInput.length < 4}
                  className="flex items-center gap-2 rounded-sm bg-gold px-4 py-3.5 text-sm font-semibold text-background transition-all hover:bg-gold-light disabled:opacity-40 md:px-5 md:py-3"
                >
                  {plzLoading ? <Loader2 className="h-5 w-5 animate-spin md:h-4 md:w-4" /> : <Search className="h-5 w-5 md:h-4 md:w-4" />}
                  <span>Finden</span>
                </button>
                <button
                  onClick={handleGeolocate}
                  disabled={plzLoading}
                  title="Meinen Standort verwenden"
                  className="hidden rounded-sm border border-gold/20 bg-white/5 px-3 py-3 text-sm text-gold/70 transition-all hover:border-gold/40 hover:text-gold disabled:opacity-40 md:block"
                >
                  <Navigation className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleGeolocate}
                disabled={plzLoading}
                className="mb-5 flex w-full items-center justify-center gap-2 rounded-sm border border-gold/30 bg-white/5 py-3 text-sm font-semibold text-gold transition-colors hover:border-gold/60 hover:bg-gold/10 disabled:opacity-40 md:hidden"
              >
                <Navigation className="h-5 w-5" />
                Meinen Standort verwenden
              </button>

              {/* Radius-Chips */}
              <div className="mb-4 flex flex-wrap gap-2 md:mb-3 md:gap-1.5">
                <span className="mr-1 self-center text-sm text-muted-foreground/90 md:text-xs">Umkreis:</span>
                {RADIUS_OPTIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setPlzRadius(r)}
                    className={`min-h-10 rounded-sm border px-3 text-sm transition-all md:min-h-0 md:px-2.5 md:py-1 md:text-xs ${plzRadius === r
                      ? "border-gold/70 bg-gold/20 text-gold"
                      : "border-white/28 bg-transparent text-cream/65"}`}
                  >
                    {r} km
                  </button>
                ))}
              </div>

              {/* Error */}
              {plzError && <p className="mb-3 text-sm text-red-400 md:mb-2 md:text-xs">{plzError}</p>}

              {/* Aktive Suche anzeigen */}
              {plzActive && plzLabel && (
                <div className="flex items-center gap-2 rounded-sm border border-gold/15 bg-gold/5 px-3 py-3 text-sm text-gold/80 md:py-2 md:text-xs">
                  <MapPin className="h-4 w-4 shrink-0 md:h-3 md:w-3" />
                  <span>Aktiv: {plzLabel}</span>
                  <button
                    onClick={handlePlzClear}
                    className="ml-auto text-muted-foreground hover:text-gold transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Musical-Suche Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 bg-background/98 backdrop-blur-xl border-b border-gold/20 shadow-2xl"
          >
            <div className="container py-4">
              {/* Search Input */}
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-gold/60 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Musical, Stadt oder Kategorie suchen..."
                  className="w-full pl-12 pr-12 py-3 bg-white/5 border border-gold/20 rounded-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold/50 text-base"
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(""); setSearchResults([]); searchInputRef.current?.focus(); }}
                    className="absolute right-4 text-muted-foreground hover:text-gold transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Results */}
              <AnimatePresence>
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pb-2"
                  >
                    {searchResults.map((musical) => (
                      <button
                        key={musical.id}
                        onClick={() => handleResultClick(musical)}
                        className="flex items-center gap-3 p-3 rounded-sm bg-white/5 hover:bg-gold/10 border border-transparent hover:border-gold/20 transition-all text-left group"
                      >
                        <div className="w-12 h-12 rounded-sm overflow-hidden flex-shrink-0 bg-muted">
                          <img
                            src={musical.image}
                            alt={musical.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-foreground group-hover:text-gold transition-colors truncate">
                            {musical.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {musical.city || (musical.cities && musical.cities.slice(0, 2).join(", ")) || (musical.tourDates && musical.tourDates[0]?.city) || ""}
                          </p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
                {searchQuery.trim().length >= 2 && searchResults.length === 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 text-sm text-muted-foreground py-2"
                  >
                    Keine Musicals für „{searchQuery}" gefunden.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-gold/10 overflow-hidden"
          >
            <nav className="container py-6 flex flex-col gap-4">
              {primaryNavigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    handleAnchorClick(e, item.href);
                    setMobileOpen(false);
                  }}
                  className="header-navigation-link text-lg font-display text-foreground hover:text-gold focus-visible:text-gold transition-colors duration-200 py-2 border-b border-border/30"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/#more-musicals"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-5 py-3 bg-gold text-background font-semibold text-center rounded-sm"
              >
                Tickets finden
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
