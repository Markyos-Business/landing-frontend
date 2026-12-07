import type { SiteCopy } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";
import { BrainBlock, Faq, LastCall, LinkedCards, PageHero, PricingStrip, TextBlock } from "./blocks";
import { solutionsCopy, UI, type AudienceKey } from "./copy";

/*
 * One template for the three audience pages (site copy v5.3 Part B):
 * hero · four linked cards · "Nabeeh with you" · the page's own blocks
 * (what makes the difference, the problem, start where you are) · pricing
 * strip · three questions · last call.
 *
 * No slogan here (Part B's rule): the copy has none, and the template adds
 * none. The companies page is the deck's, which never suggests a studio is
 * needed; tests/pages.test.ts keeps it that way.
 */
export async function AudiencePage({ audience, locale, chips }: { audience: AudienceKey; locale: Locale; chips: SiteCopy["chips"] }) {
  const c = (await solutionsCopy(locale))[audience];
  const ui = UI[locale];
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} button={c.hero.button} locale={locale} />
      <LinkedCards
        id="cards-h"
        headline={c.cards.headline}
        items={c.cards.items}
        more={"more" in c.cards ? (c.cards as { more?: { label: string; href: string } }).more : undefined}
        note={"note" in c.cards ? (c.cards as { note?: string }).note : undefined}
        noteSoon={"noteSoon" in c.cards ? (c.cards as { noteSoon?: string }).noteSoon : undefined}
        locale={locale}
        chips={chips}
      />
      {c.brain ? <BrainBlock title={c.brain.title} body={c.brain.body} link={"link" in c.brain ? (c.brain as { link?: { label: string; href: string } }).link : undefined} locale={locale} /> : null}
      {c.blocks.map((b) => (
        <TextBlock
          key={b.id}
          id={`${b.id}-h`}
          headline={"headline" in b ? (b as { headline?: string }).headline : undefined}
          body={b.body}
          rows={"rows" in b ? (b as { rows?: { lead?: string; text: string; href?: string }[] }).rows : undefined}
          link={"link" in b ? (b as { link?: { label: string; href: string } }).link : undefined}
          locale={locale}
        />
      ))}
      <PricingStrip lines={c.pricing.lines} link={c.pricing.link} locale={locale} label={ui.pricing} />
      <Faq id="faq-h" title={ui.questions} items={c.faq} />
      <LastCall headline={c.lastCall.headline} button={c.lastCall.button} locale={locale} />
    </>
  );
}
