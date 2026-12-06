import Link from "next/link";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { localeHref } from "@/lib/i18n/href";
import { Chip } from "@/components/ui";
import { PageHero } from "@/components/public/v5/blocks";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// /roadmap, site copy v5.3 Part D Page 2. No dates: built, and coming soon (chipped).
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).roadmap;
  return v5Metadata(locale, "/roadmap", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const { chips } = await getCopyFor(locale);
  const c = (await companyCopy(locale)).roadmap;
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      <section className="mk-section pt-0" aria-label={c.hero.headline}>
        <div className="mk-container grid gap-6 lg:grid-cols-2">
          {c.columns.map((col) => (
            <div key={col.title} className="mk-card mk-card-pad">
              <h2 className="mk-h3 mk-bidi flex items-center gap-2">
                {col.title}
                {col.soon ? <Chip chips={chips} /> : null}
              </h2>
              <ul className="mt-4 grid gap-2">
                {col.items.map((item) => (
                  <li key={item} className="mk-bidi flex items-center gap-2 text-[var(--text-muted)]">
                    {item}
                    {col.soon ? <Chip chips={chips} /> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="mk-section pt-0" aria-label={c.wontBuild.link.label}>
        <div className="mk-container">
          <p className="mk-lead mk-bidi max-w-3xl">{c.wontBuild.text}</p>
          <Link href={localeHref(locale, c.wontBuild.link.href)} className="mk-v5-link mt-4 inline-block">
            {c.wontBuild.link.label}
          </Link>
        </div>
      </section>
    </>
  );
}
