import type { PageDoc } from "../types";
import { featurePage, type FeatureText } from "../v6";
import { COMMON, CTA } from "./_shared";

/*
 * The thirteen feature pages under /platform, copy v6 (9 Dec 2026).
 *
 * Same list, same order and same slugs as the Arabic file; the /platform hub
 * reads its three columns from it.
 */

const studio = (label: string) => ({ label, href: "/start?type=studio" });

export const FEATURES: FeatureText[] = [
  {
    slug: "discovery-forms",
    short: "Discovery forms",
    title: "Better questions. Clearer answers. A faster start.",
    lead: "A bilingual brand form your client answers from a link, no account needed.",
    description: "A bilingual brand form your client answers from a link, no account needed.",
    button: studio("Send your first form free"),
    steps: ["Pick a template, adjust it", "Send the link", "Request the analysis when it's done."],
    nabeeh: "It reads every answer, and turns it into an analysis and drafts.",
    plans: "Free and unlimited on every freelancer and studio plan.",
  },
  {
    slug: "ai-analysis",
    short: "AI brief analysis",
    title: "What your client said. And what they didn't.",
    lead: "A ten-part report that reads the answers like a senior strategist.",
    description: "A ten-part report that reads the form's answers like a senior strategist.",
    button: studio("Try your first analysis free"),
    mock: "drafts",
    steps: ["The form is answered", "You request the analysis", "You add what helps to the strategy."],
    nabeeh: "Nabeeh writes the report, and the one you share carries your name.",
    plans: "The first analysis on every new project is free. Re-runs: 5 on Freelancer, 15 on Studio.",
  },
  {
    slug: "strategy-hub",
    short: "Strategy hub",
    title: "Strategy you use. Not strategy you file.",
    lead: "The brand's foundations in both languages, flowing into the guide and the voice on their own.",
    description:
      "The brand's foundations in both languages, flowing into the guide and the voice on their own.",
    button: CTA.startFree,
    steps: [
      "Start from the analysis drafts, or a blank page",
      "Write each part in both languages",
      "It appears in the guide.",
    ],
    nabeeh: "It thinks it through with you in the strategy assistant.",
    plans: "The assistant: 40 messages on Freelancer, 150 on Studio, 50 per brand on Company.",
  },
  {
    slug: "moodboards",
    short: "Moodboards",
    title: "From reference to decision.",
    lead: "Collect references inside the project, and pull the colours from your real images.",
    description: "Collect references inside the project, and pull the colours from your real images.",
    button: { label: "Tell me when it's ready", href: "/contact?topic=feature" },
    feature: "moodboard",
  },
  {
    slug: "asset-library",
    short: "Asset library",
    title: "Change it once. It's right every time.",
    lead: "Drop in the identity folder, and Markyos sorts the logos, fonts and colours on its own.",
    description: "Drop in the identity folder, and Markyos sorts the logos, fonts and colours on its own.",
    button: CTA.startFree,
    mock: "brandHub",
    steps: ["Drop in the folder", "Check one screen", "Confirm."],
    nabeeh: "It reads only the approved assets.",
    plans: "Storage from 2 GB free.",
  },
  {
    slug: "guideline-site",
    short: "Guideline site",
    title: "A guide people open. Not a file they forget.",
    lead: "Pick one of 8 looks, and the guide builds from the project's files in minutes.",
    description: "Pick one of 8 looks, and the guide builds from the project's files in minutes.",
    button: CTA.firstGuide,
    mock: "guidelines",
    steps: ["Pick a look", "It builds from the project", "Check it and publish."],
    nabeeh: "It writes the section copy in both languages.",
    plans: "Two looks free, all eight on paid plans.",
  },
  {
    slug: "mockup-builder",
    short: "Mockup builder",
    title: "See it before you print it.",
    lead: "Pick a template, and Markyos puts your identity on it, in Arabic and English.",
    description: "Pick a template, and Markyos puts your identity on it, in Arabic and English.",
    button: studio("Try your first mockup free"),
    steps: ["Pick a template", "It fills from the approved assets", "Download it or show it."],
    nabeeh: "It makes the scene, and never draws a logo.",
    plans: "3 free, 15 on Freelancer, 40 on Studio, 30 per brand on Company.",
  },
  {
    slug: "studio-board",
    short: "Studio board",
    title: "Every project. Every stage. One view.",
    lead: "All your projects on one board, by stage, from discovery to handoff.",
    description: "Each project has a path from discovery to handoff, and every project sits on one board, by stage.",
    button: CTA.firstProject,
    mock: "projects",
    steps: ["Create the project", "Invite your team and your client", "Follow the stages."],
    nabeeh: "Its drafts for every project wait for you in one queue.",
    plans: "One brand free · 3 on Freelancer · 10 on Studio.",
  },
  {
    slug: "handoff",
    short: "Handoff",
    title: "Hand over a brand, not a folder.",
    lead: "Your client gets a hub with their name on it. You keep your role, and earn as they grow.",
    description: "Your client gets a hub with their name on it, opened by their team every day. You keep your role.",
    button: CTA.firstProject,
    mock: "handoff",
    steps: ["Publish the hub", "Press “Hand off”", "Your client claims it."],
    nabeeh: "Your client never sees it in anything you hand over.",
    extra: {
      term: "Partner reward",
      body: "20% of what your client pays in their first year, as billing credit.",
      feature: "partner-reward",
    },
  },
  {
    slug: "brand-voice",
    short: "Brand voice",
    title: "Two languages. One voice.",
    lead: "Write down how your brand speaks once, and both languages say the same thing.",
    description: "Write down how your brand speaks once, and Arabic and English say the same thing.",
    button: CTA.setupVoice,
    mock: "voice",
    steps: ["Write the traits", "Set the register for each channel", "Build your term base."],
    nabeeh: "This voice is what it writes in, and what it measures against.",
    plans: "On the company plans.",
  },
  {
    slug: "tone-checker",
    short: "Tone checker",
    title: "Your brand, word for word.",
    lead: "Paste any text, and know in seconds if it sounds like your brand, and why.",
    description: "Paste any text, and know in seconds if it sounds like your brand, and why.",
    button: CTA.firstCheck,
    mock: "tone",
    steps: ["Paste the text", "Get the score and the reason", "Rewrite or translate it."],
    nabeeh: "Every score comes from your voice and your terms, not general rules.",
    plans: "For companies. 25 checks free, 1,000 per brand on Company.",
  },
  {
    slug: "leadership-alignment",
    short: "Leadership alignment",
    title: "Many views. One brand.",
    lead: "The same questions for every leader, and a report that shows where they agree and where they don't.",
    description:
      "The same questions for every leader, and a report that shows where they agree and where they don't.",
    button: CTA.firstWorkshop,
    mock: "leadership",
    steps: ["Choose the questions", "Send each leader their link", "Request the report."],
    plans: "The first report is free. Re-runs: 3 a month on Company.",
  },
  {
    slug: "viewers-sharing",
    short: "Viewers and sharing",
    title: "A few change it. Everyone uses it.",
    lead: "5 editors per brand, unlimited viewers. You pay for the brand, not the people.",
    description: "5 editors per brand, unlimited viewers. You pay for the brand, not the people.",
    button: CTA.setupBrand,
    mock: "seats",
    steps: [
      "Viewers browse and download",
      "Partner links that expire when you choose",
      "Invite your studio without it counting.",
    ],
    nabeeh: "In Ask the Brand, it answers your team from the hub, and names its source.",
  },
];

export const featurePages: PageDoc[] = FEATURES.map((t) => featurePage(t, COMMON));
