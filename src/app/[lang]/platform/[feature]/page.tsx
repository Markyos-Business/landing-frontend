import { notFound } from "next/navigation";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { FeaturePage } from "@/components/public/v5/FeaturePage";
import { FEATURE_SLUGS, platformCopy, type FeatureSlug } from "@/components/public/v5/copy";
import { v5Metadata } from "@/components/public/v5/route";

// The thirteen feature pages of site copy v5.3 Part C, on one template.
type Props = { params: Promise<{ lang: string; feature: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => FEATURE_SLUGS.map((feature) => ({ lang, feature })));
}

async function resolve(params: Props["params"]) {
  const { lang, feature } = await params;
  if (!isLocale(lang) || !FEATURE_SLUGS.includes(feature as FeatureSlug)) notFound();
  return { locale: lang, slug: feature as FeatureSlug };
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await resolve(params);
  const c = (await platformCopy(locale)).features[slug];
  return v5Metadata(locale, `/platform/${slug}`, c.meta, c.hero.headline);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await resolve(params);
  const { chips } = await getCopyFor(locale);
  return <FeaturePage slug={slug} locale={locale} chips={chips} />;
}
