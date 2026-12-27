import { nabeeh } from "@/content/pages/ar/feature-guides/nabeeh";
import { PageView } from "@/components/public/pages/PageView";
import { getCopyFor } from "@/lib/i18n/dictionary";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NabeehExperience } from "@/components/public/platform/NabeehExperience";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return pageMetadata({
    locale: lang,
    path: "/platform/nabeeh",
    title: ar
      ? nabeeh.title
      : "Nabeeh · The AI that knows your brand · Markyos",
    description: ar
      ? nabeeh.description
      : "An AI connected to every part of Markyos: it analyses the brief, drafts the strategy and guideline copy, and checks every text in your brand's voice.",
    ogTitle: ar ? nabeeh.title : "Nabeeh notices what you'd miss.",
  });
}

export default async function NabeehPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = await getCopyFor(lang);
  if (lang === "ar") {
    return <PageView doc={nabeeh} locale={lang} chips={copy.chips} />;
  }
  return <NabeehExperience locale={lang} chips={copy.chips} />;
}
