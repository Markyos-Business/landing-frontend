/*
 * Routes built from site copy v5.3 with their own folders under
 * src/app/[lang]/, rather than from the page registry. The sitemap lists
 * them; both editions exist for each.
 */
export const V5_ROUTES: readonly { path: string; priority: number }[] = [
  { path: "/pricing", priority: 0.9 },
  { path: "/solutions", priority: 0.8 },
  { path: "/roadmap", priority: 0.5 },
  { path: "/security", priority: 0.5 },
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/resources", priority: 0.6 },
  { path: "/solutions/studios", priority: 0.8 },
  { path: "/solutions/freelancers", priority: 0.8 },
  { path: "/solutions/companies", priority: 0.8 },
  { path: "/platform", priority: 0.8 },
  { path: "/platform/brand-brain", priority: 0.8 },
  { path: "/platform/arabic", priority: 0.7 },
  ...[
    "discovery-forms", "brief-analysis", "strategy-hub", "moodboards", "asset-library", "guideline-sites", "studio-board",
    "handoff", "brand-voice", "tone-checker", "leadership-alignment", "team-and-sharing", "mockups",
  ].map((slug) => ({ path: `/platform/${slug}`, priority: 0.7 })),
];
