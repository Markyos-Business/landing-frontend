import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, SOLUTIONS } from "./_shared";

/*
 * Solutions & audience pages (Sections 05–08) — English v7.
 * Mirrors Arabic 1:1 with Gantryline 2x2 hairline bento + Holdfast alternating rows.
 */

const hub: PageDoc = {
  path: "/solutions",
  shortTitle: "Solutions",
  title: "Solutions · Markyos",
  description:
    "Find your starting point for freelance projects, studio workflows, and company brand hubs.",
  breadcrumbs: [HOME],
  priority: 0.9,
  blocks: [
    {
      kind: "splitHero",
      eyebrow: "Markyos solutions",
      title: "Choose a path that fits how you work today",
      highlight: "how you work",
      lead: "Whether you are a freelancer preparing for a client call, a studio managing multiple brand engagements, or a company giving every team one trusted reference, Markyos organizes the workflow end to end.",
      primary: { label: "For studios", href: "/solutions/studios" },
      secondary: { label: "For companies", href: "/solutions/companies" },
      note: "Start free, no card required",
      captureId: "S04",
    },
    {
      kind: "hairlineBento",
      title: "Solutions for every team and role",
      leadStrong: "A clear workflow for studios and freelancers, and a live hub for company teams.",
      lead: "Jump straight to the track that matches your current project to see the tools built for it.",
      primary: { label: "For freelancers", href: "/solutions/freelancers" },
      secondary: { label: "Compare plans", href: "/pricing" },
      cells: [
        {
          title: "Studios and agencies",
          body: "Track every client stage, keep the reasoning with the work, and hand over a live guide.",
          visual: "team",
          meta: ["Studio board", "10 active brands", "Guided client handoff"],
          link: { label: "Explore studio solutions", href: "/solutions/studios" },
        },
        {
          title: "Freelancers",
          body: "Walk into client calls with sharper questions and build brand guides in less time.",
          visual: "filter",
          meta: ["discovery: ready", "analysis: 10 sections", "client project"],
          link: { label: "Explore freelancer solutions", href: "/solutions/freelancers" },
        },
        {
          title: "Companies and brand teams",
          body: "Bring approved files and preferred terms into one hub your team opens every day.",
          visual: "toggles",
          meta: ["Dedicated department pages", "Unlimited viewers on Company"],
          link: { label: "Explore company solutions", href: "/solutions/companies" },
        },
        {
          title: "Voice check and alignment",
          body: "Compare leadership answers before writing, and check drafts against your voice.",
          visual: "bars",
          meta: ["Alignment", "Voice", "Glossary"],
          link: { label: "Explore voice checker", href: "/solutions/tone-checker" },
        },
      ],
    },
    {
      kind: "hairlineRows",
      title: "From building the brand to using it every day",
      leadStrong: "A brand doesn't end when a PDF lands in an inbox.",
      lead: "The same live workspace a studio builds becomes the brand hub the company relies on daily.",
      rows: [
        {
          tag: "Companies",
          title: "Putting a brand to work?",
          body: "Bring the team together around approved files and a shared voice. Test your guidelines on a message you need to send today.",
          captureId: "S05",
          cta: { label: "For companies", href: "/solutions/companies" },
        },
        {
          tag: "Voice checker",
          title: "Try a message from today's queue",
          body: "Remove the customer's details, paste a real reply, and review Nabeeh's feedback with the rule behind every suggestion before sending.",
          captureId: "S06",
          cta: { label: "Try voice checker", href: "/solutions/tone-checker" },
        },
      ],
    },
    {
      kind: "cta",
      title: "Try Markyos on a real project",
      lead: "Start free with one brand or try any paid plan for 14 days without a card.",
      buttons: [
        { label: "I design for clients", href: "/start?type=studio" },
        { label: "I manage a company brand", href: "/start?type=company" },
      ],
    },
  ],
};

