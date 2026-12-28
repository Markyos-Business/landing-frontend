import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { redirectFor } from "@/lib/content/redirects";

/*
 * Locale routing.
 *
 * In Next 16 this file is `src/proxy.ts`, not `middleware.ts` — the middleware
 * convention is deprecated and renamed. Proxy is deployed to the edge and must
 * not rely on shared module state, so the two locale segments are written out
 * literally here rather than imported: this file *is* the mapping between the
 * public URL shape and the `src/app/[lang]` route, and a constant that could drift
 * from it would be the bug, not the fix.
 *
 * ── The shape ─────────────────────────────────────────────────────────────
 *
 * Arabic is the site. It is served from the root — `/`, `/pricing` — and
 * English lives under `/en`. Every page renders from `src/app/[lang]`, so an
 * unprefixed path has no route to match and is **rewritten** onto `/ar/...`.
 * A rewrite, not a redirect: the reader's URL stays clean, and the page that
 * answers it is the same statically generated one.
 *
 * `/ar/...` is therefore an internal path that leaked, and it 301s to the
 * canonical unprefixed URL. Without that, every Arabic page would exist at
 * two addresses — which splits its ranking and makes the canonical tag argue
 * with the server.
 *
 * ── Why there is no Accept-Language negotiation any more ───────────────────
 *
 * There was, and it sent a browser asking for English to `/en`. That was
 * right when the two editions were equals. They are not: Arabic is the
 * primary edition and English is being translated from it, so content
 * negotiation would send an English-speaking visitor to the *less* finished
 * half of the site on the strength of a header they never set deliberately.
 * The language switch in the header is explicit, discoverable, and crawlable,
 * which is what that choice should be.
 */

const AR = "/ar";
const EN = "/en";

export async function proxy(request: NextRequest) {
  /*
   * Trailing slashes are dropped here rather than by Next
   * (`skipTrailingSlashRedirect` in next.config.ts), so that `/ar/` makes one
   * hop to `/` instead of two (`/ar/` → `/ar` → `/`, review UI-10). Every
   * branch below works on the clean path and redirects when it differs.
   */
  const raw = request.nextUrl.pathname;
  const pathname = raw.length > 1 ? raw.replace(/\/+$/, "") || "/" : raw;
  const slash = pathname !== raw;
  // A plain URL: NextURL remembers the request's trailing slash and would put
  // it back, redirecting to itself.
  const toClean = () => NextResponse.redirect(new URL(pathname + request.nextUrl.search, request.url), 308);

  // Redirects an editor added in the CMS come first: a moved page should
  // move whether or not something still renders at its old address. They
  // are written without the language and apply to both.
  if (request.method === "GET" || request.method === "HEAD") {
    const english = pathname === EN || pathname.startsWith(`${EN}/`);
    const rule = await redirectFor(english ? pathname.slice(EN.length) || "/" : pathname);
    if (rule) {
      const to = english ? `${EN}${rule.to === "/" ? "" : rule.to}` : rule.to;
      return NextResponse.redirect(new URL(to + request.nextUrl.search, request.url), rule.status);
    }
  }

  // English keeps its segment and matches a route as written.
  if (pathname === EN || pathname.startsWith(`${EN}/`)) {
    return slash ? toClean() : NextResponse.next();
  }

  // The internal Arabic path, made canonical. 301 and not 307: the mapping is
  // a property of the site, not of who is asking, so it is safe to cache for
  // ever and cheap for everyone after the first visitor.
  if (pathname === AR || pathname.startsWith(`${AR}/`)) {
    const to = new URL((pathname.slice(AR.length) || "/") + request.nextUrl.search, request.url);
    return NextResponse.redirect(to, 301);
  }

  // Everything else is Arabic.
  if (slash) return toClean();
  const url = request.nextUrl.clone();
  url.pathname = `${AR}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  /*
   * Without a matcher, proxy runs on every request including `_next/static`
   * and everything in `public/` — which would rewrite the font and logo URLs
   * and break them. The negative lookahead also exempts the routes that must
   * stay locale-free: the API, and the files search engines fetch at a fixed
   * path.
   */
  matcher: [
    /*
     * `admin` is excluded for the same reason `api` is: the CMS is not a
     * localized marketing page. Without it, /admin would be rewritten to
     * /ar/admin, which no route serves — the admin panel would 404 and the
     * cause would not be obvious.
     *
     * `icon`, `apple-icon` and `opengraph-image` are Next's generated metadata
     * routes. They are referenced from the <head> at the site root, so sending
     * them through the locale rewrite turns every tab icon and every social
     * card into a 404. Found by running the page and reading the network log.
     *
     * `google<hex>.html` is Google Search Console's ownership file in public/;
     * Google fetches it at the site root, so a locale rewrite fails verification.
     */
    "/((?!_next|api|admin|start|login|signup|register|favicon|icon|apple-icon|opengraph-image|robots\.txt|sitemap\.xml|google[0-9a-f]+\.html|fonts/|brand/|email/|screenshots/|images/tools/).*)",
  ],
};
