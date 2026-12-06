import Link from "next/link";
import { localeHref } from "@/lib/i18n/href";
import { companyCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, type LangProps } from "@/components/public/v5/route";

/*
 * The 404's other face (site copy v5.3 Part E Page 7): a published hub that
 * is gone, unpublished or behind an expired link. The app or a hub's domain
 * sends readers here; it is never indexed.
 */
export const generateStaticParams = staticLangs;
export const metadata = { robots: { index: false, follow: false } };

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await companyCopy(locale)).notFound;
  return (
    <section className="mk-section" aria-labelledby="hub-h">
      <div className="mk-container flex max-w-2xl flex-col items-center text-center">
        <h1 id="hub-h" className="mk-h2 mk-bidi">
          {c.hubUnavailable}
        </h1>
        <Link href={localeHref(locale, c.home.href)} className="mk-btn mk-solid mt-8">
          <span className="mk-bidi">{c.home.label}</span>
        </Link>
      </div>
    </section>
  );
}
