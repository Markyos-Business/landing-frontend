import Link from "next/link";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { localeHref } from "@/lib/i18n/href";
import { Chip, NabeehFace } from "@/components/ui";
import { Faq, PageHero, SectionHead } from "@/components/public/v5/blocks";
import { BrainMap } from "@/components/public/v5/BrainMap";
import { platformCopy, UI } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

/*
 * /platform/nabeeh, site copy v5.3 Part C Page 2: the page that sells
 * the engine. Anchors #every-part (the interactive map), #agents, #versus.
 * It never names an AI model or provider: the agents are named by their
 * job, and the copy's "runs on …" line was taken out at build time
 * (scripts/copy/build-platform.py, REWRITES).
 */
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await platformCopy(locale))["brand-brain"];
  return v5Metadata(locale, "/platform/nabeeh", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const { chips } = await getCopyFor(locale);
  const c = (await platformCopy(locale))["brand-brain"];
  const ui = UI[locale];

  return (
    <>
      <PageHero
        figure={<NabeehFace size={128} locale={locale} />}
        eyebrow={c.hero.eyebrow} headline={c.hero.headline} sub={c.hero.sub} button={c.hero.button} locale={locale}>
        <a href={c.hero.link.href} className="mk-v5-link mk-tap-block mt-4">
          {c.hero.link.label}
        </a>
      </PageHero>

      <section id="every-part" className="mk-section mk-target" aria-labelledby="every-part-h">
        <div className="mk-container">
          <SectionHead id="every-part-h" title={c.everyPart.headline} />
          <div className="mt-10">
            <BrainMap parts={c.everyPart.parts} label={c.mapLabel} columns={c.mapColumns} chips={chips} />
          </div>
          {/* Every row, for anyone who reads the page without the map. */}
          <div className="mk-table-shell mt-8 overflow-x-auto">
            <table className="mk-simple-table w-full">
              <thead>
                <tr>
                  {c.mapColumns.map((h) => (
                    <th key={h} scope="col" className="mk-bidi">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.everyPart.parts.map((p) => (
                  <tr key={p.where}>
                    <th scope="row" className="mk-bidi font-medium">
                      {p.where}
                    </th>
                    <td data-label={c.mapColumns[1]} className="mk-bidi text-[var(--text-muted)]">{p.who}</td>
                    <td data-label={c.mapColumns[2]} className="mk-bidi">
                      {"soon" in p && p.soon ? <Chip chips={chips} className="me-2" /> : null}
                      {p.text}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mk-lead mk-bidi mt-8 max-w-3xl">{c.everyPart.closing}</p>
        </div>
      </section>

      <section className="mk-section" aria-labelledby="how-h">
        <div className="mk-container">
          <SectionHead id="how-h" title={c.how.headline} />
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {c.how.steps.map((s) => (
              <li key={s.text} className="mk-card mk-card-pad mk-bidi">
                {"lead" in s ? <b className="font-medium">{s.lead}</b> : null} {s.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="agents" className="mk-section mk-target" aria-labelledby="agents-h">
        <div className="mk-container">
          <SectionHead id="agents-h" title={c.agents.headline} intro={c.agents.body} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.agents.items.map((a) => (
              <li key={a.name} className="mk-card mk-card-pad">
                <p className="mk-h3 mk-bidi">{a.name}</p>
                <p className="mk-bidi mt-2 text-[var(--text-muted)]">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mk-section" aria-labelledby="new-existing-h">
        <div className="mk-container">
          <SectionHead id="new-existing-h" title={c.newExisting.headline} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {c.newExisting.rows.map((r) => (
              <li key={r.text} className="mk-card mk-card-pad mk-bidi">
                {"lead" in r ? <b className="font-medium">{r.lead}</b> : null} {r.text}
              </li>
            ))}
          </ul>
          <figure className="mk-v5-example mt-6">
            <figcaption className="mk-v5-eyebrow mk-bidi">{c.newExisting.exampleLabel}</figcaption>
            <p className="mk-bidi mt-2">{c.newExisting.example}</p>
          </figure>
        </div>
      </section>

      <section id="versus" className="mk-section mk-target" aria-labelledby="versus-h">
        <div className="mk-container">
          <SectionHead id="versus-h" title={c.versus.headline} />
          <div className="mk-table-shell mt-8 overflow-x-auto">
            <table className="mk-simple-table w-full">
              <thead>
                <tr>
                  {c.versus.columns.map((h) => (
                    <th key={h} scope="col" className="mk-bidi">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.versus.rows.map(([general, brain]) => (
                  <tr key={general}>
                    <td data-label={c.versus.columns[0]} className="mk-bidi text-[var(--text-muted)]">{general}</td>
                    <td data-label={c.versus.columns[1]} className="mk-bidi font-medium">{brain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Opens with Latin names in Arabic: the page's direction, not the first letter's. */}
          <p className="mk-page-dir mt-6 max-w-3xl text-[var(--text-muted)]">{c.versus.closing}</p>
        </div>
      </section>

      <section className="mk-section" aria-labelledby="promises-h">
        <div className="mk-container">
          <SectionHead id="promises-h" title={ui.promises} />
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.promises.map((p) => (
              <li key={p} className="mk-card mk-card-pad mk-bidi font-medium">
                {p}
              </li>
            ))}
          </ul>
          <p className="mk-bidi mt-8 max-w-3xl">
            {c.limits.text}{" "}
            <Link href={localeHref(locale, c.limits.link.href)} className="mk-v5-link">
              {c.limits.link.label}
            </Link>
          </p>
        </div>
      </section>

      <Faq id="faq-h" title={ui.questions} items={c.faq} />

      <section className="mk-section pt-0 text-center" aria-label={c.hero.button.label}>
        <Link href={localeHref(locale, c.hero.button.href)} prefetch={false} className="mk-btn mk-solid">
          <span className="mk-bidi">{c.hero.button.label}</span>
        </Link>
      </section>
    </>
  );
}
