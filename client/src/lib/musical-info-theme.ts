import type { CSSProperties } from "react";
import { getActiveMusicals, FEATURED_MUSICAL_IDS } from "./data";
import { getMusicalVisualTheme, getMusicalVisualThemeForeground } from "./musical-visual-theme";

const topIds: ReadonlySet<string> = new Set(FEATURED_MUSICAL_IDS);
const activeIds: ReadonlySet<string> = new Set(getActiveMusicals().map(show => show.id));

type InfoTheme = { color: string; deep: string; foreground: "#FFFFFF" | "#111111" };
type InfoStyle = CSSProperties & {
  "--musical-color": string;
  "--musical-color-deep": string;
  "--musical-foreground": string;
};

const channels = (hex: string) => [1, 3, 5].map(offset => Number.parseInt(hex.slice(offset, offset + 2), 16));
const hex = (rgb: number[]) => "#" + rgb.map(value => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase();

function whiteContrast(rgb: number[]): number {
  const linear = rgb.map(channel => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722 + 0.05);
}

/** Nur Fakten/FAQ: vorhandene Farbfamilie kräftiger, ohne globale Show- oder Herofarben zu ändern. */
export function getMusicalInfoTheme(id: string): InfoTheme | undefined {
  if (!activeIds.has(id) || topIds.has(id)) return undefined;

  // TINA: sattes dunkleres Goldgelb für ausdrücklich gewünschte weiße Schrift.
  if (id === "tina-das-musical") {
    return { color: "#9C6800", deep: "#8F5C00", foreground: "#FFFFFF" };
  }
  // Salon Rosie: ausdrücklich weiße Info-/FAQ-Schrift auf kräftigem dunklerem Orange.
  if (id === "salon-rosie") {
    return { color: "#C04F00", deep: "#AD4700", foreground: "#FFFFFF" };
  }
  const source = getMusicalVisualTheme(id).color;
  const rgb = channels(source);
  const min = Math.min(...rgb);
  const range = Math.max(...rgb) - min;
  if (range === 0) return undefined;
  const vivid = rgb.map(value => Math.round((value - min) / range * 255));
  const foreground = getMusicalVisualThemeForeground(id);

  if (foreground === "#FFFFFF") {
    // Weiß auf Blau, Violett und Rot: maximal kräftig bei mindestens 4,5:1.
    let factor = 1;
    let surface = vivid;
    while (whiteContrast(surface) < 4.5 && factor > 0) {
      factor = Math.max(0, factor - 0.01);
      surface = vivid.map(value => Math.round(value * factor));
    }
    return { color: hex(surface), deep: hex(surface.map(value => value * 0.9)), foreground };
  }

  // Helle Gelb-/Orange-/Türkistöne: dunkle Schrift und hellere statt schmutzig dunkle Felder.
  return { color: hex(vivid), deep: hex(vivid.map(value => value * 0.82 + 255 * 0.18)), foreground };
}

export function getMusicalInfoThemeStyle(id?: string): InfoStyle | undefined {
  const theme = id ? getMusicalInfoTheme(id) : undefined;
  return theme ? {
    "--musical-color": theme.color,
    "--musical-color-deep": theme.deep,
    "--musical-foreground": theme.foreground,
  } : undefined;
}
