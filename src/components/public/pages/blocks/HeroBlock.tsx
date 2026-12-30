import { HomeLines } from "../../home/story/HomeLines";
import type { ReactNode } from "react";
import { NabeehHeroChat } from "@/components/public/platform/NabeehHeroChat";
import { FeatureHero } from "./FeatureGuide";
import type { PageBlock } from "@/content/pages/types";
import { Chip, Eyebrow, Glow } from "@/components/ui";
import { MOCKS } from "@/components/public/mock/registry";
import { T, Buttons, AccentedTitle, Note, type Ctx } from "./shared";

/* ── hero ─────────────────────────────────────────────────────────────────── */

export function HeroBlock({
  block,
  ctx,
  headingId,
  breadcrumbs,
}: {
  breadcrumbs?: ReactNode;
  block: Extract<PageBlock, { kind: "hero" }>;
  ctx: Ctx;
  headingId: string;
}) {
  if (block.screen) {
    return (
      <FeatureHero
        branded={["/platform", "/solutions/companies", "/solutions/studios", "/solutions/freelancers"].includes(ctx.path ?? "")}
        title={block.title}
        lead={block.lead}
        cta={block.buttons?.[0]}
        screen={block.screen}
        opener={block.opener}
        sample={block.sample}
        locale={ctx.locale}
        breadcrumbs={breadcrumbs}
      />
    );
  }
  if (ctx.path === "/about") {
    return (
      <section data-branded aria-labelledby={headingId}>
        <div className="mk-container" data-split>
          <div className="mk-chat-copy">
            {breadcrumbs}
            <h1 id={headingId}>{block.title}</h1>
            <p>{block.lead}</p>
          </div>
          <HomeLines variant="about" />
        </div>
      </section>
    );
  }
  if (block.chat) {
    return (
      <section aria-labelledby={headingId} className="mk-chat-hero">
        <div className="mk-container">
          <NabeehHeroChat locale={ctx.locale}>
            <div className="mk-chat-copy">
              {breadcrumbs}
              {block.eyebrow ? <span className="mk-hl-pill mk-bidi">{block.eyebrow}</span> : null}
              <h1 id={headingId} className="mk-bidi">
                <T>
                  <AccentedTitle title={block.title} load />
                </T>
              </h1>
              {block.lead ? <p className="mk-page-dir">{block.lead}</p> : null}
              {block.buttons?.length || block.links?.length ? (
                <div className="mk-sh-actions">
                  <Buttons
                    buttons={block.buttons}
                    links={block.links}
                    locale={ctx.locale}
                    align="start"
                  />
                </div>
              ) : null}
              {block.note ? <Note className="mt-5">{block.note}</Note> : null}
            </div>
          </NabeehHeroChat>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      // `overflow-clip` clips the bloom. Without it the glow is wider than
      // the viewport on a phone and the whole document scrolls sideways by
      // about 20px — which reads as a broken page, not as a soft light.
      className={`relative overflow-clip pb-[clamp(3rem,7vw,5rem)] ${
        breadcrumbs ? "pt-[clamp(1.5rem,4vw,3.5rem)]" : "pt-[clamp(3rem,7vw,5.5rem)]"
      }`}
    >
      {/* Keep the fade stationary as both layers drift underneath the breadcrumb trail. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(transparent,black_7rem)]">
        <div className="mk-aurora" />
        <Glow className="mk-hero-wash mk-center-x -top-40 w-[min(62rem,110%)]" />
      </div>
      {breadcrumbs ? <div className="pb-[clamp(1rem,2vw,1.75rem)]">{breadcrumbs}</div> : null}
      <div className="mk-seq-load mk-container relative flex flex-col items-start">
        {block.eyebrow ? <Eyebrow className="mb-5">{block.eyebrow}</Eyebrow> : null}
        {block.feature ? (
          <Chip feature={block.feature} chips={ctx.chips} className="mb-5" />
        ) : null}

        <h1 id={headingId} className="mk-load-move mk-display mk-page-hero-title max-w-[48rem]">
          <T>
            {/* `load`: the hero is above the fold, where a scroll-driven
                range has already run out before anybody sees it. */}
            <AccentedTitle title={block.title} load />
          </T>
        </h1>

        {block.lead ? (
          <p className="mk-load-move mk-lead mk-page-dir mt-5 max-w-[40rem]">{block.lead}</p>
        ) : null}

        {block.buttons?.length || block.links?.length ? (
          <div className="mk-cta-row">
            <Buttons
              buttons={block.buttons}
              links={block.links}
              locale={ctx.locale}
              align="start"
            />
          </div>
        ) : null}

        {block.note ? <Note className="mt-7">{block.note}</Note> : null}
      </div>

      {block.mock ? <HeroMock name={block.mock} ctx={ctx} /> : null}
    </section>
  );
}

/*
 * The product, tilted away from the reader under the hero (copy v6). The
 * same mock the page used to show in a centred frame further down, now the
 * first thing under the headline, as on the homepage.
 */
function HeroMock({ name, ctx }: { name: NonNullable<Extract<PageBlock, { kind: "hero" }>["mock"]>; ctx: Ctx }) {
  const Mock = MOCKS[name];
  return (
    <div className="mk-page-hero-stage mk-load" aria-hidden="true">
      <div className="mk-page-hero-shot">
        <Mock locale={ctx.locale} />
      </div>
    </div>
  );
}
