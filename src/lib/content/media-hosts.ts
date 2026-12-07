/*
 * Where article images may come from, for next/image's optimiser.
 *
 * One list, read twice: next.config.ts turns it into `images.remotePatterns`,
 * and the article body transform (src/components/ui/composites/body-html.ts)
 * only routes an <img> through /_next/image when it matches. A body image
 * from any other host stays as written: sent to the optimiser it would
 * answer 400 and the picture would break.
 *
 * Relative imports only: next.config.ts loads this file before the `@/`
 * alias exists.
 */

export type MediaPattern = { protocol: "https"; hostname: string; pathname: string; search: "" };

/** The two API origins' /media/ files, plus any CONTENT_MEDIA_HOSTS (a Spaces or CDN host). */
export function mediaPatterns(extra = process.env.CONTENT_MEDIA_HOSTS ?? ""): MediaPattern[] {
  return [
    { protocol: "https", hostname: "api.markyos.com", pathname: "/media/**", search: "" },
    { protocol: "https", hostname: "api-staging.markyos.com", pathname: "/media/**", search: "" },
    ...extra
      .split(",")
      .map((host) => host.trim())
      .filter(Boolean)
      .map((hostname): MediaPattern => ({ protocol: "https", hostname, pathname: "/**", search: "" })),
  ];
}

/** Whether the optimiser will accept this image URL. */
export function optimisable(src: string, patterns: MediaPattern[] = mediaPatterns()): boolean {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.search || url.username) return false;
  return patterns.some(
    (p) => p.hostname === url.hostname && (p.pathname === "/**" || url.pathname.startsWith(p.pathname.replace(/\*\*$/, ""))),
  );
}
