import type { NextConfig } from "next";
import { APP_URL } from "./src/lib/appUrls";
import { mediaPatterns } from "./src/lib/content/media-hosts";

/*
 * Every Vercel deploy that is not production — staging and each preview —
 * tells search engines not to index it. robots.txt alone only stops crawling;
 * a staging URL linked from anywhere could still be indexed without this
 * header. See `isIndexable` in src/lib/launch.ts, which closes robots.txt on
 * the same condition.
 */
const hiddenFromSearch = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

/*
 * Baseline browser protections for every page. No full Content-Security-Policy
 * yet (inline scripts and analytics need an audit first); `frame-ancestors`
 * alone stops the site being framed for clickjacking.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Which deployment this is, fixed at build for server and browser alike
  // (src/lib/deployEnv.ts).
  env: { MARKYOS_DEPLOY_ENV: process.env.VERCEL_ENV ?? "" },
  /*
   * Blog, compare and help images are uploaded to the platform API and served
   * from its /media/ path (src/lib/content). next/image only optimises hosts
   * listed here, and with none listed every such image answered 400 ("url"
   * parameter is not allowed), on staging and in CI alike (found 25 Nov 2026).
   * Only the two API origins' /media/ files, with no query string. Local dev
   * (localhost:8010) is a private address Next refuses to fetch anyway.
   */
  images: {
    // The hosts live in one list the article body transform also reads.
    remotePatterns: mediaPatterns(),
  },
  experimental: {
    agentUpgrade: "security",
    // A bilingual 404 for URLs that match no route (src/app/global-not-found.tsx);
    // the locale layout never runs for those, so [lang]/not-found.tsx cannot.
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: hiddenFromSearch
          ? [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }]
          : securityHeaders,
      },
      // Email assets (logo, icons, Thmanyah): loaded from inside mail clients,
      // so the font may be fetched cross-origin, and none of it changes.
      {
        source: "/email/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      // CMS draft previews: a signed link, never indexed even on production.
      ...["/preview/:token", "/en/preview/:token"].map((source) => ({
        source,
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      })),
    ];
  },
  // The marketing site is almost entirely static. Keeping `trailingSlash` off
  // and the default output means one canonical URL per page, which is the
  // thing SEO cares about most here.
  // src/proxy.ts drops trailing slashes itself, in the same hop as the
  // /ar → / redirect (review UI-10).
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: "/admin/:path*", destination: `${APP_URL}/admin/cms`, permanent: false },
      // The AI was renamed Nabeeh (decided 1 Dec 2026); its page moved with it.
      ...["", "/en", "/ar"].map(prefix => ({
        source: `${prefix}/platform/brand-brain`,
        destination: `${prefix === "/ar" ? "" : prefix}/platform/nabeeh`,
        permanent: true,
      })),
      // Keep bookmarked website auth paths working. New CTAs link directly
      // to the platform; incoming query strings (lang/type/plan) pass through.
      // `/start` hands off to the platform's sign-up since copy v6 (the
      // site's own chooser screen was retired with the v5 pages).
      ...["/start", "/signup", "/register", "/login"].map(source => ({
        source,
        destination: `${APP_URL}/${source === "/login" ? "login" : "signup"}`,
        permanent: false,
      })),
      // The English edition's old auth paths (/en/start was a live CTA before
      // the CTAs linked straight to the platform): same targets, in English.
      ...["/start", "/signup", "/register", "/login"].map(source => ({
        source: `/en${source}`,
        destination: `${APP_URL}/${source === "/login" ? "login" : "signup"}?lang=en`,
        permanent: false,
      })),

      /*
       * The audience pages moved under /solutions.
       *
       * `markyos_solutions_menu.md` §4: the header's "For studios" and "For
       * companies" became two of the three columns inside the Solutions
       * dropdown, and their pages moved with them. These were linked from
       * every page's header and footer for the whole of the site's life so
       * far, so they redirect permanently rather than 404.
       *
       * Written out per locale rather than as `/:lang(en|ar)/studios`,
       * because Arabic now has no locale segment — a parameterised source
       * cannot express "either /studios or /en/studios". `/ar/studios` is
       * listed too: proxy.ts would 301 it to `/studios` and this rule would
       * then fire, but naming it saves the reader a hop.
       *
       * Never relax these to `/:lang/studios`. Unconstrained, that also
       * matches `/solutions/studios` itself — lang binds to "solutions" — and
       * the page redirects to itself one level deeper, for ever.
       */
      { source: "/studios", destination: "/solutions/studios", statusCode: 301 },
      { source: "/companies", destination: "/solutions/companies", statusCode: 301 },
      { source: "/ar/studios", destination: "/solutions/studios", statusCode: 301 },
      { source: "/ar/companies", destination: "/solutions/companies", statusCode: 301 },
      { source: "/en/studios", destination: "/en/solutions/studios", statusCode: 301 },
      { source: "/en/companies", destination: "/en/solutions/companies", statusCode: 301 },

      /*
       * Editorial content moved off /resources.
       *
       * The page documents' §4 URL map puts the blog, the guides, the help
       * centre, the comparisons and the changelog at the top level, and
       * /resources keeps only the hub that routes to them. Shorter URLs are
       * easier to share and to say out loud, which for a help centre is the
       * whole job.
       *
       * These were in the header and the footer of every page, so they
       * redirect rather than 404. `/resources` itself still serves the hub.
       */
      { source: "/resources/blog", destination: "/blog", statusCode: 301 },
      { source: "/resources/blog/:slug", destination: "/blog/:slug", statusCode: 301 },
      { source: "/resources/guides", destination: "/guides", statusCode: 301 },
      { source: "/resources/guides/:slug", destination: "/guides/:slug", statusCode: 301 },
      { source: "/resources/help", destination: "/help", statusCode: 301 },
      { source: "/resources/help/:slug", destination: "/help/:slug", statusCode: 301 },
      { source: "/resources/compare", destination: "/compare", statusCode: 301 },
      { source: "/resources/changelog", destination: "/whats-new", statusCode: 301 },

      { source: "/en/resources/blog", destination: "/en/blog", statusCode: 301 },
      { source: "/en/resources/blog/:slug", destination: "/en/blog/:slug", statusCode: 301 },
      { source: "/en/resources/guides", destination: "/en/guides", statusCode: 301 },
      { source: "/en/resources/help", destination: "/en/help", statusCode: 301 },
      { source: "/en/resources/compare", destination: "/en/compare", statusCode: 301 },
      { source: "/en/resources/changelog", destination: "/en/whats-new", statusCode: 301 },

      /*
       * The feature pages exist now (copy v6, 9 Dec 2026), under
       * /platform/<feature>. The nine /solutions/<feature> pages they replace
       * move there for good, and three older aliases follow them.
       */
      ...[
        ["/solutions/client-projects", "/platform/studio-board"],
        ["/solutions/discovery", "/platform/discovery-forms"],
        ["/solutions/guideline-sites", "/platform/guideline-site"],
        ["/solutions/client-handoff", "/platform/handoff"],
        ["/solutions/brand-hub", "/platform/asset-library"],
        ["/solutions/tone-checker", "/platform/tone-checker"],
        ["/solutions/company-rollout", "/platform/viewers-sharing"],
        ["/solutions/leadership-alignment", "/platform/leadership-alignment"],
        ["/solutions/brand-voice", "/platform/brand-voice"],
        ["/platform/guideline-sites", "/platform/guideline-site"],
        ["/platform/team-and-sharing", "/platform/viewers-sharing"],
        ["/platform/bilingual", "/platform/arabic"],
        // Staging's v5 feature address for the analysis (before copy v6).
        ["/platform/brief-analysis", "/platform/ai-analysis"],
      ].flatMap(([from, to]) => [
        { source: from, destination: to, statusCode: 301 as const },
        // /ar/... in one hop rather than two (proxy 301 to /..., then this).
        { source: `/ar${from}`, destination: to, statusCode: 301 as const },
        { source: `/en${from}`, destination: `/en${to}`, statusCode: 301 as const },
      ]),
      // Brand Brain became Nabeeh (Site Copy v5.1 Part C Page 2).
      { source: "/platform/brand-brain", destination: "/platform/nabeeh", statusCode: 301 },
      { source: "/ar/platform/brand-brain", destination: "/platform/nabeeh", statusCode: 301 },
      { source: "/en/platform/brand-brain", destination: "/en/platform/nabeeh", statusCode: 301 },
    ];
  },
};

export default nextConfig;
