import type { Cta } from "../types";
import type { Breadcrumb, PageBlock, PageDoc } from "./types";

/*
 * Shared v7 page builder: turns a list of capture-paired sections + optional
 * closing note into a clean PageDoc, guaranteeing identical block structure
 * between Arabic and English.
 */

export type V7CaptureSection = {
  title: string;
  body: string;
  captureId: string;
  cta?: Cta;
  secondaryCta?: Cta;
};

export type V7PageInput = {
  path: string;
  shortTitle: string;
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  priority?: number;
  sections: V7CaptureSection[];
  closing?: {
    title: string;
    body: string;
    cta?: Cta;
    secondaryCta?: Cta;
  };
};

export function v7CapturePage(input: V7PageInput): PageDoc {
  const blocks: PageBlock[] = input.sections.map((section, idx) => ({
    kind: "capture",
    title: section.title,
    body: section.body,
    captureId: section.captureId,
    cta: section.cta,
    secondaryCta: section.secondaryCta,
    flip: idx % 2 === 1,
  }));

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
 * A capture page with one more block after section `after` (0-based), for a
 * page that needs a list the capture split cannot say, such as the MCP
 * page's setup steps. The `flip` alternation of the captures is unchanged.
 */
export function withBlockAfter(page: PageDoc, after: number, block: PageBlock): PageDoc {
  const blocks = [...page.blocks];
  blocks.splice(after + 1, 0, block);
  return { ...page, blocks };
}
