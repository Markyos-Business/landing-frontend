import { SignupForm } from "@/components/features/waitlist";
import { LinkedCards, PageHero } from "@/components/public/v5/blocks";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// /resources, site copy v5.3 Part E Page 1: five doors and the monthly letter.
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).resources;
  return v5Metadata(locale, "/resources", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).resources;
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      <LinkedCards id="resources-h" items={c.sections} locale={locale} />
      <section className="mk-section pt-0" aria-labelledby="newsletter-h">
        <div className="mk-container">
          <div className="mk-plan-strip flex-col items-start">
            <h2 id="newsletter-h" className="mk-h3 mk-bidi">
              {c.newsletter.headline}
            </h2>
            <div className="w-full max-w-md">
              <SignupForm topic="newsletter" locale={locale} placeholder={c.newsletter.input} submit={c.newsletter.button} note={c.newsletter.under} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
