import type { Locale } from "@/lib/i18n/locales";

export type Translate = (ar: string, en: string) => string;
export function localize(locale: Locale): Translate {
  return (ar, en) => (locale === "ar" ? ar : en);
}
