import type { Locale } from "@/lib/i18n/locales";

export const zarookAssets = "/brand/demo/zarook";
export const zarookExample = {
  ar: "زاروك · مثال توضيحي",
  en: "Zarook · Illustrative example",
} satisfies Record<Locale, string>;

export const zarookColors = [
  { ground: "maroon", hex: "#4F1130", ar: "بن", en: "Coffee" },
  { ground: "orange", hex: "#FF6412", ar: "صباح", en: "Morning" },
  { ground: "green", hex: "#1F6B4A", ar: "هيل", en: "Cardamom" },
] as const;

export const zarookFoam = "#FFF3E2";
export const offPaletteSample = "#A67C52";
