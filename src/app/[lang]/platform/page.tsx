import Link from "next/link";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { localeHref } from "@/lib/i18n/href";
import { Chip } from "@/components/ui";
import { BrainBlock, PageHero, SectionHead } from "@/components/public/v5/blocks";
import { platformCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

/*
 * /platform, site copy v5.3 Part C Page 1: Create · Deliver · Run, every
 * feature a link, Nabeeh block above the columns and a small
 * "Nabeeh" tag on each feature it works in (the deck's DESIGN note).
 */
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await platformCopy(locale)).hub;
  return v5Metadata(locale, "/platform", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const { chips } = await getCopyFor(locale);
  const c = (await platformCopy(locale)).hub;
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      <BrainBlock title={c.brain.title} body={c.brain.body} link={c.brain.link} locale={locale} />
      <section className="mk-section pt-0" aria-label={c.hero.headline}>
        <div className="mk-container grid gap-8 lg:grid-cols-3">
          {c.columns.map((col) => (
            <div key={col.title}>
              <h2 className="mk-h3 mk-bidi">{col.title}</h2>
              <ul className="mt-4 grid gap-3">
                {col.items.map((f) => (
                  <li key={f.href}>
                    <Link href={localeHref(locale, f.href)} className="mk-card mk-card-pad mk-v5-linkcard block">
                      <span className="mk-bidi flex flex-wrap items-center gap-2 font-medium">
                        {f.title}
                        {"soon" in f && f.soon ? <Chip chips={chips} /> : null}
                        {"brain" in f && f.brain ? <span className="mk-v5-braintag mk-bidi">{c.brainTag}</span> : null}
                      </span>
                      <span className="mk-bidi mt-1 block text-[length:var(--fs-ui)] text-[var(--text-muted)]">{f.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="mk-section" aria-labelledby="principles-h">
        <div className="mk-container">
          <SectionHead id="principles-h" title={c.principles.headline} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {c.principles.items.map((p) => (
              <li key={p} className="mk-card mk-card-pad mk-bidi font-medium">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mk-section text-center" aria-label={c.lastCall[0].label}>
        <div className="mk-v5-buttons">
          {c.lastCall.map((b) => (
            <Link key={b.href} href={localeHref(locale, b.href)} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{b.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
