import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";

export function StoryDiscover({ copy, locale }: { copy: HomeCopy["discover"]; locale: Locale }) {
  return (
    <section className="mk-hs-section">
      <div className="mk-container">
        <div className="max-w-[44rem]">
          <StoryEyebrow tone="violet">{copy.eyebrow}</StoryEyebrow>
          <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          <StoryLead strong={copy.lineStrong} rest={copy.line} className="mt-5" />
          <Button className="mt-5" cta={copy.workflowCard.link} locale={locale} variant="solid" />
        </div>

        <div className="mk-hs-timeline-wrap" aria-hidden="true">
          <div className="mk-hs-timeline">

            <div className="mk-hs-bars">
              {copy.timeline.bars.map((bar, i) => (
                <span key={bar} className="mk-hs-bar" data-bar={i + 1}>
                  {bar}
                </span>
              ))}
              <span className="mk-hs-today" />
            </div>
          </div>
        </div>

        <div className="mk-hs-pair">
          <article className="mk-hs-card mk-spot mk-hs-pair-card flex flex-col">
            <h3 className="mk-hs-card-title mk-bidi">{copy.workflowCard.title}</h3>
            <p className="mk-hs-card-body mk-page-dir">{copy.workflowCard.body}</p>
            <ol className="mt-6 rounded-xl bg-white/5 p-4">
              {(locale === "ar" ? ["نخلة · مراجعة الموجز", "بيت السدو · اختيار الخطوط", "مدار · اعتماد الدليل"] : ["Nakhla · Brief review", "Bait Al Sadu · Type selection", "Madar · Guide approval"]).map((bar,i)=><li key={i} className="flex gap-4 py-2"><b>{i+1}</b>{bar}</li>)}
            </ol>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <Button cta={copy.link} locale={locale} variant="solid" size="sm" />
              <Button cta={copy.secondaryLink} locale={locale} variant="outline" size="sm" />
            </div>
          </article>

          <article className="mk-hs-card mk-spot mk-hs-pair-card flex flex-col">
            <h3 className="mk-hs-card-title mk-bidi">{copy.bilingualCard.title}</h3>
            <p className="mk-hs-card-body mk-page-dir">{copy.bilingualCard.body}</p>
            <div className="mk-hs-inset mk-hs-cells" aria-hidden="true">
              {copy.bilingualCard.cells.map((cell) => (
                <div key={cell.label} className="contents">
                  <div className="mk-hs-cell" dir="rtl" lang="ar">
                    <span>{cell.label}</span>
                    <b>{cell.value}</b>
                  </div>
                  <div className="mk-hs-cell" dir="ltr" lang="en">
                    <span>{cell.latin}</span>
                    <b>{cell.latinValue}</b>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4">
              <Button cta={copy.bilingualCard.link} locale={locale} variant="outline" size="sm" />
            </div>
          </article>
        </div>

        <FeatureRow items={copy.features} />
      </div>
    </section>
  );
}
