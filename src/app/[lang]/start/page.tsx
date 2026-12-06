import { StartChooser } from "@/components/public/v5/StartChooser";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

/*
 * /start, site copy v5.3 Part E Page 6, screen 1: studio, freelancer or company.
 * `?type=studio|freelancer|company` preselects a card; all stay visible. Screens 2 and
 * 3 (name, email, password, workspace, first step) are the app's: each card
 * hands off to its /signup with the type and the page language, so accounts
 * and passwords never pass through the marketing site.
 */
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).start;
  return { ...v5Metadata(locale, "/start", c.meta, c.headline), robots: { index: false, follow: true } };
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  return <StartChooser copy={(await companyCopy(locale)).start} locale={locale} />;
}
