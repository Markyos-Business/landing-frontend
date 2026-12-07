/*
 * The table wrapper is a named, focusable scroll region (A11Y-3, 5 Dec
 * review): a comparison table swipes sideways on a phone, and without a tab
 * stop a keyboard can never reach its far column.
 */
const TABLE_LABEL = { ar: "جدول، مرّره جانبياً", en: "Table, scrolls sideways" } as const;
export type TableLocale = keyof typeof TABLE_LABEL;

/** Wraps every table in an article or help body in its scroll region. */
export function wrapTables(html: string, locale: TableLocale): string {
  return html
    .replace(/<table\b/g, `<div class="mk-prose-table" role="region" tabindex="0" aria-label="${TABLE_LABEL[locale]}"><table`)
    .replace(/<\/table>/g, "</table></div>");
}
