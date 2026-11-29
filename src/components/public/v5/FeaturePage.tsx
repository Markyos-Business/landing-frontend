import Link from "next/link";
import type { SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Chip, Icon } from "@/components/ui";
import { SignupForm } from "@/components/features/waitlist";
import { BrainBlock, PageHero, SectionHead } from "./blocks";
import { platformCopy, UI, type FeatureSlug } from "./copy";

/*
 * One template for the thirteen feature pages (site copy v5.3 Part C):
 * hero (headline, sub, button) · how it works (three steps) · what's inside
 * (up to five) · the plans line · "Brand Brain here" · the hero's button
 * again at the bottom.
 *
 * Moodboards is not live: the hero carries the Coming soon chip and its
 * button is a "Tell me when it's ready" signup (#notify), on the
 * `moodboards` list. Handoff adds the partner reward (#reward) and anchors
 * its steps (#how), as the deck asks.
 */
export function FeaturePage({ slug, locale, chips }: { slug: FeatureSlug; locale: Locale; chips: SiteCopy["chips"] }) {
  const c = platformCopy(locale).features[slug] as {
    hero: { headline: string; sub: string; button: { label: string; href: string }; soon?: boolean };
    steps?: string[];
    inside?: { text: string; soon?: boolean }[];
    plans?: string;
    brain: { title: string; body: string; soon?: boolean; link: { label: string; href: string } };
    reward?: { headline: string; body: string; rows: string[] };
  };
  const ui = UI[locale];
  const notify = c.hero.soon;

  const ask = notify ? (
    <div id="notify" className="mk-target mt-8 w-full max-w-md">
      <SignupForm topic="moodboards" locale={locale} placeholder={ui.email} submit={c.hero.button.label} />
    </div>
  ) : null;

  return (
    <>
      <PageHero
        headline={c.hero.headline}
        sub={c.hero.sub}
        button={notify ? undefined : c.hero.button}
        locale={locale}
        chip={notify ? <Chip chips={chips} /> : undefined}
      >
        {ask}
      </PageHero>

      {c.steps?.length ? (
        <section id="how" className="mk-section mk-target" aria-labelledby="how-h">
          <div className="mk-container">
            <SectionHead id="how-h" title={ui.how} />
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {c.steps.map((step, i) => (
                <li key={step} className="mk-card mk-card-pad">
                  <span className="mk-v5-step tabular-nums" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="mk-bidi mt-3">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {c.inside?.length ? (
        <section className="mk-section" aria-labelledby="inside-h">
          <div className="mk-container">
            <SectionHead id="inside-h" title={ui.inside} />
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {c.inside.map((item) => (
                <li key={item.text} className="mk-card mk-card-pad mk-bidi flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 flex-none text-[var(--accent)]" />
                  <span>
                    {item.soon ? <Chip chips={chips} className="me-2" /> : null}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
            {c.plans ? (
              <p className="mk-bidi mt-6 max-w-3xl">
                <span className="text-[var(--text-muted)]">{ui.plans}: </span>
                {c.plans}{" "}
                <Link href={localeHref(locale, "/pricing")} className="mk-v5-link">
                  {ui.pricing}
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {c.reward ? (
        <section id="reward" className="mk-section mk-target" aria-labelledby="reward-h">
          <div className="mk-container">
            <SectionHead id="reward-h" title={c.reward.headline} intro={c.reward.body} />
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {c.reward.rows.map((r) => (
                <li key={r} className="mk-card mk-card-pad mk-bidi font-medium">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <BrainBlock
        title={c.brain.title}
        body={c.brain.body}
        link={c.brain.link}
        locale={locale}
        chip={c.brain.soon ? <Chip chips={chips} /> : undefined}
      />

      {/* The hero's button, repeated at the bottom. */}
      <section className="mk-section text-center" aria-label={c.hero.button.label}>
        <div className="mk-container flex flex-col items-center">
          {notify ? (
            <Link href="#notify" className="mk-btn mk-solid">
              <span className="mk-bidi">{c.hero.button.label}</span>
            </Link>
          ) : (
            <Link href={localeHref(locale, c.hero.button.href)} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{c.hero.button.label}</span>
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
