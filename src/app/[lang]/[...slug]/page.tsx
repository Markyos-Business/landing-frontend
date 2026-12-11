import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, ALL_PATHS, localesFor } from "@/lib/pages/registry";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { brandTitle, pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/public/pages/PageView";
import { getPlans } from "@/lib/billing/plans";
import { fillPrices, hasPriceTokens } from "@/lib/pages/live-prices";
import { NotTranslated } from "@/components/public/pages/NotTranslated";

/*
 * Every page in the registry, from one route.
 *
 * ── Why a catch-all and not twenty-seven files ─────────────────────────────
 *
 * Twenty-seven route files, each fifteen lines of identical boilerplate
 * around a different slug, is twenty-seven chances for one of them to forget
 * its canonical tag or its noindex. Here there is one, the registry is the
 * only list, and a page cannot exist without its metadata being built the
 * same way as every other page's.
 *
 * Next resolves static segments before a catch-all, so the routes that are
 * *not* data-driven — `/`, `/blog`, `/blog/[slug]`, `/guides`, `/help` — keep
 * their own files and win against this one. Nothing had to be rearranged for
 * that; it is how the router already works.
 *
 * `dynamicParams: false`: anything outside the registry is a 404 at routing,
 * answered by the bilingual src/app/global-not-found.tsx. It was briefly
 * `true` (25 Nov 2026) to render a single-language 404 here, but then the
 * router's prefetch of a rewritten Arabic page (/solutions/companies → /ar/…)
 * looped thousands of times a second whenever revalidation failed, which hung
 * check:pages and check:motion in CI. A bilingual 404 is the better trade.
 */

export const dynamicParams = false;

export async function generateStaticParams() {
  const params: { lang: string; slug: string[] }[] = [];
  for (const lang of LOCALES) {
    for (const path of ALL_PATHS) {
      params.push({ lang, slug: path.replace(/^\//, "").split("/") });
    }
  }
  return params;
}

type Props = { params: Promise<{ lang: string; slug: string[] }> };

async function resolve(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const path = `/${slug.join("/")}`;
  /*
   * The Arabic edition decides whether the path is real; the locale's own
   * edition is what renders. A path with no Arabic page is a 404 in every
   * language, and a path with no *English* page is a notice, not a 404 —
   * see the registry's header for why.
   */
  const canonical = await getPage(path);
  if (!canonical) notFound();
  const doc = (await getPage(path, lang)) ?? canonical;
  return { locale: lang, doc, path };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc, path } = await resolve(params);
  const available = localesFor(path);
  const translated = available.includes(locale);

  return pageMetadata({
    locale,
    path: doc.path,
    title: translated ? doc.title : brandTitle(locale, doc.shortTitle ?? doc.title),
    description: doc.description,
    ogTitle: doc.shortTitle ?? doc.title,
    available,
    // An untranslated edition is a notice, not a page. It must never be
    // indexed, or a crawler is told the English page exists and is thin.
    noindex: doc.noindex || !translated,
  });
}

export default async function RegistryPage({ params }: Props) {
  const { locale, doc, path } = await resolve(params);

  if (!localesFor(path).includes(locale)) {
    return <NotTranslated locale={locale} path={doc.path} name={doc.shortTitle ?? doc.title} />;
  }

  const copy = await getCopyFor(locale);
  // Prices in the copy are tokens, filled from /billing/plans/ (live-prices.ts).
  const page = hasPriceTokens(doc) ? fillPrices(doc, await getPlans(), locale) : doc;
  return <PageView doc={page} locale={locale} chips={copy.chips} />;
}
