import { Suspense } from "react";
import { getLocale } from "@/lib/i18n/dictionary";
import { HOME } from "@/content/home";
import { launchOfferLine, teaserPlans } from "@/content/current-pricing";
import { getPlans } from "@/lib/billing/plans";
import { JsonLd } from "@/components/public/seo/JsonLd";
import { pageUrl } from "@/lib/seo";
import { HomeIntro } from "@/components/public/intro/HomeIntro";
import { StoryHero } from "@/components/public/home/story/StoryHero";
import { StoryWho } from "@/components/public/home/story/StoryWho";
import { StoryDiscover } from "@/components/public/home/story/StoryDiscover";
import { StoryBuild } from "@/components/public/home/story/StoryBuild";
import { StoryNabeeh } from "@/components/public/home/story/StoryNabeeh";
import { StoryMcp } from "@/components/public/home/story/StoryMcp";
import { StoryPricing } from "@/components/public/home/story/StoryPricing";
import { StoryResources } from "@/components/public/home/story/StoryResources";
import { StoryFaq, StoryFinal, StoryFounder } from "@/components/public/home/story/StoryEnd";

export async function generateMetadata() {
  const locale = await getLocale();
  // Arabic inherits the homepage metadata from the locale layout.
  return locale === "ar" ? {} : { title: { absolute: "Markyos · AI Brand Management in Arabic and English" } };
}

export default async function HomePage() {
  const locale = await getLocale();
  const copy = HOME[locale];
  // The pricing cards' figures are the backend's; see src/lib/billing/plans.ts.
  const plans = await getPlans();
  const cards = teaserPlans(locale, plans);
  const offer = plans?.launchOffer;
  const offerLine = offer ? launchOfferLine(locale, offer.percentOff, offer.months) : undefined;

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

  return (
    <>
      <JsonLd graph={graph} />
      <HomeIntro locale={locale} />
      <StoryHero copy={copy.hero} locale={locale} />
      {/* Order, pre-launch pass (19 Dec 2026): problem, then Nabeeh answering
          it, then the project workflow, the assets, and the same brand
          reaching other AI tools over MCP. */}
      <StoryWho copy={copy.who} locale={locale} />
      <StoryNabeeh copy={copy.nabeeh} locale={locale} />
      <StoryDiscover copy={copy.discover} locale={locale} />
      <StoryBuild copy={copy.build} locale={locale} />
      <StoryMcp copy={copy.nabeeh.mcpCard} locale={locale} />
      <StoryPricing copy={copy.pricing} cards={cards} offerLine={offerLine} locale={locale} />
      <StoryFounder copy={copy.founder} />
      <Suspense fallback={null}>
        <StoryResources locale={locale} />
      </Suspense>
      <StoryFaq copy={copy.faq} />
      <StoryFinal copy={copy.final} locale={locale} />
    </>
  );
}
