import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { isLocale, LOCALES } from "@/lib/i18n/locales";
import { JsonLd } from "@/components/public/seo/JsonLd";
import { pageMetadata, pageUrl } from "@/lib/seo";
import { teaserCards } from "@/components/public/pricing/data";
import { homeCopy, SAMPLE_HUB_URL } from "@/components/public/home-v5/data";
import { Hero } from "@/components/public/home-v5/Hero";
import { OneHome } from "@/components/public/home-v5/OneHome";
import {
  Bilingual,
  BrandBrain,
  Comparison,
  LastCall,
  NotReplaced,
  Pricing,
  Problem,
  Questions,
  ThreeWays,
} from "@/components/public/home-v5/Sections";

/*
 * The homepage, site copy v5.3 §2: eleven sections, in order.
 *
 *   1 Hero (§2.2, built to the §3 spec)   7 What it doesn't replace
 *   2 Problem: brands drift               8 Built in both languages
 *   3 One home (pinned story)             9 Pricing (figures: plans.json)
 *   4 Nabeeh, the engine            10 Questions
 *   5 Three ways in                      11 Last call
 *   6 Comparison
 *
 * The proof slot under the hero is hidden until real beta names come with
 * written permission (§2.2 PLACEHOLDER), so nothing renders there.
 */

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { meta } = (await homeCopy(lang));
  return pageMetadata({
    locale: lang,
    path: "",
    title: meta.title,
    description: meta.description,
    ogTitle: meta.shareTitle,
    available: LOCALES,
  });
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang;
  const copy = (await homeCopy(locale));
  const { chips } = await getCopyFor(locale);

  const homeUrl = pageUrl(locale, "");
  const graph = [
    {
      "@type": "Organization",
      "@id": `${pageUrl("ar", "")}#organization`,
      name: "Markyos",
      url: pageUrl("ar", ""),
      logo: `${pageUrl("ar", "")}/brand/markyos-mark.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: locale === "ar" ? "ماركيوس" : "Markyos",
      url: homeUrl,
      inLanguage: locale,
      publisher: { "@id": `${pageUrl("ar", "")}#organization` },
    },
  ];
  const cards = { cardOne: copy.hero.cardOne, cardTwo: copy.hero.cardTwo };

  return (
    <>
      <JsonLd graph={graph} />
      {/* Framer Motion writes each entrance's first frame inline. Without
          JavaScript that frame would be the page, so it is undone here. */}
      <noscript>
        <style>{"[data-enter]{opacity:1!important;transform:none!important;filter:none!important}"}</style>
      </noscript>

      {/* 1 */} <Hero copy={copy.hero} locale={locale} sampleHref={SAMPLE_HUB_URL} />
      {/* 2 */} <Problem copy={copy.problem} />
      {/* 3 */} <OneHome copy={copy.oneHome as Parameters<typeof OneHome>[0]["copy"]} cards={cards} locale={locale} />
      {/* 4 */} <BrandBrain copy={copy.brandBrain} locale={locale} />
      {/* 5 */} <ThreeWays copy={copy.threeWays} locale={locale} />
      {/* 6 */} <Comparison copy={copy.comparison} chips={chips} locale={locale} />
      {/* 7 */} <NotReplaced copy={copy.notReplaced} />
      {/* 8 */} <Bilingual copy={copy.bilingual} locale={locale} />
      {/* 9 */} <Pricing copy={copy.pricing} cards={(await teaserCards(locale))} locale={locale} />
      {/* 10 */} <Questions copy={copy.faq} locale={locale} />
      {/* 11 */}
      <LastCall copy={copy.lastCall} buttons={{ studio: copy.hero.studio, company: copy.hero.company }} locale={locale} />
    </>
  );
}
