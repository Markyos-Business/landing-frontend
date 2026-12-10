import { NotFoundView } from "@/components/public/NotFoundView";
import { NOT_FOUND_COPY } from "@/content/not-found";
import { getLocale } from "@/lib/i18n/dictionary";

/*
 * 404, inside the locale.
 *
 * It renders within the locale layout, so it keeps the header, the footer and
 * the right writing direction — which matters more here than on most pages: a
 * reader who lands on a broken Arabic URL and gets a left-to-right English
 * error page has been told the bilingual claim is not true.
 *
 * The page itself is NotFoundView, shared with the global 404.
 */
export default async function NotFound() {
  const locale = await getLocale();
  return <NotFoundView locale={locale} copy={NOT_FOUND_COPY[locale]} headingId="not-found-heading" />;
}
