import { nabeeh } from "@/content/pages/feature-guides/nabeeh";
import { PageView } from "@/components/public/pages/PageView";
import { getCopyFor } from "@/lib/i18n/dictionary";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const doc = nabeeh[lang];
  return pageMetadata({
    locale: lang,
    path: "/platform/nabeeh",
    title: doc.title,
    description: doc.description,
    ogTitle: doc.title,
  });
}

export default async function NabeehPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = await getCopyFor(lang);
  return <PageView doc={nabeeh[lang]} locale={lang} chips={copy.chips} />;
}
