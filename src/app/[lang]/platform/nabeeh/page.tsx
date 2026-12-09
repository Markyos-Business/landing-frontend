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
      ? "نبيه · الذكاء الاصطناعي الذي يعرف علامتك"
      : "Nabeeh · The AI That Knows Your Brand",
    description: ar
      ? "نبيه هو الذكاء الاصطناعي داخل ماركيوس: مرشد صبور يحلّل الاستبيان، ويكتب الاستراتيجية ونصوص الدليل، ويراجع كل نص بصوت علامتك، باللغتين."
      : "Nabeeh is the AI inside Markyos: a patient mentor that analyses the brief, drafts the strategy and the guideline copy, and checks every text in your brand's voice, in both languages.",
    ogTitle: ar ? "نبيه يلاحظ ما يفوتك." : "Nabeeh notices what you'd miss.",
  });
}

export default async function NabeehPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <NabeehExperience locale={lang} />;
}
