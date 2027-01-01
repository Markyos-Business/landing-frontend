import type { ReactNode } from "react";
import Link from "next/link";
import type {
  FeatureExample,
  FeatureRow,
  PageBlock,
} from "@/content/pages/types";
import { Button, CaptureFrame, Icon, ProjectBoard } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { BrandConnections } from "../../home/story/BrandScenes";
import { AccessPreview } from "./AccessPreview";
import { FeaturePreview } from "./FeaturePreview";
import type { Ctx } from "./shared";

type SplitHeroData = Extract<PageBlock, { kind: "splitHero" }>;
type RowsData = Extract<PageBlock, { kind: "hairlineRows" }>;
type BentoData = Extract<PageBlock, { kind: "hairlineBento" }>;
type StepsData = Extract<PageBlock, { kind: "hairlineSteps" }>;

function HighlightedTitle({
  title,
  highlight,
}: {
  title: string;
  highlight?: string;
}) {
  if (!highlight) return <>{title}</>;
  const idx = title.indexOf(highlight);
  if (idx < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, idx)}
      <span className="mk-sh-accent">{highlight}</span>
      {title.slice(idx + highlight.length)}
    </>
  );
}

/* ── 0. Split Editorial Hero (Keyrack + ElevenLabs pattern) ─────────────── */
export function SplitHeroBlock({
  block,
  ctx,
  headingId,
  breadcrumbs,
}: {
  block: SplitHeroData;
  ctx: Ctx;
  headingId: string;
  breadcrumbs?: ReactNode;
}) {
  const solutions = ctx.path === "/solutions";
  return (
    <section id={block.id} aria-labelledby={headingId} data-branded={solutions || undefined} className={solutions ? undefined : "mk-sh-hero"}>
      {!solutions && breadcrumbs ? (
        <div className="pb-[clamp(1.25rem,2.5vw,2rem)]">{breadcrumbs}</div>
      ) : null}
      <div className="mk-container">
        <div className={solutions ? "mk-solutions-grid" : "mk-sh-grid"}>
          <div className={solutions ? "mk-chat-copy" : "mk-sh-copy mk-seq-load"}>
            {solutions && breadcrumbs}
            {block.eyebrow ? (
              <span className="mk-hl-pill mk-bidi">{block.eyebrow}</span>
            ) : null}
            <h1 id={headingId} className="mk-sh-title mk-bidi">
              <HighlightedTitle
                title={block.title}
                highlight={block.highlight}
              />
            </h1>
            <p className="mk-sh-lead mk-page-dir">{block.lead}</p>
            <div className="mk-sh-actions">
              <Button cta={block.primary} locale={ctx.locale} variant="solid" />
              {block.secondary ? (
                <Button
                  cta={block.secondary}
                  locale={ctx.locale}
                  variant="outline"
                />
              ) : null}
              {block.note ? (
                <p className="mk-sh-note mk-bidi">{block.note}</p>
              ) : null}
            </div>
          </div>

          <div className="mk-load min-w-0">
            {solutions ? <ProjectBoard locale={ctx.locale} /> : "accessDemo" in block ? (
              <AccessPreview locale={ctx.locale} />
            ) : block.captureId === "S28" ? (
              <div className="mk-hs-card mk-hs-pair-card">
                <BrandConnections locale={ctx.locale} />
              </div>
            ) : (
              <CaptureFrame
                captureId={block.captureId}
                label={block.title}
                locale={ctx.locale}
                hero
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlainLink({
  href,
  label,
  locale,
}: {
  href: string;
  label: string;
  locale: Locale;
}) {
  return (
    <Link
      href={localeHref(locale, href)}
      prefetch={false}
      className="mk-hs-text-link"
    >
      <span className="mk-bidi">{label}</span>
    </Link>
  );
}

function Illustration({ example }: { example: FeatureExample }) {
  return (
    <div className="mk-hl-example">
      <div className="mk-hl-example-head">
        <Icon name={example.icon} size={20} />
        <strong>{example.title}</strong>
      </div>
      <dl data-display={example.display}>
        {example.fields.map(([label, value]) => (
          <div key={label}>
            {example.display === "swatches" && (
              <span aria-hidden="true" style={{ backgroundColor: value }} />
            )}
            <dt>{label}</dt>
            <dd className="mk-page-dir">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function RowMedia({
  item,
  locale,
  hero,
}: {
  item: FeatureRow;
  locale: Locale;
  hero: boolean;
}) {
  if ("screen" in item) return <FeaturePreview locale={locale} screen={item.screen} />;
  if ("illustration" in item)
    return <Illustration example={item.illustration} />;
  return (
    <CaptureFrame
      captureId={item.captureId}
      label={item.title}
      locale={locale}
      hero={hero}
    />
  );
}

/** Both layouts keep copy before media in reading order, including on narrow screens. */
export function FeatureRows({
  block,
  locale,
  headingId,
  first = false,
}: {
  block: RowsData | StepsData;
  locale: Locale;
  headingId: string;
  first?: boolean;
}) {
  const numbered = block.kind === "hairlineSteps";
  const items = numbered ? block.steps : block.rows;
  const List = numbered ? "ol" : "ul";
  const Heading = first ? "h1" : "h2";
  const row = numbered ? "mk-hl-step" : "mk-hl-row";

  return (
    <section
      id={block.id}
      aria-labelledby={block.title || first ? headingId : undefined}
      className={first ? "mk-hl-section-first" : "mk-hl-section"}
    >
      <div className="mk-container">
        {block.title && (
          <div
            className="mk-hl-head"
            data-reveal={first ? undefined : ""}
          >
            <Heading
              id={headingId}
              className={`${first ? "mk-page-hero-title" : "mk-h2"} mk-page-dir text-[var(--text)]`}
            >
              {block.title}
            </Heading>
            {(block.leadStrong || block.lead) && (
              <p className="mk-hl-lead mk-page-dir">
                {block.leadStrong && <strong>{block.leadStrong}</strong>}
                {block.leadStrong && block.lead ? " " : null}
                {block.lead}
              </p>
            )}
          </div>
        )}
        <List className={numbered ? "mk-hl-steps" : "mk-hl-rows"}>
          {items.map((item, index) => {
            const hero = first && index === 0;
            const pageTitle = hero && !block.title;
            const Title = pageTitle ? "h1" : block.title ? "h3" : "h2";
            return (
              <li
                key={item.title}
                className={`${row} mk-page-dir`}
                data-flip={index % 2 === 1 || undefined}
                data-reveal={hero ? undefined : ""}
              >
                <div className={`${row}-copy`}>
                  {numbered ? (
                    <span
                      className="mk-hl-step-num"
                      dir="ltr"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  ) : item.tag ? (
                    <span className="mk-hl-pill mk-page-dir">{item.tag}</span>
                  ) : null}
                  <Title
                    id={pageTitle ? headingId : undefined}
                    className={`${pageTitle ? "mk-h2" : "mk-h3"} mk-page-dir text-[var(--text)]`}
                  >
                    {item.title}
                  </Title>
                  <p className="mk-page-dir mt-3 text-[length:var(--fs-body)] leading-[1.75] text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                  {(item.cta || item.secondaryCta) && (
                    <div className="mk-cta-row mk-cta-row-sm">
                      {item.cta &&
                        (pageTitle && !numbered ? (
                          <Button
                            cta={item.cta}
                            locale={locale}
                            variant="solid"
                          />
                        ) : (
                          <PlainLink {...item.cta} locale={locale} />
                        ))}
                      {item.secondaryCta && (
                        <PlainLink {...item.secondaryCta} locale={locale} />
                      )}
                    </div>
                  )}
                </div>
                <div className={`${row}-media`}>
                  <RowMedia item={item} locale={locale} hero={hero} />
                </div>
              </li>
            );
          })}
        </List>
      </div>
    </section>
  );
}

/* ── Micro-UI previews inside Gantryline 2x2 hairline bento ─────────────── */
function BentoMicroUi({
  visual,
  meta,
  locale,
}: {
  visual: BentoData["cells"][number]["visual"];
  meta?: string[];
  locale: Locale;
}) {
  const ar = locale === "ar";
  const m0 = meta?.[0];
  const m1 = meta?.[1];
  const m2 = meta?.[2];

  if (visual === "filter") {
    return (
      <div className="mk-hl-mini" aria-hidden="true">
        <div className="mk-hl-mini-search">
          <Icon name="scan" size={14} className="text-[var(--text-muted)]" />
          <span className="mk-hl-mini-chip mk-bidi">
            {m0 ?? (ar ? "الشعار: معتمد" : "logo: approved")}
          </span>
          <span className="mk-hl-mini-chip mk-bidi">
            {m1 ?? (ar ? "اللغة: ع / En" : "lang: both")}
          </span>
        </div>
        <div className="mk-hl-mini-meta">
          <strong className="mk-bidi">
            {m2 ?? (ar ? "زاروك · مكتبة الأصول" : "zarook · asset-library")}
          </strong>
          <span>{ar ? "مرجع واحد" : "Synced"}</span>
        </div>
      </div>
    );
  }

  if (visual === "bars") {
    const labels = [
      m0 ?? (ar ? "النبرة" : "Voice"),
      m1 ?? (ar ? "المصطلحات" : "Terms"),
      m2 ?? (ar ? "الوضوح" : "Clarity"),
    ];
    return (
      <div className="mk-hl-mini" aria-hidden="true">
        {labels.map((label, index) => (
          <div className="mk-hl-mini-meta" key={label}>
            <strong className="mk-bidi">{label}</strong>
            <Icon
              name={index === 0 ? "commentDots" : index === 1 ? "book" : "scan"}
              size={17}
            />
          </div>
        ))}
      </div>
    );
  }

  if (visual === "toggles") {
    return (
      <div className="mk-hl-mini" aria-hidden="true">
        <div className="mk-hl-toggle-row">
          <span className="mk-bidi">
            {m0 ?? (ar ? "قراءة المرجع عبر MCP" : "Reads your brand via MCP")}
          </span>
          <span className="mk-hl-switch" data-on="true" />
        </div>
        <div className="mk-hl-toggle-row">
          <span className="mk-bidi">
            {m1 ??
              (ar ? "مراجعة يدوية قبل الحفظ" : "Manual review before saving")}
          </span>
          <span className="mk-hl-switch" data-on="true" />
        </div>
      </div>
    );
  }

  if (visual === "team") {
    return (
      <div className="mk-hl-mini" aria-hidden="true">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <strong className="mk-bidi text-[length:var(--fs-eyebrow)] font-[600] text-[var(--text)]">
              {m0 ?? (ar ? "مركز البراند" : "Brand hub")}
            </strong>
            <span className="mk-bidi text-[length:var(--fs-eyebrow)] text-[var(--text-muted)]">
              {m1 ?? (ar ? "مشاهدون بلا حد" : "Unlimited viewers")}
            </span>
          </div>
          <Icon name="users" size={24} className="text-[var(--text-muted)]" />
        </div>
        <div className="flex items-center gap-1.5 text-[length:var(--fs-eyebrow)] text-[var(--text-muted)]">
          <Icon name="check" size={13} className="text-[var(--mk-blue-ink)]" />
          <span className="mk-bidi">
            {m2 ?? (ar ? "مربوط بالدليل المعتمد" : "Linked to live guidelines")}
          </span>
        </div>
      </div>
    );
  }

  if (visual === "bilingual") {
    return (
      <div className="mk-hl-mini" aria-hidden="true">
        <div className="mk-hl-mini-meta" dir="rtl">
          <strong>العربية</strong>
          <span>أبشر، نتابع طلبك</span>
        </div>
        <div className="mk-hl-mini-meta" dir="ltr">
          <strong>English</strong>
          <span>We&apos;ll look into it for you</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mk-hl-mini" aria-hidden="true">
      <div className="mk-hl-mini-meta">
        <span className="mk-bidi">{m0 ?? (ar ? "قبل" : "Before")}</span>
        <span className="mk-bidi">
          {m1 ?? (ar ? "«طلبك بيوصل قريب»" : '"On its way"')}
        </span>
      </div>
      <div className="mk-hl-mini-meta">
        <strong className="mk-bidi">{ar ? "بصوتك" : "On-brand"}</strong>
        <strong className="mk-bidi">
          {m2 ?? (ar ? "«طلبك يوصلك بكرة»" : '"Arrives tomorrow"')}
        </strong>
      </div>
    </div>
  );
}

/* ── 2. Gantryline intro column + 2x2 hairline micro-UI bento ───────────── */
export function HairlineBentoBlock({
  block,
  ctx,
  headingId,
  first = false,
}: {
  block: BentoData;
  ctx: Ctx;
  headingId: string;
  first?: boolean;
}) {
  return (
    <section
      id={block.id}
      aria-labelledby={headingId}
      className={first ? "mk-hl-section-first" : "mk-hl-section"}
    >
      <div className="mk-container">
        <div className="mk-hl-bento" data-reveal={first ? undefined : ""}>
          <div className="mk-hl-bento-intro">
            {first ? (
              <h1
                id={headingId}
                className="mk-page-hero-title mk-bidi text-[var(--text)]"
              >
                {block.title}
              </h1>
            ) : (
              <h2 id={headingId} className="mk-h2 mk-bidi text-[var(--text)]">
                {block.title}
              </h2>
            )}
            <p className="mk-hl-lead mk-page-dir">
              {block.leadStrong ? <strong>{block.leadStrong}</strong> : null}
              {block.leadStrong && block.lead ? " " : null}
              {block.lead}
            </p>
            {block.primary || block.secondary ? (
              <div className="mk-cta-row mk-cta-row-sm">
                {block.primary ? (
                  <Button
                    cta={block.primary}
                    locale={ctx.locale}
                    variant="solid"
                  />
                ) : null}
                {block.secondary ? (
                  <Button
                    cta={block.secondary}
                    locale={ctx.locale}
                    variant="outline"
                  />
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="mk-hl-bento-grid">
            {block.cells.map((cell) => (
              <article key={cell.title} className="mk-hl-bento-cell">
                <BentoMicroUi
                  visual={cell.visual}
                  meta={cell.meta}
                  locale={ctx.locale}
                />
                <h3 className="mk-hl-cell-title mk-bidi">{cell.title}</h3>
                <p className="mk-hl-cell-body mk-page-dir">{cell.body}</p>
                {cell.link ? (
                  <div className="mt-auto pt-4">
                    <PlainLink
                      href={cell.link.href}
                      label={cell.link.label}
                      locale={ctx.locale}
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
