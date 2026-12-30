import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, PLATFORM, SOLUTION_TRAIL } from "./_shared";

/*
 * Sections 09–17 (/solutions/*) and 21–26 (/platform/*), English v7 copy.
 * Mirrors Arabic 1:1: sequential workflows use Feedbarn numbered hairline steps;
 * feature & capability pages use Holdfast alternating asymmetric rows.
 */

const PLATFORM_TRAIL = [HOME, PLATFORM];

export const featurePages: PageDoc[] = [
  /* ── 09 · Client projects (Holdfast rows) ─────────────────────────────── */
  v7CapturePage({
    path: "/solutions/client-projects",
    shortTitle: "Client projects",
    title: "Client projects · Markyos",
    description:
      "Scan projects across discovery, design and delivery, and open the client workspace to pick up where the team left off.",
    breadcrumbs: SOLUTION_TRAIL,
    header: {
      title: "Client projects, without the back and forth",
      leadStrong: "Every client at its stage, and every decision in context.",
      lead: "Open any project from one studio board and pick up right where the team left off.",
    },
    sections: [
      {
        tag: "Studio board",
        title: "See the whole studio at a glance",
        body: "Scan projects across discovery, design and delivery. Open the client workspace to pick up where the team left off.",
        captureId: "S04",
        cta: { label: "Organize your projects", href: "/start?type=studio" },
      },
      {
        tag: "Project context",
        title: "Get ready for a client review",
        body: "Revisit the original brief, the decisions you agreed on and the guide taking shape. Keep call notes with the project for the next round.",
        captureId: "S02",
        cta: { label: "Create a project", href: "/start?type=studio" },
      },
    ],
  }),

  /* ── 10 · Discovery and brief analysis (Feedbarn numbered steps 01–03) ── */
  v7CapturePage({
    path: "/solutions/discovery",
    shortTitle: "Discovery and brief analysis",
    title: "Discovery and brief analysis · Markyos",
    description:
      "Build discovery forms clients answer without an account, organize the brief into ten sections, and turn answers into strategy.",
    breadcrumbs: SOLUTION_TRAIL,
    variant: "steps",
    hero: {
      eyebrow: "Discovery & brief analysis",
      title: "Spot brief contradictions before you sketch a single logo",
      highlight: "before you sketch",
      lead: "Send a discovery form clients can answer without creating an account, add your call notes, and let Nabeeh organize the brief into ten sections flagging contradictions and missing answers.",
      primary: { label: "Build a discovery form free", href: "/start?type=studio" },
      secondary: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
      note: "First brief analysis included free per project",
      captureId: "S01",
    },
    header: {
      title: "Three steps from first question to strategy",
      leadStrong: "Discovery, brief analysis, and strategy drafts in one flow.",
      lead: "Each step runs in order so you start designing on clear decisions.",
    },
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
    closing: {
      title: "Start your next project with sharper questions",
      body: "Your first brief analysis per project is included, and every paid plan starts with a 14-day free trial.",
      cta: { label: "Build a discovery form", href: "/start?type=studio" },
      secondaryCta: { label: "Compare plans", href: "/pricing" },
    },
  }),

  /* ── 11 · Guideline sites (Holdfast rows) ─────────────────────────────── */
  v7CapturePage({
    path: "/solutions/guideline-sites",
    shortTitle: "Guideline sites",
    title: "Guideline sites · Markyos",
    description:
      "Start with one of eight looks, choose from 16 sections, and put every rule beside the example.",
    breadcrumbs: SOLUTION_TRAIL,
    header: {
      title: "A brand guide people actually open",
      leadStrong: "Eight looks and 16 sections connected straight to your project files.",
      lead: "Show every rule beside its example and preview on mobile before sharing.",
    },
    sections: [
      {
        tag: "Looks & sections",
        title: "Build a guide around the identity",
        body: "Start with one of eight looks. Choose from 16 sections, arrange the examples and adjust spacing to suit the brand.",
        captureId: "S11",
        cta: { label: "Build your guide", href: "/start?type=studio" },
      },
      {
        tag: "Rules & examples",
        title: "Put the rule beside the example",
        body: "Show which logo works on a dark background and which belongs on white. Check the mobile preview before sharing the guide.",
        captureId: "S15",
        cta: { label: "Preview the guide", href: "/start?type=studio" },
      },
    ],
  }),

  /* ── 12 · Client handoff (Feedbarn steps) ─────────────────────────────── */
  v7CapturePage({
    path: "/solutions/client-handoff",
    shortTitle: "Client handoff",
    title: "Client handoff · Markyos",
    description:
      "Review final assets and open the guide with your client so their team can find every file without your help.",
    breadcrumbs: SOLUTION_TRAIL,
    variant: "steps",
    header: {
      title: "Hand over a brand ready to run",
      leadStrong: "The guide and approved files together in one link your client owns.",
      lead: "Walk through final assets together before transferring ownership.",
    },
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

  /* ── 13 · Brand hub (Holdfast rows) ───────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/brand-hub",
    shortTitle: "Brand hub",
    title: "Brand hub · Markyos",
    description:
      "Keep strategy, brand guidelines, approved assets, and Ask the Brand within reach of your whole team.",
    breadcrumbs: SOLUTION_TRAIL,
    header: {
      title: "One home for everyday brand decisions",
      leadStrong: "Strategy, guidelines, and approved assets within reach of every team.",
      lead: "Check who you serve, download the right file, and answer quick questions from the hub.",
    },
    sections: [
      {
        tag: "Single hub",
        title: "From the reason to the right file",
        body: "Check who the brand serves, see the rule in the guide and download the approved asset. Keep all three within reach of the team.",
        captureId: "S05",
        cta: { label: "Create a brand hub", href: "/start?type=company" },
      },
      {
        tag: "Ask the Brand",
        title: "Need a line for a partner meeting?",
        body: "Ask how your team describes the product to a new partner. Check the answer against the hub and fill in any missing guidance for next time.",
        captureId: "S16",
        cta: { label: "Ask your brand", href: "/start?type=company" },
      },
    ],
  }),

  /* ── 14 · Voice checker (Holdfast rows) ───────────────────────────────── */
  v7CapturePage({
    path: "/solutions/tone-checker",
    shortTitle: "Voice checker",
    title: "Voice checker · Markyos",
    description:
      "Paste a draft, choose a channel, and see how it scores against your voice guidelines with clear reasons.",
    breadcrumbs: SOLUTION_TRAIL,
    hero: {
      eyebrow: "Voice checker",
      title: "Check every message against your brand voice before sending",
      highlight: "your brand voice",
      lead: "Paste any customer reply, email, or post and pick the channel. Nabeeh compares it against your approved tone and glossary, explaining every suggested edit while keeping every fact intact.",
      primary: { label: "Check your first draft free", href: "/start?type=company" },
      secondary: { label: "Compare plans", href: "/pricing" },
      note: "25 quick voice checks a month included free",
      captureId: "S06",
    },
    header: {
      title: "Compare proposed rewrites side by side",
      leadStrong: "Every edit cites the exact rule from your voice guide.",
      lead: "Keep names, timing, and promises intact while refining the tone for your audience.",
    },
    sections: [
      {
        tag: "Side-by-side rewrite",
        title: "Keep the facts as you refine the voice",
        body: "Compare the original and the proposed rewrite. Check names, timing and promises before using the version that fits your audience.",
        captureId: "S17",
        cta: { label: "See company plans", href: "/pricing" },
      },
    ],
    closing: {
      title: "Test your voice on a real message today",
      body: "Start free with 25 quick checks a month, or move to Company for 1,000 monthly checks.",
      cta: { label: "Check a draft now", href: "/start?type=company" },
      secondaryCta: { label: "Explore brand voice", href: "/solutions/brand-voice" },
    },
  }),

  /* ── 15 · Team access (Holdfast rows) ─────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/company-rollout",
    shortTitle: "Team access",
    title: "Team access · Markyos",
    description:
      "Make the guide available across the company and give each department a useful starting page.",
    breadcrumbs: SOLUTION_TRAIL,
    header: {
      title: "Roll out the brand across every department",
      leadStrong: "Clear roles and tailored starting pages for sales, support, and marketing.",
      lead: "Start free with one editor and up to 25 viewers and expand as your team grows.",
    },
    sections: [
      {
        tag: "Roles & access",
        title: "Make the guide available across the company",
        body: "Start free with one editor and up to 25 viewers. Give the people maintaining the brand editing access and everyone else a place to look things up.",
        captureId: "S18",
        cta: { label: "Invite your team", href: "/start?type=company" },
      },
      {
        tag: "Department pages",
        title: "Give each department a useful starting page",
        body: "Put the pitch and presentation logo in front of sales. Give support reply examples and preferred terms. Both views draw on the same source material.",
        captureId: "S19",
        cta: { label: "Explore department pages", href: "/platform/viewers-sharing" },
      },
    ],
  }),

  /* ── 16 · Leadership alignment (Feedbarn numbered steps 01–02) ────────── */
  v7CapturePage({
    path: "/solutions/leadership-alignment",
    shortTitle: "Leadership alignment",
    title: "Leadership alignment · Markyos",
    description:
      "Collect individual answers across leadership before the meeting so you spend meeting time on decisions.",
    breadcrumbs: SOLUTION_TRAIL,
    variant: "steps",
    header: {
      title: "Align leadership before writing the strategy",
      leadStrong: "Collect individual answers first, then start the meeting at the gap.",
      lead: "Your first alignment report is free so you spend meeting time on real decisions.",
    },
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

  /* ── 17 · Brand voice (Holdfast rows) ─────────────────────────────────── */
  v7CapturePage({
    path: "/solutions/brand-voice",
    shortTitle: "Brand voice",
    title: "Brand voice · Markyos",
    description:
      "Show writers what your voice sounds like with real examples and keep product names consistent in both languages.",
    breadcrumbs: SOLUTION_TRAIL,
    header: {
      title: "One clear voice across every channel",
      leadStrong: "Real examples and a shared bilingual glossary that remove guesswork.",
      lead: "Document when to be conversational and when to be formal in both languages.",
    },
    sections: [
      {
        tag: "Voice examples",
        title: "Show writers what \"friendly\" means",
        body: "Pair a welcome message with a complaint response. Document where a conversational tone fits and when the team should be more formal.",
        captureId: "S21",
        cta: { label: "Define your voice", href: "/start?type=company" },
      },
      {
        tag: "Bilingual glossary",
        title: "Keep product names consistent",
        body: "Record the preferred term in each language and add an example sentence. Give every writer a reference before the campaign goes live.",
        captureId: "S22",
        cta: { label: "Add a term", href: "/start?type=company" },
      },
    ],
  }),

  /* ── 21 · Strategy hub (Holdfast rows) ────────────────────────────────── */
  v7CapturePage({
    path: "/platform/strategy-hub",
    shortTitle: "Strategy hub",
    title: "Strategy hub · Markyos",
    description:
      "Make strategy useful in every campaign review and move from research to approved decisions.",
    breadcrumbs: PLATFORM_TRAIL,
    header: {
      title: "Strategy you actually use in decisions",
      leadStrong: "Positioning, audience, and source-linked drafts in one workspace.",
      lead: "Review every suggestion beside the answer that inspired it before approving.",
    },
    sections: [
      {
        tag: "Positioning",
        title: "Make strategy useful in a campaign review",
        body: "Record who you serve, what matters to them and why they choose you. Check the next campaign promise against that position.",
        captureId: "S23",
        cta: { label: "Define your positioning", href: "/start" },
      },
      {
        tag: "Draft review",
        title: "Move from research to a decision",
        body: "Review a proposed strategy section beside the answer that inspired it. Edit the draft before adding it to your shared strategy.",
        captureId: "S09",
        cta: { label: "Review suggestions", href: "/start" },
      },
    ],
  }),

  /* ── 22 · Asset library (Holdfast rows) ───────────────────────────────── */
  v7CapturePage({
    path: "/platform/assets",
    shortTitle: "Asset library",
    title: "Asset library · Markyos",
    description:
      "Keep primary, monochrome and reversed logos together and keep linked guide sections current.",
    breadcrumbs: PLATFORM_TRAIL,
    header: {
      title: "One approved asset library",
      leadStrong: "One right version of every logo, typeface, and brand file.",
      lead: "Replace a file once in the library so every linked section in the guide reflects it.",
    },
    sections: [
      {
        tag: "Organized logos",
        title: "Help everyone pick the right logo",
        body: "Keep primary, monochrome and reversed versions together. Name each file for its intended use so the next person knows what to download.",
        captureId: "S24",
        cta: { label: "Add brand assets", href: "/start" },
      },
      {
        tag: "Linked updates",
        title: "Keep linked sections current",
        body: "Update the library file and check it in the guide. Anyone working from an older download will still need the new file.",
        captureId: "S07",
        cta: { label: "Explore guidelines", href: "/solutions/guideline-sites" },
      },
    ],
  }),

  /* ── 23 · Visual identity (Holdfast rows) ─────────────────────────────── */
  v7CapturePage({
    path: "/platform/visual-identity",
    shortTitle: "Visual identity",
    title: "Visual identity · Markyos",
    description:
      "Give every color a purpose and preview Arabic and Latin typography side by side.",
    breadcrumbs: PLATFORM_TRAIL,
    header: {
      title: "Color and bilingual type, side by side",
      leadStrong: "Test palette roles and pair Arabic with Latin typography before publishing.",
      lead: "Keep every value designers and developers need in one reference.",
    },
    sections: [
      {
        tag: "Color palette",
        title: "Give every color a purpose",
        body: "Set the primary and supporting palette. Record the values designers and developers need and show where each color belongs.",
        captureId: "S25",
        cta: { label: "Build your palette", href: "/start" },
      },
      {
        tag: "Type Lab",
        title: "Pair Arabic and Latin type",
        body: "Preview a headline and a paragraph in both scripts. Compare weight, size and spacing before documenting your type choices.",
        captureId: "S26",
        cta: { label: "Open Type Lab", href: "/start" },
      },
    ],
  }),

  /* ── 24 · Mockup builder (Holdfast row) ───────────────────────────────── */
  v7CapturePage({
    path: "/platform/mockup-builder",
    shortTitle: "Mockup builder",
    title: "Mockup builder · Markyos",
    description:
      "Choose your approved logo and describe a scene so AI creates the setting and Markyos places your logo in it.",
    breadcrumbs: PLATFORM_TRAIL,
    header: {
      title: "Mockups with your real approved logo",
      leadStrong: "AI creates the setting, and Markyos places your approved logo in it.",
      lead: "Preview how the identity lives in the real world before sending anything to print.",
    },
    sections: [
      {
        tag: "Scene preview",
        title: "Show the client how the identity could look in use",
        body: "Choose the approved logo and describe a scene, such as a coffee cup on a wooden counter. AI creates the setting. Markyos places your logo in it.",
        captureId: "S27",
        cta: { label: "Create a mockup", href: "/start" },
      },
    ],
  }),

  /* ── 25 · AI connections (Feedbarn numbered steps 01–02) ──────────────── */
  v7CapturePage({
    path: "/platform/mcp",
    shortTitle: "AI connections",
    title: "AI connections via MCP · Markyos",
    description:
      "Let your compatible MCP AI assistant work from your approved brand on paid plans.",
    breadcrumbs: PLATFORM_TRAIL,
    variant: "steps",
    hero: {
      eyebrow: "MCP · It suggests, you decide",
      title: "Connect your AI tools to your brand hub",
      highlight: "brand hub",
      lead: "Let ChatGPT and Claude read your approved terms and voice guidelines through MCP. Choose a topic to see an example.",
      primary: { label: "Open connection settings", href: "/start" },
      secondary: { label: "Setup guide", href: "/guides" },
      note: "Included on paid plans",
      captureId: "S28",
    },
    header: {
      title: "Verify the connection before rolling it out",
      leadStrong: "Test with a familiar brand term first.",
      lead: "Connected tools read your written brand, and nothing in it changes without your approval.",
    },
    sections: [
      {
        title: "Check the connection with a familiar term",
        body: "Ask for the approved English product name and compare the result with your glossary. If the tool suggests a Strategy change, you'll find it in Drafts, waiting for your decision.",
        captureId: "S29",
        cta: { label: "Setup guide", href: "/guides" },
        secondaryCta: { label: "Troubleshoot a connection", href: "/help" },
      },
    ],
    closing: {
      title: "Keep every AI tool reading from the same source",
      body: "MCP connections are included on paid plans with a 14-day free trial and no card required.",
      cta: { label: "Start your free trial", href: "/start" },
      secondaryCta: { label: "Compare plans", href: "/pricing" },
    },
  }),

  /* ── 26 · Sharing and viewers (Holdfast rows) ─────────────────────────── */
  v7CapturePage({
    path: "/platform/viewers-sharing",
    shortTitle: "Sharing and viewers",
    title: "Sharing and viewers · Markyos",
    description:
      "Share what each person needs and point teammates to Ask the Brand for everyday questions.",
    breadcrumbs: PLATFORM_TRAIL,
    header: {
      title: "Clear permissions and answers for your team",
      leadStrong: "Choose who edits and who views, and review roles at any time.",
      lead: "Point teammates to Ask the Brand for everyday questions about products and terms.",
    },
    sections: [
      {
        tag: "Members & roles",
        title: "Share the right level of access",
        body: "Choose whether a teammate needs to edit the brand or simply use it. Review their role when responsibilities change.",
        captureId: "S18",
        cta: { label: "Review members", href: "/start?type=company" },
      },
      {
        tag: "Ask the Brand",
        title: "Make common answers easy to find",
        body: "Point teammates to Ask the Brand for questions about products and terminology. They can check the guidance before using the answer.",
        captureId: "S16",
        cta: { label: "Open the brand hub", href: "/solutions/brand-hub" },
      },
    ],
  }),
];
