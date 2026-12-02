import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, LOCALES, type Locale } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/seo";

/** The shared bits of every v5 route: both editions, and metadata from the copy. */
export type LangProps = { params: Promise<{ lang: string }> };

export const staticLangs = () => LOCALES.map((lang) => ({ lang }));

export async function langOf(params: LangProps["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export function v5Metadata(locale: Locale, path: string, meta: { title: string; description: string }, ogTitle?: string): Metadata {
  return pageMetadata({ locale, path, title: meta.title, description: meta.description, ogTitle: ogTitle ?? meta.title, available: LOCALES });
}
