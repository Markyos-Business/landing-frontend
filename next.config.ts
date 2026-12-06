import type { NextConfig } from "next";
import { APP_URL } from "./src/lib/appUrls";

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
    remotePatterns: [
      { protocol: "https", hostname: "api.markyos.com", pathname: "/media/**", search: "" },
      { protocol: "https", hostname: "api-staging.markyos.com", pathname: "/media/**", search: "" },
      // Where the platform serves media when cloud storage is on (a Spaces or
      // CDN host): CONTENT_MEDIA_HOSTS=cdn.example.com,other.example.com
      ...(process.env.CONTENT_MEDIA_HOSTS ?? "")
        .split(",")
        .map((host) => host.trim())
        .filter(Boolean)
        .map((hostname) => ({ protocol: "https" as const, hostname, pathname: "/**", search: "" })),
    ],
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
      // `/start` is the site's own first sign-up screen since v5.3.
      ...["/signup", "/register", "/login"].map(source => ({
        source,
        destination: `${APP_URL}/${source === "/login" ? "login" : "signup"}`,
        permanent: false,
      })),
      // The English edition's old auth paths (/en/start was a live CTA before
      // the CTAs linked straight to the platform): same targets, in English.
      ...["/signup", "/register", "/login"].map(source => ({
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
       * The feature pages landed (site copy v5.3 Part C), so the old
       * placeholders that pointed /platform/* back at /solutions/* are gone
       * and the move runs the other way: each old /solutions/ detail page
       * 301s to the feature page that replaced it, in both editions.
       * `/platform/bilingual` was a wrong link in old copy; the page has
       * always been /platform/arabic.
       */
      ...[
        ["/solutions/discovery", "/platform/discovery-forms"],
        ["/solutions/client-handoff", "/platform/handoff"],
        ["/solutions/client-projects", "/platform/studio-board"],
        ["/solutions/guideline-sites", "/platform/guideline-sites"],
        ["/solutions/brand-hub", "/platform/asset-library"],
        ["/solutions/brand-voice", "/platform/brand-voice"],
        ["/solutions/tone-checker", "/platform/tone-checker"],
        ["/solutions/leadership-alignment", "/platform/leadership-alignment"],
        ["/solutions/company-rollout", "/platform/team-and-sharing"],
        ["/platform/bilingual", "/platform/arabic"],
      ].flatMap(([from, to]) => [
        { source: from, destination: to, statusCode: 301 },
        { source: `/ar${from}`, destination: to, statusCode: 301 },
        { source: `/en${from}`, destination: `/en${to}`, statusCode: 301 },
      ]),
    ];
  },
};

export default nextConfig;
