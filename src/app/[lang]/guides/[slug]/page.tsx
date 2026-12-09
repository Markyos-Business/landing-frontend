import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleLocales, content } from "@/lib/content";
import { DEFAULT_LOCALE, isLocale, LOCALES } from "@/lib/i18n/locales";
import { routeSlug } from "@/lib/pages/params";
import { brandTitle, pageMetadata } from "@/lib/seo";
import { ArticleView } from "@/components/public/editorial";
import { NotTranslated } from "@/components/public/pages/NotTranslated";

export const revalidate = 3600;

const COLLECTION = "guides" as const;

/*
 * A single piece.
 *
 * `dynamicParams` is left on (the default) so something published after the
 * last build renders on first request rather than 404ing until a redeploy.
 * That is the whole point of putting editorial content in a CMS.
 */
export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of LOCALES) {
    const posts = await content.listArticles({ locale: lang, collection: COLLECTION });
    for (const post of posts) params.push({ lang, slug: post.slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug: encoded } = await params;
  const slug = routeSlug(encoded);
  if (!isLocale(lang)) notFound();

  const post =
    (await content.getArticle({ locale: lang, collection: COLLECTION, slug })) ??
    // The untranslated notice still needs a title and a robots directive, so
    // it borrows the Arabic piece's.
    (await content.getArticle({ locale: DEFAULT_LOCALE, collection: COLLECTION, slug }));
  if (!post) return {};

  const available = await articleLocales(COLLECTION, slug);

  return pageMetadata({
    locale: lang,
    path: `/guides/${slug}`,
    title: post.seoTitle ?? brandTitle(lang, post.title),
    description: post.seoDescription ?? post.excerpt,
    ogTitle: post.title,
    ogImage: post.ogImage,
    // The languages this piece is actually written in, asked of the CMS.
    // This was `localesFor()` from the page registry, which answers for the
    // hand-written pages and said "Arabic only" — so every English article
    // declared no pair and was served noindex, with ten of them published.
    available,
    // SEO-5: shared as an article, with its date.
    ogType: "article",
    publishedTime: post.publishedAt || undefined,
    // Placeholder prose that ranks is placeholder prose that gets cited, and
    // an untranslated notice must never be indexed at all.
    noindex: post.provisional || !available.includes(lang),
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug: encoded } = await params;
  const slug = routeSlug(encoded);
  if (!isLocale(lang)) notFound();

  const post = await content.getArticle({ locale: lang, collection: COLLECTION, slug });
  if (post) return <ArticleView collection={COLLECTION} locale={lang} post={post} />;

  /*
   * Nothing in this language. Two different situations, and only one of them
   * is a 404.
   *
   * If the piece exists in Arabic, this is the English edition of something
   * that has not been translated — which is reachable from the language
   * switch in the header, so it must not 404. Found by driving the site: the
   * switcher was prefetching /en/blog/<slug> and getting a 404 on every
   * article page.
   *
   * If it does not exist in Arabic either, it is a draft, a deleted piece or
   * a typed URL, and 404 is the honest answer.
   */
  const original = await content.getArticle({
    locale: DEFAULT_LOCALE,
    collection: COLLECTION,
    slug,
  });
  if (!original) notFound();

  return (
    <NotTranslated
      locale={lang}
      path={`/guides/${slug}`}
      name={original.title}
      fallback={{ label: "All guides", href: "/guides" }}
    />
  );
}
