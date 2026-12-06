import { PageHero, SectionHead } from "@/components/public/v5/blocks";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

/*
 * /security, site copy v5.3 Part D Page 4. The vulnerability address is a
 * placeholder in the deck, so that line waits; the AI provider is not named.
 */
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).security;
  return v5Metadata(locale, "/security", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).security;
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      <section className="mk-section pt-0" aria-label={c.hero.headline}>
        <div className="mk-container">
          <ul className="grid gap-4 md:grid-cols-3">
            {c.promises.map((p) => (
              <li key={p.text} className="mk-card mk-card-pad mk-bidi">
                <b className="mk-h3 block">{p.lead}</b>
                <span className="mt-2 block text-[var(--text-muted)]">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mk-section" aria-labelledby="details-h">
        <div className="mk-container max-w-3xl">
          <SectionHead id="details-h" title={locale === "ar" ? "التفاصيل" : "The details"} />
          <ul className="mt-6 grid gap-3">
            {c.details.map((d) => (
              <li key={d} className="mk-page-dir border-b border-[var(--hairline)] pb-3 text-[var(--text-muted)]">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
