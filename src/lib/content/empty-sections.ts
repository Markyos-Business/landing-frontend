import type { Locale } from "@/lib/i18n/locales";
import { djangoContent } from "./django";
import { getHelpHome } from "./help";

/**
 * Resource pages that have nothing published yet in `locale`, so links to them
 * are hidden rather than leading to an empty page (landing review UX-4, 5 Dec
 * 2026). Each page comes back on its own once its first piece is published.
 * The reads share the content cache, so this costs no extra calls per page.
 */
export async function emptySections(locale: Locale): Promise<Set<string>> {
  const [guides, news, help] = await Promise.all([
    djangoContent.listArticles({ locale, collection: "guides", limit: 1 }),
    djangoContent.listArticles({ locale, collection: "whatsNew", limit: 1 }),
    getHelpHome(locale),
  ]);
  const empty = new Set<string>();
  if (!guides.length) empty.add("/guides");
  if (!news.length) empty.add("/whats-new");
  // No Help Center reply at all (the platform down) keeps the link: an
  // outage shouldn't rewrite the footer. Only a real, empty answer hides it.
  if (help && !help.categories.length) empty.add("/help");
  return empty;
}
