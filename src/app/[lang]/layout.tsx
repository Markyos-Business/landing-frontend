import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import { Header } from "@/components/navbar";
import { emptySections } from "@/lib/content/empty-sections";
import { Footer } from "@/components/public/Footer";
import { AnnouncementBar } from "@/components/public/AnnouncementBar";
import { currentLaunchOffer } from "@/content/current-pricing";
import { getPlans } from "@/lib/billing/plans";
import { Analytics } from "@/components/public/Analytics";
import { CookieBanner } from "@/components/public/CookieBanner";
import { companyText } from "@/components/public/v5/copy";
import { MotionStage } from "@/components/public/MotionStage";
import { Intro } from "@/components/public/intro/Intro";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { isLocale, LOCALES, LOCALE_DIR } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/seo";
import "../tailwind.css";
/*
 * Line Awesome 1.3.0 — the one icon system (MARKYOS-DESIGN-SYSTEM.md §1.10).
 * It supplies the `.la-*` class map that `src/components/ui/primitives/Icon.tsx` renders, and
 * the package carries its own woff2 files, so nothing is fetched from a CDN.
 */
import "line-awesome/dist/line-awesome/css/line-awesome.min.css";

/*
 * The root layout.
 *
 * It lives under `[lang]` rather than at `app/`, which Next supports and which
 * this site needs: `dir` and `lang` belong on <html>, and both are properties
 * of the locale. Putting the root layout above the locale segment would mean
 * the one attribute the entire bilingual layout depends on could only be set
 * on the client, after first paint — so the Arabic page would load
 * left-to-right and visibly flip.
 */

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = await getCopyFor(lang);
  return pageMetadata({
    locale: lang,
    path: "",
    title: copy.meta.title,
    description: copy.meta.description,
    ogTitle: copy.meta.ogTitle,
    ogDescription: copy.meta.ogDescription,
  });
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  // A path like /de/pricing matches the segment but is not a locale we
  // publish. 404 rather than falling back, so a crawler is told the page does
  // not exist instead of being served English under a German URL.
  if (!isLocale(lang)) notFound();

  // The approved copy, straight from `content/`. There used to be a CMS layer
  // over this — the `navigation` and `announcement` globals — which was
  // removed on 8 Nov 2026 when the admin became the resources CMS. The same
  // call `generateMetadata` above already makes, so the chrome and the
  // metadata can no longer disagree about what the nav says.
  const copy = await getCopyFor(lang);
  const offer = currentLaunchOffer(lang, await getPlans().catch(() => null));

  return (
    <html lang={lang} dir={LOCALE_DIR[lang]} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <Intro />
        {/* First tab stop on every page. The header holds a nav, a language
            switcher and two CTAs, which is a lot to tab past to reach the
            content a screen-reader user came for. */}
        <a href="#main" className="mk-sr-only">
          {copy.nav.skipToContent}
        </a>

        {/*
         * The announcement bar, above the nav, on every page (deck v4.1
         * §1.1). Before the header in flow, so the header's `position:
         * sticky` pins it to the viewport once the bar has scrolled past
         * and the bar needs no offset of its own.
         *
         * `offer` is null whenever no offer is running, and then there is
         * no bar and no gap where one was.
         */}
        {offer ? <AnnouncementBar copy={offer} locale={lang} /> : null}
        <Header copy={copy.nav} locale={lang} />

        <main id="main">{children}</main>

        <Footer copy={copy.footer} locale={lang} hidden={await emptySections(lang)} />

        {/* Counts page views first-party: no cookie, no stored IP, no banner.
            See src/app/api/track/route.ts. */}
        <CookieBanner copy={companyText(lang).cookies} />
        <Analytics />
        <MotionStage />
      </body>
    </html>
  );
}
