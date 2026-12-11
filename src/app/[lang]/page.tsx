import { getLocale } from "@/lib/i18n/dictionary";
import { HOME } from "@/content/home";
import { teaserPlans } from "@/content/current-pricing";
import { getPlans } from "@/lib/billing/plans";
import { JsonLd } from "@/components/public/seo/JsonLd";
import { pageUrl } from "@/lib/seo";
import { StoryHero } from "@/components/public/home/story/StoryHero";
import { StoryWho } from "@/components/public/home/story/StoryWho";
import { StoryDiscover } from "@/components/public/home/story/StoryDiscover";
import { StoryBuild } from "@/components/public/home/story/StoryBuild";
import { StoryNabeeh } from "@/components/public/home/story/StoryNabeeh";
import { StoryPricing } from "@/components/public/home/story/StoryPricing";
import { StoryFaq, StoryFinal } from "@/components/public/home/story/StoryEnd";

/*
 * The homepage: copy v6 (9 Dec 2026), in direction A of the design reference.
 *
 * Seven sections and the short questions, in the v6 order: the hero with the
 * platform tilted under it, who it is for, discover and think, build and
 * deliver, Nabeeh, pricing, then the questions and the last call. The words
 * live in content/home.ts, both editions in one typed object; the sections in
 * src/components/public/home/story/; the styles in
 * tailwind/components/home-story.js.
 *
 * The questions sit before the last call so the page still ends on its
 * sharpest line, «ابنِ الهوية. سلّمها. وأبقِها حيّة.».
 */

export default async function HomePage() {
  const locale = await getLocale();
  const copy = HOME[locale];
  // The pricing cards' figures are the backend's; see src/lib/billing/plans.ts.
  const cards = teaserPlans(locale, await getPlans());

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
      <StoryHero copy={copy.hero} locale={locale} />
      <StoryWho copy={copy.who} locale={locale} />
      <StoryDiscover copy={copy.discover} />
      <StoryBuild copy={copy.build} />
      <StoryNabeeh copy={copy.nabeeh} locale={locale} />
      <StoryPricing copy={copy.pricing} cards={cards} locale={locale} />
      <StoryFaq copy={copy.faq} />
      <StoryFinal copy={copy.final} locale={locale} />
    </>
  );
}
