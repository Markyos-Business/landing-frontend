import { LastCall, PageHero, SectionHead } from "@/components/public/v5/blocks";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// /about, site copy v5.3 Part D Page 5. The second partner's row waits for a name.
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).about;
  return v5Metadata(locale, "/about", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).about;
  return (
    <>
      <PageHero headline={c.hero.headline} locale={locale} />
      <section className="mk-section pt-0" aria-label={c.story.signature}>
        <div className="mk-container max-w-3xl">
          <blockquote className="mk-v5-example">
            <p className="mk-lead mk-bidi">{c.story.text}</p>
            <footer className="mk-bidi mt-4 text-[var(--text-muted)]">{c.story.signature}</footer>
          </blockquote>
        </div>
      </section>
      <section className="mk-section" aria-labelledby="beliefs-h">
        <div className="mk-container">
          <SectionHead id="beliefs-h" title={c.beliefs.headline} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            {c.beliefs.items.map((b) => (
              <li key={b} className="mk-card mk-card-pad mk-bidi font-medium">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mk-section pt-0" aria-label={c.team[0]?.lead}>
        <div className="mk-container">
          <ul className="grid gap-3 md:grid-cols-2">
            {c.team.map((m) => (
              <li key={m.text} className="mk-card mk-card-pad mk-bidi">
                {"lead" in m ? <b className="font-medium">{m.lead}</b> : null} {m.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <LastCall headline={c.lastCall.headline} button={c.lastCall.button} locale={locale} />
    </>
  );
}
