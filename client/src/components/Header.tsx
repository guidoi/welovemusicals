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
import { resetScrollToTop } from "@/lib/route-scroll";
import "./Header.navigation.css";
import "./Header.search.css";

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
    "inline-flex h-9 w-9 items-center justify-center rounded-full border-0 bg-gold text-[#111111] shadow-none shrink-0 max-[359px]:h-8 max-[359px]:w-8 transition-colors duration-150 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Modified clicks retain their native new-tab/window behavior.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMobileOpen(false);
    setSearchOpen(false);
    setPlzOpen(false);
    if (location === "/") resetScrollToTop((options) => window.scrollTo(options));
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
      <div className="container flex items-center justify-between h-16 md:h-20 max-[359px]:px-3">
        {/* Logo */}
        <Link href="/" onClick={handleLogoClick} className="flex items-center gap-2 group" data-testid="header-logo">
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
        </Link>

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
            className={`relative ${roundUtilityButtonClass} ${plzActive || plzOpen ? "bg-gold-light" : ""}`}
            aria-label="Umkreissuche öffnen"
            title="Musicals in meiner Nähe"
            data-testid="header-location-control"
          >
            <MapPin className="w-5 h-5" strokeWidth={2.75} />
            {plzActive && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-gold bg-background" />
            )}
          </button>

          {/* Musical-Suche Icon Desktop */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={`${roundUtilityButtonClass} ${searchOpen ? "bg-gold-light" : ""}`}
            aria-label="Suche öffnen"
            data-testid="header-search-control"
          >
            {searchOpen ? <X className="w-5 h-5" strokeWidth={2.75} /> : <Search className="w-5 h-5" strokeWidth={2.75} />}
          </button>

          <a
            href="/#more-musicals"
            className="hidden lg:inline-flex whitespace-nowrap px-5 py-2 bg-gold text-background font-semibold text-base lg:text-lg rounded-sm hover:bg-gold-light transition-colors tracking-wide"
          >
            Tickets finden
          </a>
        </nav>

        {/* Mobile Right: PLZ + Search + Hamburger */}
        <div className="md:hidden flex shrink-0 items-center gap-2 min-[360px]:gap-3">
          <button
            onClick={() => { setPlzOpen(!plzOpen); setSearchOpen(false); setMobileOpen(false); }}
            className={`relative ${roundUtilityButtonClass} ${plzActive || plzOpen ? "bg-gold-light" : ""}`}
            aria-label="Umkreissuche"
            data-testid="header-location-control-mobile"
          >
            <MapPin className="w-5 h-5" strokeWidth={2.75} />
            {plzActive && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-gold bg-background" />
            )}
          </button>
          <button
            onClick={() => { setSearchOpen(!searchOpen); setMobileOpen(false); setPlzOpen(false); }}
            className={`${roundUtilityButtonClass} ${searchOpen ? "bg-gold-light" : ""}`}
            aria-label="Suche"
            data-testid="header-search-control-mobile"
          >
            {searchOpen ? <X className="w-5 h-5" strokeWidth={2.75} /> : <Search className="w-5 h-5" strokeWidth={2.75} />}
          </button>
          <button
            onClick={() => { setMobileOpen(!mobileOpen); setSearchOpen(false); setPlzOpen(false); }}
            className={`${roundUtilityButtonClass} ${mobileOpen ? "bg-gold-light" : ""}`}
            aria-label="Menü"
            data-testid="header-menu-control-mobile"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={2.75} /> : <Menu className="w-5 h-5" strokeWidth={2.75} />}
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
            className="header-search-panel"
            data-testid="header-location-panel"
            role="region"
            aria-labelledby="header-location-title"
          >
            <div className="header-panel-inner">
              {/* Header */}
              <div className="header-panel-heading">
                <MapPin className="header-panel-heading-icon" aria-hidden="true" />
                <div>
                  <h2 id="header-location-title" className="header-panel-title">Musicals in deiner Nähe</h2>
                </div>
                <button
                  onClick={() => setPlzOpen(false)}
                  className="header-panel-close"
                  aria-label="Umkreissuche schließen"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Input Row */}
              <div className="header-panel-form">
                <div className="header-panel-input-wrap">
                  <MapPin className="header-panel-input-icon" aria-hidden="true" />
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
                    placeholder="Postleitzahl"
                    aria-label="Postleitzahl"
                    autoComplete="postal-code"
                    className="header-panel-input"
                  />
                  {plzInput && (
                    <button
                      onClick={() => { setPlzInput(""); setPlzError(null); }}
                      className="header-panel-input-clear"
                      aria-label="Postleitzahl löschen"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  onClick={handlePlzSearch}
                  disabled={plzLoading || plzInput.length < 4}
                  className="header-panel-submit"
                >
                  {plzLoading ? <Loader2 className="h-5 w-5 animate-spin md:h-4 md:w-4" /> : <Search className="h-5 w-5 md:h-4 md:w-4" />}
                  <span>Finden</span>
                </button>
              </div>

              <button
                onClick={handleGeolocate}
                disabled={plzLoading}
                className="header-panel-location"
              >
                <Navigation className="h-5 w-5" />
                Standort verwenden
              </button>

              {/* Radius-Chips */}
              <div className="header-panel-radius">
                <span className="header-panel-label">Umkreis</span>
                {RADIUS_OPTIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setPlzRadius(r)}
                    aria-pressed={plzRadius === r}
                    className={`header-panel-radius-option ${plzRadius === r ? "is-selected" : ""}`}
                  >
                    {r} km
                  </button>
                ))}
              </div>

              {/* Error */}
              {plzError && <p className="header-panel-error" role="alert">{plzError}</p>}

              {/* Aktive Suche anzeigen */}
              {plzActive && plzLabel && (
                <div className="header-panel-active">
                  <MapPin className="h-4 w-4 shrink-0 md:h-3 md:w-3" />
                  <span>Aktiv: {plzLabel}</span>
                  <button
                    onClick={handlePlzClear}
                    className="header-panel-reset"
                    aria-label="Umkreissuche zurücksetzen"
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
            className="header-search-panel"
            data-testid="header-search-panel"
            role="region"
            aria-labelledby="header-search-title"
          >
            <div className="header-panel-inner">
              <div className="header-panel-heading">
                <Search className="header-panel-heading-icon" aria-hidden="true" />
                <h2 id="header-search-title" className="header-panel-title">Musical finden</h2>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="header-panel-close"
                  aria-label="Suche schließen"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              {/* Search Input */}
              <div className="header-panel-input-wrap">
                <Search className="header-panel-input-icon" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Musical oder Stadt"
                  aria-label="Musical suchen"
                  className="header-panel-input"
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(""); setSearchResults([]); searchInputRef.current?.focus(); }}
                    className="header-panel-input-clear"
                    aria-label="Suchbegriff löschen"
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
                    className="header-panel-results"
                  >
                    {searchResults.map((musical) => (
                      <button
                        key={musical.id}
                        onClick={() => handleResultClick(musical)}
                        className="header-panel-result"
                      >
                        <div className="header-panel-result-image">
                          <img
                            src={musical.image}
                            alt={musical.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="header-panel-result-title">
                            {musical.title}
                          </p>
                          <p className="header-panel-result-meta">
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
                    className="header-panel-empty"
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
