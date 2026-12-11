const LARGEST_TOUR_CITIES = ["Berlin", "Wien", "Hamburg", "München"] as const;

/** Detail-only summary; the full tour list and homepage locations stay untouched. */
export default function AschenbroedelHeroCities({ cities }: { cities: readonly string[] }) {
  const uniqueCities = Array.from(new Set(cities));
  const featuredCities: string[] = LARGEST_TOUR_CITIES.filter((city) => uniqueCities.includes(city));
  for (const city of uniqueCities) {
    if (featuredCities.length >= 4) break;
    if (!featuredCities.includes(city)) featuredCities.push(city);
  }
  const remainingCount = uniqueCities.length - featuredCities.length;

  return (
    <span data-testid="aschenbroedel-hero-cities" className="min-w-0">
      <span data-testid="hero-featured-cities" className="block whitespace-nowrap text-sm sm:text-base">
        {featuredCities.join(", ")}
      </span>
      <span data-testid="hero-city-count" className="block whitespace-nowrap text-sm text-gold">
        {remainingCount > 0 && <>und {remainingCount} weitere {remainingCount === 1 ? "Stadt" : "Städte"} · </>}
        {uniqueCities.length} {uniqueCities.length === 1 ? "Stadt" : "Städte"} gesamt
      </span>
    </span>
  );
}
