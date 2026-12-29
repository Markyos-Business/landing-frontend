import { optimisable } from "../../../lib/content/media-hosts.ts";

/*
 * What an article or help body's HTML gets on its way to the page. The body
 * arrives sanitised (no scripts, styles or handlers; <img> keeps only src,
 * alt, width and height), so these are string rewrites of known shapes.
 */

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

/*
 * Body images through next/image's optimiser (PERF-2, 5 Dec review).
 *
 * The hero already went through it; images inside the text did not, so an
 * article loaded the editor's original upload (a 391 KB PNG on
 * /blog/rtl-design-mistakes) at once, wherever it sat on the page. Each one
 * now offers WebP/AVIF at the widths the 62ch column needs and loads when it
 * nears the screen. Widths are Next's default device sizes, which the
 * optimiser accepts without configuration.
 */
const WIDTHS = [640, 828, 1080, 1200] as const;
const SIZES = "(min-width: 48rem) 42rem, 100vw";
const optimised = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=${w}&amp;q=75`;

export function optimiseImages(html: string): string {
  return html.replace(/<img\b([^>]*?)\s*\/?>/g, (tag, attrs: string) => {
    const src = /\ssrc="([^"]*)"/.exec(attrs)?.[1]?.replace(/&amp;/g, "&");
    const rest = attrs.replace(/\s(?:src|srcset|sizes|loading|decoding)="[^"]*"/g, "");
    const lazy = ' loading="lazy" decoding="async"';
    if (!src) return tag;
    if (!optimisable(src)) return `<img src="${src.replace(/&/g, "&amp;")}"${rest}${lazy}>`;
    const srcset = WIDTHS.map((w) => `${optimised(src, w)} ${w}w`).join(", ");
    return `<img src="${optimised(src, 1080)}" srcset="${srcset}" sizes="${SIZES}"${rest}${lazy}>`;
  });
}

/** Everything a body's HTML needs before it is rendered. */
export function bodyHtml(html: string, locale: TableLocale): string {
  // Older CMS entries include decorative arrows in link labels and dashes
  // for empty comparison cells. Leave URLs, code and numeric ranges intact.
  const copy = html
    .replace(/(?:\s|&nbsp;)+(?:[←→↗↖]|&[lr]arr;)\s*(?=<\/a>)/gi, "")
    .replace(/(<td\b[^>]*>)\s*(?:[—–-]|&[mn]dash;)\s*<\/td>/gi,
      (_, cell: string) => cell + (locale === "ar" ? "غير متاح" : "Not available") + "</td>",
    );
  return optimiseImages(wrapTables(copy, locale));
}
