import { bodyHtml, type TableLocale } from "./body-html";

/*
 * Renders an article body.
 *
 * From the platform (src/lib/content/django.ts) the body is HTML. It is
 * cleaned against an allowlist twice before it arrives — when it is saved and
 * again when it is served — so it can hold only the elements the platform's
 * editor makes: no scripts, no handlers, no styles, no h1. The one change made
 * here is the scroll wrapper every table gets.
 *
 * The Lexical renderer for Payload's JSON bodies was removed on 25 Nov 2026:
 * nothing on the site reads Payload any more, and the one-off export converts
 * its bodies to HTML on the way out.
 *
 * Styling is applied by the wrapper's `.mk-prose` class rather than per
 * element, so an article and a help page look the same without either knowing
 * about the other.
 */
export function RichText({
  data,
  locale = "ar",
  className = "",
}: {
  data: unknown;
  locale?: TableLocale;
  className?: string;
}) {
  // An unpublished or empty body is a normal state, not an error — a draft
  // with only a title is a thing people make.
  if (typeof data !== "string" || !data) return null;
  // Cells get their column names first (phones stack the table), then
  // bodyHtml wraps each table in its focusable scroll region and sends body
  // images through the image optimiser (body-html.ts, PERF-2).
  const html = bodyHtml(data.replace(/<table\b[\s\S]*?<\/table>/g, labelCells), locale);
  return <div className={`mk-prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/*
 * Gives every body cell its column's name, as `data-label`.
 *
 * On a phone a comparison table stacks (see `.mk-prose-table` in prose.js):
 * each row becomes a block and each value is introduced by the column it came
 * from. A sideways-scrolling table hid the second column entirely, which on a
 * comparison page was the column the reader came for (10 Dec 2026).
 *
 * The names are the first row's cells with their tags stripped and quotes
 * escaped, so nothing from the body can break out of the attribute.
 */
function labelCells(table: string): string {
  const rows = table.match(/<tr\b[\s\S]*?<\/tr>/g);
  if (!rows || rows.length < 2) return table;
  const names = (rows[0].match(/<t[hd]\b[\s\S]*?<\/t[hd]>/g) ?? []).map((cell) =>
    cell
      .replace(/<[^>]*>/g, "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .trim(),
  );
  let first = true;
  return table.replace(/<tr\b[\s\S]*?<\/tr>/g, (row) => {
    if (first) {
      first = false;
      return row.replace(/<tr\b/, '<tr data-head=""');
    }
    let i = 0;
    return row.replace(/<t([hd])\b/g, (_m, kind: string) => {
      const name = names[i++];
      return name ? `<t${kind} data-label="${name}"` : `<t${kind}`;
    });
  });
}
