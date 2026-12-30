import type { ReactNode } from "react";
import type {
  FeatureDemo,
  FeatureOverview,
  FeatureScreen,
} from "@/content/pages/types";
import type { Cta } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";
import { Button, Icon, NabeehFace } from "@/components/ui";
import { BrandConnections } from "../../home/story/BrandScenes";
import { NabeehHubStage } from "@/components/public/platform/NabeehHubStage";
import { FeatureRows, RowMedia } from "./HairlineBlocks";
import { FeaturePreview, FeatureSteps } from "./FeaturePreview";
import { ProjectWindow } from "./ProductScene";
import { BrandDemo } from "./BrandDemo";
import { StoryWalk, StoryDirectory } from "./FeatureStory";
import story from "./FeatureStory.module.css";
import styles from "./FeatureGuide.module.css";

export function FeatureHero({
  title,
  lead,
  cta,
  screen,
  opener,
  branded,
  sample,
  locale,
  breadcrumbs,
}: {
  title: string;
  lead?: string;
  cta?: Cta;
  screen: FeatureScreen;
  branded: boolean;
  opener?: FeatureDemo;
  sample?: FeatureOverview["example"];
  locale: Locale;
  breadcrumbs?: ReactNode;
}) {
  const demo = opener;
  const split = demo ? demo !== "projects" : screen.height / screen.width > 0.6;
  return (
    <section
      className={`${styles.hero} ${story.hero}`}
      data-opener={opener} data-branded={branded || undefined}
      aria-labelledby="feature-title"
    >
      {!branded && breadcrumbs}
      <div
        className={`mk-container ${styles.opener}`}
        data-split={split || undefined}
      >
        <div className={`mk-load ${styles.pitch}`}>
          {branded && breadcrumbs}
          <h1 className="mk-display mk-page-dir" id="feature-title">
            {title}
          </h1>
          {lead && <p>{lead}</p>}
          {cta && <Button cta={cta} locale={locale} />}
        </div>
        <div className={`mk-load ${demo ? story.demo : styles.stage}`}>
          {demo ? (
            <BrandDemo locale={locale} kind={demo} sample={sample} />
          ) : (
            <FeaturePreview locale={locale} screen={screen} />
          )}
        </div>
      </div>
    </section>
  );
}

export function FeatureSection({
  path,
  block,
  locale,
  headingId,
}: {
  path?: string;
  block: FeatureOverview;
  locale: Locale;
  headingId: string;
}) {
  const { benefits, steps, details, example } = block;
  const comparison = !block.exampleInHero && (
    <section className={styles.scenario} data-reveal>
      <div className={`mk-container ${styles.section}`}>
        <h2 className="mk-h2 mk-page-dir">
          <bdi>{example.title}</bdi>
        </h2>
        <dl className={styles.compare}>
          {example.items.map(({ title, body }, i) => (
            <div key={title}>
              <dt>
                <Icon size={19} name={i ? "check" : "history"} />
                {title}
              </dt>
              <dd className="mk-page-dir">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
  const plainList = path === "/solutions/studios" || path === "/solutions/companies";
  const illustrated = block.supportingScreen;
  const alternateIntro =
    steps.layout === "journey" || steps.layout === "explore";
  return (
    <div className={styles.guide} data-layout={steps.layout}>
      {block.exampleFirst && comparison}
      <section
        className={`mk-container ${styles.section} ${illustrated ? story.illustrated : alternateIntro ? story.outline : ""}`}
        data-reveal
        data-plain-list={plainList || undefined}
      >
        <h2 className="mk-h2">{benefits.title}</h2>
        <ul className={styles.benefits} data-nabeeh={details?.layout === "nabeehHub" || undefined}>
          {benefits.items.map(({ title, body, icon }, i) => (
            <li key={title} className="mk-page-dir">
              {details?.layout === "nabeehHub" ? (
                <div className={styles.expression}><NabeehFace boxed={false} size={150} locale={locale} label=""
                  state={(["listening", "flagging", "asking"] as const)[i]} /></div>
              ) : !plainList && <Icon name={icon} size={30} />}
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        {illustrated && (
          <div className={story.product}>
            {plainList ? (
              <ProjectWindow locale={locale} name={illustrated.name} />
            ) : illustrated.name === "mcp-connect" ? (
              <BrandConnections locale={locale} />
            ) : (
              <FeaturePreview locale={locale} screen={illustrated} />
            )}
          </div>
        )}
      </section>

      {steps.layout === "preview" ? (
        <section className={styles.workflow} data-reveal>
          <div className={`mk-container ${styles.section}`}>
            <h2 className="mk-h2" id={headingId}>
              {steps.title}
            </h2>
            <FeatureSteps
              locale={locale}
              items={steps.items}
              headingId={headingId}
            />
          </div>
        </section>
      ) : steps.layout === "journey" ||
        steps.layout === "explore" ||
        steps.layout === "gallery" ? (
        <StoryWalk
          layout={steps.layout}
          title={steps.title}
          lead={steps.lead}
          headingId={headingId}
          items={steps.items.map(({ title, body }) => ({ title, body }))}
          panels={steps.items.map((item) => (
            <RowMedia
              key={item.title}
              item={item}
              locale={locale}
              hero={false}
            />
          ))}
        />
      ) : (
        <FeatureRows
          locale={locale}
          headingId={headingId}
          block={
            steps.layout === "features"
              ? {
                  kind: "hairlineRows",
                  title: steps.title,
                  lead: steps.lead,
                  rows: steps.items,
                }
              : {
                  kind: "hairlineSteps",
                  title: steps.title,
                  lead: steps.lead,
                  steps: steps.items,
                }
          }
        />
      )}

      {details && (
        <section
          id={details.layout === "nabeehHub" ? "every-part" : undefined}
          className={`mk-container ${styles.section} ${details.layout === "accordion" ? story.accordion : ""}`}
          data-reveal
        >
          <h2 className="mk-h2">{details.title}</h2>
          {details.layout === "nabeehHub" ? (
            <NabeehHubStage
              locale={locale}
              rows={details.items.map(({ title, body }) => ({
                where: title,
                what: body,
              }))}
            />
          ) : details.layout === "directory" ? (
            <StoryDirectory items={details.items} title={details.title} />
          ) : details.layout === "accordion" ? (
            <div>
              {details.items.map(({ title, body }, index) => (
                <details
                  key={title}
                  name={`${headingId}-facts`}
                  open={index === 0}
                >
                  <summary>
                    {title}
                    <Icon name="plus" size={18} />
                  </summary>
                  <p className="mk-page-dir">{body}</p>
                </details>
              ))}
            </div>
          ) : (
            <dl className={styles.facts}>
              {details.items.map(({ title, body }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd className="mk-page-dir">{body}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      )}

      {!block.exampleFirst && comparison}
    </div>
  );
}
