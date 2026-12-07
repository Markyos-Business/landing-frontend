import { Suspense } from "react";
import { ContactForm } from "@/components/features/contact";
import { PageHero } from "@/components/public/v5/blocks";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

/*
 * /contact, site copy v5.3 Part D Page 6. `?topic=sales|support|studios|
 * press|security|feature` preselects the form's topic (the form's hook reads
 * it); success and error are the form's own states, in the deck's words.
 * Reply times and the team addresses are placeholders in the deck, so
 * neither renders yet.
 */
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).contact;
  return v5Metadata(locale, "/contact", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).contact;
  return (
    <>
      <PageHero headline={c.hero.headline} sub={c.hero.sub} locale={locale} />
      {/* Unnamed on purpose: named, it was a second landmark repeating the hero's headline (A11Y-7). */}
      <section className="mk-section pt-0">
        <div className="mk-container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ul className="grid content-start gap-3">
            {c.topics.map((t) => (
              <li key={t.id} className="mk-card mk-card-pad">
                <p className="mk-bidi font-medium">{t.name}</p>
                {"text" in t && t.text ? <p className="mk-bidi mt-1 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{t.text}</p> : null}
              </li>
            ))}
          </ul>
          <div className="mk-card mk-card-pad">
            <Suspense>
              <ContactForm locale={locale} submitLabel={c.form.button} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
