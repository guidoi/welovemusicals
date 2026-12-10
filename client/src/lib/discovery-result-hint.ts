export type DiscoveryResultHint = {
  text: string;
  beforeCount: string;
  afterCount: string;
  count: number;
  ariaLabel: string;
};

type DiscoveryResultHintInput = {
  count: number;
  hasNarrowingFilter: boolean;
  showCompleteCatalog: boolean;
};

/** Kurzlabels mit ehrlicher Unterscheidung zwischen Auswahl und Gesamtkatalog. */
export function getDiscoveryResultHint({
  count,
  hasNarrowingFilter,
  showCompleteCatalog,
}: DiscoveryResultHintInput): DiscoveryResultHint {
  if (hasNarrowingFilter) {
    const afterCount = count === 1 ? "passender Showtipp" : "passende Showtipps";
    return {
      text: `${count} ${afterCount}`,
      beforeCount: "",
      afterCount,
      count,
      ariaLabel: count === 1 ? "Zum passenden Showtipp springen" : `Zu ${count} passenden Showtipps springen`,
    };
  }

  if (showCompleteCatalog) {
    return {
      text: `Alle ${count} Musicals & Shows`,
      beforeCount: "Alle",
      afterCount: "Musicals & Shows",
      count,
      ariaLabel: `Zu allen ${count} Musicals und Shows springen`,
    };
  }

  const afterCount = count === 1 ? "weitere Show" : "weitere Musicals & Shows";
  return {
    text: `${count} ${afterCount}`,
    beforeCount: "",
    afterCount,
    count,
    ariaLabel: count === 1 ? "Zur weiteren Show springen" : `Zu ${count} weiteren Musicals und Shows springen`,
  };
}
