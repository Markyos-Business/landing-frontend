import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, SOLUTIONS } from "./_shared";

/*
 * Solutions & audience pages (Sections 05–08) — English v7.
 */

const hub = v7CapturePage({
  path: "/solutions",
  shortTitle: "Solutions",
  title: "Solutions · Markyos",
  description:
    "Find your starting point for freelance projects, studio workflows, and company brand hubs.",
  breadcrumbs: [HOME],
  priority: 0.9,
  sections: [
    {
      title: "Find your starting point",
      body: "Preparing for a client call? Start with discovery. Managing a studio? Open the project board to see which conversations need a follow up.",
      captureId: "S04",
      cta: { label: "For freelancers", href: "/solutions/freelancers" },
      secondaryCta: { label: "For studios", href: "/solutions/studios" },
    },
    {
      title: "Putting a brand to work?",
      body: "Bring the team together around approved files and a shared voice. Test your guidelines on a message you need to send today.",
      captureId: "S05",
      cta: { label: "For companies", href: "/solutions/companies" },
    },
  ],
});

const freelancers = v7CapturePage({
  path: "/solutions/freelancers",
  shortTitle: "Freelancers",
  title: "For freelancers · Markyos",
  description:
    "Make the most of your next client call and give the work a polished home.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  sections: [
    {
      title: "Make the most of your next client call",
      body: "A premium product for students could mean several things. Let Nabeeh flag the open question so you can ask what a student would actually pay.",
      captureId: "S10",
      cta: { label: "Start a client project", href: "/start?type=freelancer" },
    },
    {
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
  sections: [
    {
      title: "Know which projects need a nudge",
      body: "Spot a discovery form that's still outstanding and a guide that's ready for review. Start the day with a clear next step for each client.",
      captureId: "S04",
      cta: { label: "Set up your studio", href: "/start?type=studio" },
    },
    {
      title: "Keep the reasoning with the work",
      body: "Compare a proposed position with the client's own words. A designer joining midway can see how the team reached its decision.",
      captureId: "S09",
      cta: { label: "Explore brief analysis", href: "/solutions/discovery" },
    },
    {
      title: "Give clients a guide they can run with",
      body: "Walk through the files together. Our team helps transfer ownership during private beta. Studio includes five seats and ten active brands.",
      captureId: "S12",
      cta: { label: "See how handoff works", href: "/solutions/client-handoff" },
    },
  ],
});

const companies = v7CapturePage({
  path: "/solutions/companies",
  shortTitle: "Companies",
  title: "For companies · Markyos",
  description:
    "Give your team somewhere to check first, align leadership, and test your voice on real messages.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  sections: [
    {
      title: "Give your team somewhere to check first",
      body: "The printer needs a logo. Sales needs the English product name. Give everyone one place to find the approved answer without waiting for the brand lead.",
      captureId: "S05",
      cta: { label: "Set up your brand free", href: "/start?type=company" },
    },
    {
      title: "Start with the decisions you've already made",
      body: "Bring in your current strategy. If the leadership team still sees the audience differently, compare their answers before you settle on the wording.",
      captureId: "S13",
      cta: { label: "Explore leadership alignment", href: "/solutions/leadership-alignment" },
    },
    {
      title: "Try a message from today's queue",
      body: "Remove the customer's details, paste the reply and review Nabeeh's feedback before sending it. Free includes 25 quick checks a month.",
      captureId: "S06",
      cta: { label: "Check your first draft", href: "/solutions/tone-checker" },
    },
  ],
});

export const audiencePages: PageDoc[] = [hub, studios, freelancers, companies];
