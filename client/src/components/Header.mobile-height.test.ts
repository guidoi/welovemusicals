import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import approvedEditorialChanges from "../lib/__fixtures__/approved-header-byteguard-fragments-2026-12-21.json";

// Vorherige Version: 7c7a141. Nur die freigegebene mobile +16px-Geometrie wird normalisiert.
// Alle Funktionen, Partnerpfade, Farben, Fotoquellen und Desktopklassen bleiben bytegeschützt.
const cases: [string, [string, string][], string][] = [
  [
    "components/Header.tsx",
    [
      [
        "h-20 md:h-20 max-[359px]:px-3",
        "h-16 md:h-20 max-[359px]:px-3"
      ]
    ],
    "1beb7599cbd37bbcac54fdc0a7c8da87ba935c1307b70b32b328e8d4aafd4419"
  ],
  [
    "components/Header.search.css",
    [
      [
        "100vh - 104px",
        "100vh - 88px"
      ],
      [
        "100dvh - 104px",
        "100dvh - 88px"
      ]
    ],
    "a5fb6a88e760b67a689e9d610036829b381f9d4bc0ed79648e4146d286ff8cea"
  ],
  [
    "components/HomeShowCarousel.tsx",
    [
      [
        "mt-[calc(5rem+1px)] md:mt-[calc(5rem+1px)]",
        "mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)]"
      ]
    ],
    "5557cebfb880645e79db76f4dd390ea648a0c749ea13ee4139003f6ccea16c3d"
  ],
  [
    // 22.12.2026: Baseline6b2155a umfasst frühere freigegebene Goldbutton-/Abstandsänderungen.
    "pages/Home.first-screen.css",
    [
      ["    /* Stable with browser bars visible or hidden; no scroll-driven photo resize. */\n    height: 100svh;", "    height: 100svh;\n    /* Fill the current visible viewport, not Safari's smallest toolbar state. */\n    height: 100dvh;"],
      ["    /* More lower breathing room, without pushing the button toward the browser bar. */\n    top: 0;\n    min-height: calc(112px + env(safe-area-inset-bottom, 0px));", "    /* Center the arrow/text in the lower space, including the 32px buffer. */\n    top: 24px;\n    min-height: calc(88px + env(safe-area-inset-bottom, 0px));"],
      ["padding-bottom: calc(32px + env(safe-area-inset-bottom, 0px))", "padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px))"],
      ["  /* The same modest top trim on Home and detail photos preserves the click transition. */\n  .home-first-screen > [data-testid=\"home-show-carousel\"] .musical-detail-hero img,\n  [data-testid=\"musical-detail-page\"]:not([data-musical-id=\"titanic\"]) > .musical-detail-hero > .absolute > img {\n    top: -16px;\n    height: calc(100% + 16px);\n  }\n\n  [data-testid=\"musical-detail-page\"]:not([data-musical-id=\"titanic\"]) > .musical-detail-hero > .absolute > img {\n    position: relative;\n  }\n\n", ""],
      [
        "existing 81px top margin",
        "existing 65px top margin"
      ],
      [
        "100% - 81px",
        "100% - 65px"
      ]
    ],
    "42d87de3102fbdd3583ce999919d1c9ad2ff5da46758050a5de34de87695d45b"
  ],
  [
    "pages/Home.tsx",
    [
      ["<span className=\"min-w-0 inline-flex flex-wrap items-center gap-x-2 gap-y-1\">", "<span className=\"min-w-0\">"],
      ["<span data-testid=\"result-count\" className=\"inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-transparent font-extrabold text-gold\">", "<span data-testid=\"result-count\" className=\"font-extrabold text-gold\">"],
      ["<ArrowDown className=\"mt-2 h-4 w-4 shrink-0 text-gold", "<ArrowDown className=\"mt-1 h-4 w-4 shrink-0 text-gold"],
      [
        "? 80 : 80",
        "? 80 : 64"
      ],
      [
        "? 104 : 104",
        "? 104 : 88"
      ],
      [
        "fixed inset-x-0 top-20 z-40",
        "fixed inset-x-0 top-16 z-40"
      ]
    ],
    "278c58ffb53e568c809dc6cab5bfc19be27bcd6105bc5634768f45bbeccb669d"
  ],
  [
    "pages/MusicalDetail.tsx",
    [
      [
        "pt-24 md:pt-20",
        "pt-20"
      ],
      [
        "top-24 md:top-20 left-4",
        "top-20 left-4"
      ],
      [
        "mt-[calc(5rem+1px)] md:mt-[calc(5rem+1px)]",
        "mt-[calc(4rem+1px)] md:mt-[calc(5rem+1px)]"
      ]
    ],
    "345a0c2ec1ca22882faf499a1f3d9d70a264f1af12130c3c7c4122b17a2b1cbc"
  ],
  [
    "pages/CityDetail.tsx",
    [
      [
        "pt-24 md:pt-20",
        "pt-20"
      ],
      [
        "top-24 md:top-20 left-4",
        "top-20 left-4"
      ]
    ],
    "71b6462f8c697833ae3752060c3c7be47475d38dfcd81e153631b329c172089f"
  ],
  [
    "pages/NewsList.tsx",
    [
      [
        "flex-1 pt-24 md:pt-24",
        "flex-1 pt-20 md:pt-24"
      ]
    ],
    "f3b307a33c402eb1e32d313a2e1dd4db21dbaab89331b10fb074c5c60a97cbe8"
  ],
  [
    "pages/NewsArticle.tsx",
    [
      [
        "flex-1 pt-24 md:pt-24",
        "flex-1 pt-20 md:pt-24"
      ]
    ],
    "2e910764b55e19b1cecf22ba6ec2bff16cb861bc783e89455ac85fccfc65c30d"
  ],
  [
    "pages/Impressum.tsx",
    [
      [
        "flex-1 pt-24 md:pt-24",
        "flex-1 pt-20 md:pt-24"
      ]
    ],
    "30b98aa37c20451841f39f1bd0974c589a15ae5f629cbc8d173d3a3e2b712672"
  ],
  [
    "pages/Datenschutz.tsx",
    [
      [
        "flex-1 pt-24 md:pt-24",
        "flex-1 pt-20 md:pt-24"
      ]
    ],
    "6b94842d089bca29d035e7977d92df7797f9dff7d0dd717221b1f9783c325af9"
  ]
];

describe("Mobile Navigation: zusätzliche Luft ohne sonstige Layout- oder Funktionsänderung", () => {
  it.each(cases)("bewahrt alle übrigen Bytes von %s", (path, replacements, baselineHash) => {
    let source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
    // Nutzer 21.12.2026: nur die exakten freigegebenen Editorial-/Instagramfragmente
    // aus HEAD 0145fcb vs. intended.index zurücknehmen. Keine aktuellen Datenimporte,
    // Regex-Ausnahmen oder Änderungen an alten Hashes bzw. anderen Seiten.
    if (path === "pages/NewsArticle.tsx" || path === "pages/Datenschutz.tsx") {
      for (const { current, previous, atEnd } of approvedEditorialChanges.files[path].fragments) {
        expect(source.split(current)).toHaveLength(2);
        if (atEnd) expect(source.endsWith(current)).toBe(true);
        source = source.replace(current, () => previous);
      }
    }
    for (const [current, previous] of replacements) {
      expect(source).toContain(current);
      source = source.replaceAll(current, previous);
    }
    expect(createHash("sha256").update(source).digest("hex")).toBe(baselineHash);
  });
});