const freelancers = v7CapturePage({
  path: "/solutions/freelancers",
  shortTitle: "Freelancers",
  title: "For freelancers · Markyos",
  description:
    "Make the most of your next client call and give the work a polished home.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  hero: {
    eyebrow: "For freelancers",
    title: "Walk into your next client call with sharper questions",
    highlight: "sharper questions",
    lead: "Send a discovery form before the call, let Nabeeh surface contradictions and missing answers, and turn the project into a polished brand guide without repetitive layout work.",
    primary: { label: "Start your first project free", href: "/start?type=freelancer" },
    secondary: { label: "Compare plans", href: "/pricing" },
    note: "One active brand free, no card required",
    captureId: "S14",
  },
  bento: {
    title: "From first question to polished handoff",
    leadStrong: "Everything an independent designer needs to run projects with studio rigor.",
    lead: "Keep discovery, brief analysis, and live guidelines in one place your client can actually use.",
    cells: [
      {
        title: "No-account client discovery",
        body: "Share a direct link so your client answers at their own pace, saved straight inside the project.",
        visual: "filter",
        meta: ["discovery: ready", "no client signup", "client project"],
      },
      {
        title: "Ten-section brief analysis",
        body: "Nabeeh flags contradictions and open questions before you spend hours on the wrong direction.",
        visual: "bars",
        meta: ["Audience", "Position", "Gaps"],
      },
      {
        title: "Live guideline sites",
        body: "Start from eight looks and 16 sections, and preview colors and type on mobile before sharing.",
        visual: "toggles",
        meta: ["Mobile preview before sharing", "Arabic & English guides"],
      },
      {
        title: "Scale as projects overlap",
        body: "Start free with one active brand, and upgrade to three active brands whenever your roster grows.",
        visual: "team",
        meta: ["Freelancer plan", "3 active brands", "Clean client handoff"],
      },
    ],
  },
  header: {
    title: "How every client project moves forward",
    leadStrong: "From brief analysis to a brand guide that impresses your client.",
    lead: "Carry what you agree on during the call straight into strategy drafts and live guidelines.",
  },
  sections: [
    {
      tag: "Discovery & analysis",
      title: "Make the most of your next client call",
      body: "A premium product for students could mean several things. Let Nabeeh flag the open question so you can ask what a student would actually pay.",
      captureId: "S10",
      cta: { label: "Start a client project", href: "/start?type=freelancer" },
    },
    {
      tag: "Guideline site",
      title: "Give the work a polished home",
      body: "Choose how to present the palette and type system. Preview the guide through your client's eyes before you share it.",
      captureId: "S11",
      cta: { label: "Build a brand guide", href: "/solutions/guideline-sites" },
    },
  ],
  closing: {
    title: "Taking on another client?",
    body: "Free covers one active brand. Freelancer gives you room for three active brands.",
    cta: { label: "Try Freelancer free for 14 days", href: "/start?type=freelancer" },
    secondaryCta: { label: "Compare plans", href: "/pricing" },
  },
});

const studios = v7CapturePage({
  path: "/solutions/studios",
  shortTitle: "Studios and agencies",
  title: "For studios and agencies · Markyos",
  description:
    "Know which projects need a nudge, keep the reasoning with the work, and give clients a guide they can run with.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  hero: {
    eyebrow: "For studios and agencies",
    title: "Organize every client project and keep the reasoning",
    highlight: "keep the reasoning",
    lead: "See every client stage on one studio board, link every strategy draft back to the client's own words, and hand over a live brand hub their team can run with.",
    primary: { label: "Set up your studio", href: "/start?type=studio" },
    secondary: { label: "Compare plans", href: "/pricing" },
    note: "14-day free trial, no card required",
    captureId: "S04",
  },
  bento: {
    title: "Built for how brand teams actually work",
    leadStrong: "Every client in its own workspace, and every designer sees the full context.",
    lead: "Studio includes five seats and ten active brands across one flow from discovery to handoff.",
    cells: [
      {
        title: "One board for every client",
        body: "Spot an outstanding discovery form and a guide ready for review at a glance.",
        visual: "filter",
        meta: ["stage: design", "10 active brands", "studio-board"],
      },
      {
        title: "Decisions linked to sources",
        body: "A designer joining midway reads every decision right beside the client answer behind it.",
        visual: "bars",
        meta: ["Brief", "Position", "Approved"],
      },
      {
        title: "Private behind-the-scenes AI",
        body: "Nabeeh works backstage for your team: your conversations and drafts stay invisible to clients.",
        visual: "toggles",
        meta: ["Private team chats", "Approval before publishing"],
      },
      {
        title: "Handoffs free up active slots",
        body: "Hand over the guide and files together; once transferred, that slot opens for your next client.",
        visual: "team",
        meta: ["Studio plan", "5 team seats", "Guided client handoff"],
      },
    ],
  },
  header: {
    title: "From strategy drafts to clean client handoff",
    leadStrong: "No context lost between calls, designers, and final delivery.",
    lead: "Every decision stays attached to the project all the way to ownership transfer.",
  },
  sections: [
    {
      tag: "Reasoning & drafts",
      title: "Keep the reasoning with the work",
      body: "Compare a proposed position with the client's own words. A designer joining midway can see how the team reached its decision.",
      captureId: "S09",
      cta: { label: "Explore brief analysis", href: "/solutions/discovery" },
    },
    {
      tag: "Client handoff",
      title: "Give clients a guide they can run with",
      body: "Walk through the files together. Our team helps transfer ownership during private beta. Studio includes five seats and ten active brands.",
      captureId: "S12",
      cta: { label: "See how handoff works", href: "/solutions/client-handoff" },
    },
  ],
  closing: {
    title: "Ready to organize your studio's brand work?",
    body: "Try Studio free for 14 days with five seats and ten active brands, no card required.",
    cta: { label: "Set up your studio", href: "/start?type=studio" },
    secondaryCta: { label: "Compare plans", href: "/pricing" },
  },
});

