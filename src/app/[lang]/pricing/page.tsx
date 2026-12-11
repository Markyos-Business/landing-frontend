import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { buildPricingV52 } from "@/content/current-pricing";
import { getPlans } from "@/lib/billing/plans";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/seo";
import { PricingExperience } from "@/components/public/pricing/PricingExperience";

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
    path: "/pricing",
    title: ar ? "الأسعار والباقات · ماركيوس" : "Pricing and Plans · Markyos",
    description: ar
      ? "ابدأ مجاناً، وجرّب أي باقة مدفوعة 14 يوماً دون بطاقة. باقة واحدة لكل طريقة عمل، وكل حدودها أمامك."
      : "Start free, and try any paid plan for 14 days with no card. One plan for each way of working, every limit in plain sight.",
    ogTitle: ar ? "ابدأ مجاناً. ادفع حين يبدأ العمل." : "Start free. Pay when it's working.",
  });
}

export default async function PricingPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const plans = await getPlans();
  const model = buildPricingV52(lang, plans);

  return (
    <Suspense>
      <PricingExperience model={model} locale={lang} />
    </Suspense>
  );
}
