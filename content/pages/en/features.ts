import type { PageDoc } from "../types";
import { v7CapturePage, withBlockAfter } from "../v7";
import { HOME, PLATFORM, SOLUTION_TRAIL } from "./_shared";

/*
 * Sections 09–17 (/solutions/*) and 21–26 (/platform/*), English v7 copy.
 */

const PLATFORM_TRAIL = [HOME, PLATFORM];

export const featurePages: PageDoc[] = [
  /* ── 09 · Client projects ─────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/client-projects",
    shortTitle: "Client projects",
    title: "Client projects · Markyos",
    description:
      "Scan projects across discovery, design and delivery, and open the client workspace to pick up where the team left off.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "See the whole studio at a glance",
        body: "Scan projects across discovery, design and delivery. Open the client workspace to pick up where the team left off.",
        captureId: "S04",
        cta: { label: "Organize your projects", href: "/start?type=studio" },
      },
      {
        title: "Get ready for a client review",
        body: "Revisit the original brief, the decisions you agreed on and the guide taking shape. Keep call notes with the project for the next round.",
        captureId: "S02",
        cta: { label: "Create a project", href: "/start?type=studio" },
      },
    ],
  }),

  /* ── 10 · Discovery and brief analysis ────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/discovery",
    shortTitle: "Discovery and brief analysis",
    title: "Discovery and brief analysis · Markyos",
    description:
      "Build discovery forms clients answer without an account, organize the brief into ten sections, and turn answers into strategy.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Get past \"we want something modern\"",
        body: "Pick questions that reveal when people choose the product and what else they consider. Your client can answer through a link without creating an account.",
        captureId: "S14",
        cta: { label: "Build a discovery form", href: "/start?type=studio" },
      },
      {
        title: "Know what to ask next",
        body: "Include your call notes. Nabeeh organizes the brief into ten sections and flags gaps worth checking. The first analysis is included for each project within your plan limits.",
        captureId: "S10",
        cta: { label: "Review the brief", href: "/start?type=studio" },
      },
      {
        title: "Turn answers into a working strategy",
        body: "Trace a suggestion back to the brief, refine the wording and approve the draft you want in your strategy.",
        captureId: "S09",
        cta: { label: "Explore the strategy hub", href: "/platform/strategy-hub" },
      },
    ],
  }),

  /* ── 11 · Guideline sites ─────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/guideline-sites",
    shortTitle: "Guideline sites",
    title: "Guideline sites · Markyos",
    description:
      "Start with one of eight looks, choose from 16 sections, and put every rule beside the example.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Build a guide around the identity",
        body: "Start with one of eight looks. Choose from 16 sections, arrange the examples and adjust spacing to suit the brand.",
        captureId: "S11",
        cta: { label: "Build your guide", href: "/start?type=studio" },
      },
      {
        title: "Put the rule beside the example",
        body: "Show which logo works on a dark background and which belongs on white. Check the mobile preview before sharing the guide.",
        captureId: "S15",
        cta: { label: "Preview the guide", href: "/start?type=studio" },
      },
    ],
  }),

  /* ── 12 · Client handoff ──────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/client-handoff",
    shortTitle: "Client handoff",
    title: "Client handoff · Markyos",
    description:
      "Review final assets and open the guide with your client so their team can find every file without your help.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Make the last review count",
        body: "Check the final assets, then open the guide with your client. Can their team find the right logo, typeface and color values without your help?",
        captureId: "S12",
        cta: { label: "Review the guide", href: "/solutions/guideline-sites" },
      },
    ],
    closing: {
      title: "Ready to transfer ownership?",
      body: "During private beta, contact us with the project and intended owner. We'll help both sides complete the transfer and confirm access. Completed handoffs free up an active brand slot in Studio.",
      cta: { label: "Get handoff support", href: "/contact?topic=support" },
    },
  }),

  /* ── 13 · Brand hub ───────────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/brand-hub",
    shortTitle: "Brand hub",
    title: "Brand hub · Markyos",
    description:
      "Keep strategy, brand guidelines, approved assets, and Ask the Brand within reach of your whole team.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "From the reason to the right file",
        body: "Check who the brand serves, see the rule in the guide and download the approved asset. Keep all three within reach of the team.",
        captureId: "S05",
        cta: { label: "Create a brand hub", href: "/start?type=company" },
      },
      {
        title: "Need a line for a partner meeting?",
        body: "Ask how your team describes the product to a new partner. Check the answer against the hub and fill in any missing guidance for next time.",
        captureId: "S16",
        cta: { label: "Ask your brand", href: "/start?type=company" },
      },
    ],
  }),

  /* ── 14 · Voice checker ───────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/tone-checker",
    shortTitle: "Voice checker",
    title: "Voice checker · Markyos",
    description:
      "Paste a draft, choose a channel, and see how it scores against your voice guidelines with clear reasons.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Would your team say it that way?",
        body: "Paste the draft and choose a channel. See how it scores against your voice guidelines and which phrases deserve a second look.",
        captureId: "S06",
        cta: { label: "Check a draft", href: "/start?type=company" },
      },
      {
        title: "Keep the facts as you refine the voice",
        body: "Compare the original and the proposed rewrite. Check names, timing and promises before using the version that fits your audience.",
        captureId: "S17",
        cta: { label: "See company plans", href: "/pricing" },
      },
    ],
  }),

  /* ── 15 · Team access ─────────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/company-rollout",
    shortTitle: "Team access",
    title: "Team access · Markyos",
    description:
      "Make the guide available across the company and give each department a useful starting page.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Make the guide available across the company",
        body: "Start free with one editor and up to 25 viewers. Give the people maintaining the brand editing access and everyone else a place to look things up.",
        captureId: "S18",
        cta: { label: "Invite your team", href: "/start?type=company" },
      },
      {
        title: "Give each department a useful starting page",
        body: "Put the pitch and presentation logo in front of sales. Give support reply examples and preferred terms. Both views draw on the same source material.",
        captureId: "S19",
        cta: { label: "Explore department pages", href: "/platform/viewers-sharing" },
      },
    ],
  }),

  /* ── 16 · Leadership alignment ────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/leadership-alignment",
    shortTitle: "Leadership alignment",
    title: "Leadership alignment · Markyos",
    description:
      "Collect individual answers across leadership before the meeting so you spend meeting time on decisions.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Ask the same question across leadership",
        body: "Have each lead describe your most important customer and why they choose you. Collect individual answers before the meeting.",
        captureId: "S20",
        cta: { label: "Prepare the questionnaire", href: "/start?type=company" },
      },
      {
        title: "Use meeting time for decisions",
        body: "If one lead names price and another names service, decide what actually drives the purchase. Capture the conclusion in your strategy. Your first alignment report is free.",
        captureId: "S13",
        cta: { label: "Compare responses", href: "/start?type=company" },
      },
    ],
  }),

  /* ── 17 · Brand voice ─────────────────────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/brand-voice",
    shortTitle: "Brand voice",
    title: "Brand voice · Markyos",
    description:
      "Show writers what your voice sounds like with real examples and keep product names consistent in both languages.",
    breadcrumbs: SOLUTION_TRAIL,
    sections: [
      {
        title: "Show writers what \"friendly\" means",
        body: "Pair a welcome message with a complaint response. Document where a conversational tone fits and when the team should be more formal.",
        captureId: "S21",
        cta: { label: "Define your voice", href: "/start?type=company" },
      },
      {
        title: "Keep product names consistent",
        body: "Record the preferred term in each language and add an example sentence. Give every writer a reference before the campaign goes live.",
        captureId: "S22",
        cta: { label: "Add a term", href: "/start?type=company" },
      },
    ],
  }),

  /* ── 21 · Strategy hub ────────────────────────────────────────────────── */
  v7CapturePage({
    path: "/platform/strategy-hub",
    shortTitle: "Strategy hub",
    title: "Strategy hub · Markyos",
    description:
      "Make strategy useful in every campaign review and move from research to approved decisions.",
    breadcrumbs: PLATFORM_TRAIL,
    sections: [
      {
        title: "Make strategy useful in a campaign review",
        body: "Record who you serve, what matters to them and why they choose you. Check the next campaign promise against that position.",
        captureId: "S23",
        cta: { label: "Define your positioning", href: "/start" },
      },
      {
        title: "Move from research to a decision",
        body: "Review a proposed strategy section beside the answer that inspired it. Edit the draft before adding it to your shared strategy.",
        captureId: "S09",
        cta: { label: "Review suggestions", href: "/start" },
      },
    ],
  }),

  /* ── 22 · Asset library ───────────────────────────────────────────────── */
  v7CapturePage({
    path: "/platform/assets",
    shortTitle: "Asset library",
    title: "Asset library · Markyos",
    description:
      "Keep primary, monochrome and reversed logos together and keep linked guide sections current.",
    breadcrumbs: PLATFORM_TRAIL,
    sections: [
      {
        title: "Help everyone pick the right logo",
        body: "Keep primary, monochrome and reversed versions together. Name each file for its intended use so the next person knows what to download.",
        captureId: "S24",
        cta: { label: "Add brand assets", href: "/start" },
      },
      {
        title: "Keep linked sections current",
        body: "Update the library file and check it in the guide. Anyone working from an older download will still need the new file.",
        captureId: "S07",
        cta: { label: "Explore guidelines", href: "/solutions/guideline-sites" },
      },
    ],
  }),

  /* ── 23 · Visual identity ─────────────────────────────────────────────── */
  v7CapturePage({
    path: "/platform/visual-identity",
    shortTitle: "Visual identity",
    title: "Visual identity · Markyos",
    description:
      "Give every color a purpose and preview Arabic and Latin typography side by side.",
    breadcrumbs: PLATFORM_TRAIL,
    sections: [
      {
        title: "Give every color a purpose",
        body: "Set the primary and supporting palette. Record the values designers and developers need and show where each color belongs.",
        captureId: "S25",
        cta: { label: "Build your palette", href: "/start" },
      },
      {
        title: "Pair Arabic and Latin type",
        body: "Preview a headline and a paragraph in both scripts. Compare weight, size and spacing before documenting your type choices.",
        captureId: "S26",
        cta: { label: "Open Type Lab", href: "/start" },
      },
    ],
  }),

  /* ── 24 · Mockup builder ──────────────────────────────────────────────── */
  v7CapturePage({
    path: "/platform/mockup-builder",
    shortTitle: "Mockup builder",
    title: "Mockup builder · Markyos",
    description:
      "Choose your approved logo and describe a scene so AI creates the setting and Markyos places your logo in it.",
    breadcrumbs: PLATFORM_TRAIL,
    sections: [
      {
        title: "Show the client how the identity could look in use",
        body: "Choose the approved logo and describe a scene, such as a coffee cup on a wooden counter. AI creates the setting. Markyos places your logo in it.",
        captureId: "S27",
        cta: { label: "Create a mockup", href: "/start" },
      },
    ],
  }),

  /* ── 25 · AI connections ──────────────────────────────────────────────── */
  /*
   * Pre-launch pass, 19 Dec 2026. The first CTA said "open connection
   * settings" and went to sign-up; the second went to /guides, which has no
   * guides yet; the third to a Help Center with no article on this. The
   * settings live at app.markyos.com/w/<brand>/settings, so there is no
   * deep link that works without an account: the CTAs now say what they do.
   * The steps are the product's own (markyos-frontend,
   * src/features/settings/connect-steps-copy.ts, checked 14 Dec 2026), cut
   * to the four every app shares. ChatGPT and Claude are the two apps it
   * documents; the connection reads and cannot change the brand.
   */
  withBlockAfter(
    v7CapturePage({
      path: "/platform/mcp",
      shortTitle: "AI connections",
      title: "AI connections via MCP · Markyos",
      description:
        "Connect ChatGPT or Claude to Markyos over MCP so they can read your approved strategy, voice and terms. Read-only, on paid plans.",
      breadcrumbs: PLATFORM_TRAIL,
      sections: [
        {
          title: "Give your AI assistant brand context",
          body: "Connect ChatGPT or Claude to your brand so it can read your approved strategy, voice, terms and identity while you work. The brand owner sets it up from the brand’s settings in Markyos. Available on paid plans.",
          captureId: "S28",
          cta: { label: "Create an account", href: "/start" },
          secondaryCta: { label: "Log in to connect", href: "/login" },
        },
        {
          title: "Check the connection with a familiar term",
          body: "Ask for the approved English product name and compare the answer with your glossary. The connection reads your brand and can’t change it. You update approved content inside Markyos.",
          captureId: "S29",
          cta: { label: "Get help connecting", href: "/contact?topic=support" },
        },
      ],
    }),
    0,
    {
      kind: "steps",
      id: "connect",
      title: "Connect in four steps",
      items: [
        { title: "Copy the address", body: "In Markyos, open your brand’s Settings, go to AI Connector and copy the server address." },
        { title: "Add it to your AI app", body: "In ChatGPT, add a custom MCP server. In Claude, add a custom connector. Paste the address." },
        { title: "Choose the brand", body: "When the app asks you to sign in, Markyos opens. Sign in, choose the brand and select Allow." },
        { title: "Check it works", body: "In a new chat, ask it to read the brand overview from Markyos." },
      ],
      note: "ChatGPT and Claude rename their menus often, so the setup panel in Markyos keeps the exact steps for each app. In a company workspace, an admin may need to allow custom connectors first.",
    },
  ),

  /* ── 26 · Sharing and viewers ─────────────────────────────────────────── */
  v7CapturePage({
    path: "/platform/viewers-sharing",
    shortTitle: "Sharing and viewers",
    title: "Sharing and viewers · Markyos",
    description:
      "Share the right level of access and point teammates to Ask the Brand for everyday questions.",
    breadcrumbs: PLATFORM_TRAIL,
    sections: [
      {
        title: "Share the right level of access",
        body: "Choose whether a teammate needs to edit the brand or simply use it. Review their role when responsibilities change.",
        captureId: "S18",
        cta: { label: "Review members", href: "/start?type=company" },
      },
      {
        title: "Make common answers easy to find",
        body: "Point teammates to Ask the Brand for questions about products and terminology. They can check the guidance before using the answer.",
        captureId: "S16",
        cta: { label: "Open the brand hub", href: "/solutions/brand-hub" },
      },
    ],
  }),
];
