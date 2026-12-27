type Target = { locale: "ar" | "en"; collection: "blog" | "guides"; slug: string };

/** CMS articles may refer to a piece before its translation is published. */
export async function publishedLinks(
  body: unknown,
  published: (target: Target) => Promise<boolean>,
) {
  if (typeof body !== "string") return body;
  const anchors = /<a\b[^>]*?\shref="(\/(en\/)?(blog|guides)\/([a-z0-9_-]+))\/?(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/gi;
  const checks = new Map<string, Promise<boolean>>();
  for (const [, path, prefix, collection, slug] of body.matchAll(anchors)) {
    if (checks.has(path) || (collection !== "blog" && collection !== "guides")) continue;
    const target = { locale: prefix ? "en" : "ar", collection, slug } as const;
    // A temporary failure checking a reference must not take down the article.
    checks.set(path, published(target).catch(() => true));
  }
  const missing = new Set<string>();
  await Promise.all(Array.from(checks, async ([path, check]) => {
    if (!(await check)) missing.add(path);
  }));
  return body.replace(anchors, (link, path, _prefix, _collection, _slug, label) =>
    missing.has(path) ? label : link,
  );
}
