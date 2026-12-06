import { LastCall, PageHero, SectionHead } from "@/components/public/v5/blocks";
import { platformCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// /platform/arabic, site copy v5.3 Part C Page 3. "English today" is on the English site only.
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await platformCopy(locale)).arabic;
  return v5Metadata(locale, "/platform/arabic", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await platformCopy(locale)).arabic as Awaited<ReturnType<typeof platformCopy>>["arabic"] & { englishToday?: string };
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} button={c.hero.button} locale={locale} />
      <section className="mk-section" aria-labelledby="proofs-h">
        <div className="mk-container">
          <SectionHead id="proofs-h" title={c.proofs.headline} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.proofs.items.map((p) => (
              <li key={p.text + ("lead" in p ? p.lead : "")} className="mk-card mk-card-pad mk-bidi">
                {"lead" in p ? <b className="font-medium">{p.lead}</b> : null} {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {locale === "en" && c.englishToday ? (
        <section className="mk-section pt-0" aria-label="English today">
          <div className="mk-container">
            <p className="mk-lead max-w-3xl">{c.englishToday}</p>
          </div>
        </section>
      ) : null}
      <LastCall headline={c.lastCall.headline} button={c.lastCall.button} locale={locale} />
    </>
  );
}
