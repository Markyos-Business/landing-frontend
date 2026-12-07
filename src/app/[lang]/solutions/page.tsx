import { LinkedCards, PageHero } from "@/components/public/v5/blocks";
import { solutionsCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// Site copy v5.3 Part B Page 1: the hub sends people to their page.
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await solutionsCopy(locale)).hub;
  return v5Metadata(locale, "/solutions", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await solutionsCopy(locale)).hub;
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      <LinkedCards id="doors-h" items={c.cards.items} locale={locale} />
      <section className="mk-section pt-0" aria-label={c.notSure.slice(0, 24)}>
        <div className="mk-container">
          <p className="mk-lead mk-bidi max-w-3xl">{c.notSure}</p>
        </div>
      </section>
    </>
  );
}
