import type { Cta } from "../types";
import type { Breadcrumb, PageBlock, PageDoc } from "./types";

/*
 * Shared v7 page builder: opens every feature/solution page with a commanding
 * Split Editorial Hero (Keyrack + ElevenLabs style) followed by either
 * Holdfast alternating hairline rows ("rows") or Feedbarn 01/02/03 numbered
 * hairline steps ("steps"), plus an optional closing CTA band.
 */

export type V7CaptureSection = {
  tag?: string;
  title: string;
  body: string;
  captureId: string;
  cta?: Cta;
  secondaryCta?: Cta;
};

export type V7SplitHero = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead: string;
  primary: Cta;
  secondary?: Cta;
  note?: string;
  captureId: string;
};

export type V7PageInput = {
  path: string;
  shortTitle: string;
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  priority?: number;
  /** "rows" = Holdfast alternating hairline rows; "steps" = Feedbarn 01/02/03 steps. */
  variant?: "rows" | "steps";
  /** Explicit split hero; if omitted, derived cleanly from `header` + first section. */
  hero?: V7SplitHero;
  /** Optional Gantryline 2x2 capability/guardrail bento band below the hero. */
  bento?: Omit<Extract<PageBlock, { kind: "hairlineBento" }>, "kind">;
  header?: {
    title: string;
    leadStrong?: string;
    lead?: string;
  };
  sections: V7CaptureSection[];
  closing?: {
    title: string;
    body: string;
    cta?: Cta;
    secondaryCta?: Cta;
  };
};

export function v7CapturePage(input: V7PageInput): PageDoc {
  const blocks: PageBlock[] = [];
  const firstSec = input.sections[0];
  let remaining = input.sections;

  if (input.hero) {
    blocks.push({ kind: "splitHero", ...input.hero });
  } else if (input.header && firstSec) {
    blocks.push({
      kind: "splitHero",
      eyebrow: firstSec.tag ?? input.shortTitle,
      title: input.header.title,
      lead: input.sections.length === 1
        ? firstSec.body
        : [input.header.leadStrong, input.header.lead].filter(Boolean).join(" "),
      primary: firstSec.cta ?? { label: input.shortTitle, href: "/start" },
      secondary: firstSec.secondaryCta,
      captureId: firstSec.captureId,
    });
    /* Never repeat the hero screenshot immediately underneath as row 1. */
    remaining = input.sections.slice(1);
  }

  if (input.bento) {
    blocks.push({ kind: "hairlineBento", ...input.bento });
  }

  if (remaining.length > 0) {
    if (input.variant === "steps") {
      blocks.push({
        kind: "hairlineSteps",
        title: input.hero ? input.header?.title : undefined,
        leadStrong: input.hero ? input.header?.leadStrong : undefined,
        lead: input.hero ? input.header?.lead : undefined,
        steps: remaining.map((section) => ({
          title: section.title,
          body: section.body,
          captureId: section.captureId,
          cta: section.cta,
          secondaryCta: section.secondaryCta,
        })),
      });
    } else {
      blocks.push({
        kind: "hairlineRows",
        title: input.hero ? input.header?.title : undefined,
        leadStrong: input.hero ? input.header?.leadStrong : undefined,
        lead: input.hero ? input.header?.lead : undefined,
        rows: remaining.map((section) => ({
          tag: section.tag,
          title: section.title,
          body: section.body,
          captureId: section.captureId,
          cta: section.cta,
          secondaryCta: section.secondaryCta,
        })),
      });
    }
  }

  if (input.closing) {
    const buttons: Cta[] = [];
    if (input.closing.cta) buttons.push(input.closing.cta);
    if (input.closing.secondaryCta) buttons.push(input.closing.secondaryCta);
    blocks.push({
      kind: "cta",
      title: input.closing.title,
      lead: input.closing.body,
      buttons: buttons.length ? buttons : undefined,
    });
  }

  return {
    path: input.path,
    shortTitle: input.shortTitle,
    title: input.title,
    description: input.description,
    breadcrumbs: input.breadcrumbs,
    priority: input.priority ?? 0.8,
    blocks,
  };
}

/**
 * A capture page with one more block after block index `after` (0-based).
 */
export function withBlockAfter(page: PageDoc, after: number, block: PageBlock): PageDoc {
  const blocks = [...page.blocks];
  blocks.splice(after + 1, 0, block);
  return { ...page, blocks };
}
