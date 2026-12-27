import Link from "next/link";
import { Cover } from "@/components/public/editorial/shared";
import { Button } from "@/components/ui";
import { content } from "@/lib/content";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";

const featured = [
  "visual-identity-components",
  "bilingual-brand-naming",
  "arabic-latin-font-pairing",
];

function priority(slug: string) {
  const index = featured.indexOf(slug);
  return index < 0 ? featured.length : index;
}

export async function StoryResources({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const posts = await content.listArticles({ locale, collection: "blog" }).catch(() => []);
  // Fill any unpublished slots with other live articles in CMS order.
  const articles = posts
    .filter((post) => !post.provisional && post.slug && post.title)
    .sort((a, b) => priority(a.slug) - priority(b.slug))
    .slice(0, 3);

  return (
    <section className="mk-hs-section">
      <div className="mk-container">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2 className="mk-h2 mk-hs-title mk-bidi text-[var(--text)]">
            {ar ? "موارد لإدارة براندك" : "Brand management resources"}
          </h2>
          <Button
            cta={{ label: ar ? "مقارنة المنصات" : "Compare platforms", href: "/compare" }}
            locale={locale}
            variant="outline"
          />
        </div>
        {articles.length > 0 && (
          <ul className="mk-hs-resources mt-8 grid gap-4 md:grid-cols-3">
            {articles.map((post) => (
              <li key={post.slug}>
                <Link
                  href={localeHref(locale, `/blog/${post.slug}`)}
                  className="mk-hs-card mk-spot group flex h-full flex-col"
                >
                  <span className="mk-post-card-art">
                    <Cover post={post} word={ar ? "المدونة" : "Blog"} />
                  </span>
                  <div className="flex flex-col gap-3 p-5">
                    <span className="text-sm text-[var(--text-muted)]">
                      {post.category || (ar ? "مقال" : "Article")}
                    </span>
                    <h3 className="mk-hs-card-title mk-page-dir">{post.title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