const companies = v7CapturePage({
  path: "/solutions/companies",
  shortTitle: "Companies",
  title: "For companies · Markyos",
  description:
    "Give your team somewhere to check first, align leadership, and test your voice on real messages.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  hero: {
    eyebrow: "For companies",
    title: "Give your team a brand hub they open every day",
    highlight: "open every day",
    lead: "Bring approved files, preferred terminology, and voice examples into one place, align leadership before writing, and check outgoing copy with Nabeeh before hitting send.",
    primary: { label: "Set up your brand free", href: "/start?type=company" },
    secondary: { label: "Compare plans", href: "/pricing" },
    note: "One editor and 25 viewers free, no card required",
    captureId: "S05",
  },
  bento: {
    title: "From leadership to marketing and support",
    leadStrong: "Stop answering the same logo and wording questions every week.",
    lead: "Each department gets its own starting page, and every draft can be checked against your voice.",
    cells: [
      {
        title: "Approved assets only",
        body: "Keep primary logos, typefaces, and colors in one place so nobody grabs an outdated file.",
        visual: "filter",
        meta: ["logo: approved", "lang: both", "asset-library"],
      },
      {
        title: "Voice checks before sending",
        body: "Paste a real email or customer reply to see how it fits your voice with a reason for every note.",
        visual: "bars",
        meta: ["Voice", "Glossary", "Clarity"],
      },
      {
        title: "AI tools suggest, you decide",
        body: "Connect ChatGPT or Claude via MCP so external tools read your approved terms. A change they suggest applies only when you approve it.",
        visual: "toggles",
        meta: ["Reads your brand via MCP", "Your approval before any change"],
      },
      {
        title: "Access across the company",
        body: "Start free with one editor and 25 viewers, and unlock unlimited viewers on the Company plan.",
        visual: "team",
        meta: ["Brand hub", "Unlimited viewers", "Department pages"],
      },
    ],
  },
  header: {
    title: "Align leadership and test today's messages",
    leadStrong: "Start from the decisions you've made and apply them to everyday work.",
    lead: "Compare leadership views before settling on wording, then test your voice on real replies.",
  },
  sections: [
    {
      tag: "Leadership alignment",
      title: "Start with the decisions you've already made",
      body: "Bring in your current strategy. If the leadership team still sees the audience differently, compare their answers before you settle on the wording.",
      captureId: "S13",
      cta: { label: "Explore leadership alignment", href: "/solutions/leadership-alignment" },
    },
    {
      tag: "Voice checker",
      title: "Try a message from today's queue",
      body: "Remove the customer's details, paste the reply and review Nabeeh's feedback before sending it. Free includes 25 quick checks a month.",
      captureId: "S06",
      cta: { label: "Check your first draft", href: "/solutions/tone-checker" },
    },
  ],
  closing: {
    title: "Put your company brand to work today",
    body: "Start free with 25 quick voice checks a month, or try Company free for 14 days with no card.",
    cta: { label: "Set up your brand free", href: "/start?type=company" },
    secondaryCta: { label: "Compare plans", href: "/pricing" },
  },
});

export const audiencePages: PageDoc[] = [hub, studios, freelancers, companies];
