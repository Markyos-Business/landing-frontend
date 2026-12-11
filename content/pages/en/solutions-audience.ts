import type { PageDoc } from "../types";
import { audiencePage, solutionsHub } from "../v6";
import { COMMON, CTA } from "./_shared";

/*
 * The solutions hub and the three audience pages, copy v6 (9 Dec 2026).
 *
 * Same builders as the Arabic file, so the two editions share one shape.
 * Prices are tokens ({price:studio}), filled from /billing/plans/ at render
 * (src/lib/pages/live-prices.ts); check:pricing refuses a typed figure.
 */

const hub = solutionsHub(
  {
    title: "Choose your way in.",
    lead: "One Markyos, three ways in.",
    seo: "Solutions · Markyos",
    description: "For everyone who makes or runs a brand: studios, freelancers and companies. Pick how you work, and see what Markyos does for you.",
    cards: [
      {
        title: "Studios",
        body: "From the first question to the final handoff.",
        icon: "users",
        cta: { label: "For studios", href: "/solutions/studios" },
      },
      {
        title: "Freelancers",
        body: "Work alone. Show up as a team.",
        icon: "user",
        cta: { label: "For freelancers", href: "/solutions/freelancers" },
      },
      {
        title: "Companies",
        body: "On brand. On time. In both languages.",
        icon: "building",
        cta: { label: "For companies", href: "/solutions/companies" },
      },
    ],
    under:
      "Your brand, or your client's? Your client's: you're a studio. Your company's: you're a company. One account holds both.",
  },
  COMMON,
);

const studios = audiencePage(
  {
    path: "/solutions/studios",
    short: "Studios and agencies",
    seo: "Markyos for studios · From the first question to the final handoff",
    description: "Every client project on one board, from the form to a live hub the client owns.",
    title: "From the first question to the final handoff.",
    lead: "Every client project on one board, from the form to a live hub the client owns.",
    button: CTA.firstProject,
    mock: "projects",
    features: [
      {
        title: "Studio board",
        body: "Every project, every stage, at a glance.",
        icon: "grid",
        href: "/platform/studio-board",
      },
      {
        title: "Form and analysis",
        body: "Find the contradictions before you design.",
        icon: "form",
        href: "/platform/discovery-forms",
      },
      {
        title: "Guideline site",
        body: "Days of layout, in a few clicks.",
        icon: "book",
        href: "/platform/guideline-site",
      },
      {
        title: "Handoff",
        body: "Your client owns the brand. You keep your role.",
        icon: "key",
        href: "/platform/handoff",
      },
    ],
    nabeeh: "It reads every form before you do, and writes the first drafts. Your clients never see it.",
    price: "Studio is {price:studio} a month for ten brands and five members. Handed off brands don't count.",
    faq: [
      { q: "Does it replace our CRM?", a: "No. Proposals and invoices stay in your tools." },
      { q: "What if the identity is already done?", a: "Start at file intake." },
      { q: "Does my client see the references?", a: "Only what you share." },
    ],
  },
  COMMON,
);

const freelancers = audiencePage(
  {
    path: "/solutions/freelancers",
    short: "Freelancers",
    seo: "Markyos for freelancers · Work alone. Show up as a team.",
    description:
      "A strategist's read on every client, a guide without the layout hours, and a handoff your client talks about.",
    title: "Work alone. Show up as a team.",
    lead: "A strategist's read on every client, a guide without the layout hours, and a handoff your client talks about.",
    button: CTA.firstProject,
    mock: "drafts",
    features: [
      {
        title: "AI brief analysis",
        body: "A strategist beside you on every project.",
        icon: "magic",
        href: "/platform/ai-analysis",
      },
      {
        title: "Guideline site",
        body: "The unpaid hours, gone.",
        icon: "book",
        href: "/platform/guideline-site",
      },
      {
        title: "Handoff",
        body: "The moment your client remembers, and refers you from.",
        icon: "key",
        href: "/platform/handoff",
      },
      {
        title: "Mockup builder",
        body: "Your client sees the identity before approving it.",
        icon: "image",
        href: "/platform/mockup-builder",
      },
    ],
    nabeeh:
      "Your private coach. It catches what you missed, and tells you what to ask on the next call. Your client never sees it.",
    price: "Your first brand is free. Freelancer is {price:freelancer} a month for three active brands.",
    faq: [
      { q: "A full project free, really?", a: "Yes, form to handoff, with a small badge." },
      { q: "Does my client need an account?", a: "Only when they take over the hub." },
      { q: "And if I grow into a team?", a: "Move to Studio. Your projects come with you." },
    ],
  },
  COMMON,
);

const companies = audiencePage(
  {
    path: "/solutions/companies",
    short: "Companies",
    seo: "Markyos for companies · On brand. On time. In both languages.",
    description:
      "One hub for your brand's files, guidelines and voice, used by everyone. So you stop being the person who gets asked everything.",
    title: "On brand. On time. In both languages.",
    lead: "One hub for your brand's files, guidelines and voice, used by everyone. So you stop being the person who gets asked everything.",
    button: CTA.setupBrand,
    mock: "tone",
    features: [
      {
        title: "Asset library",
        body: "One right version of every file.",
        icon: "folderOpen",
        href: "/platform/asset-library",
      },
      {
        title: "Tone check",
        body: "Know in seconds if it sounds like you.",
        icon: "check",
        href: "/platform/tone-checker",
      },
      {
        title: "The whole team",
        body: "Five people edit it. Everyone uses it.",
        icon: "users",
        href: "/platform/viewers-sharing",
      },
      {
        title: "Brand voice",
        body: "Arabic and English say the same thing.",
        icon: "comments",
        href: "/platform/brand-voice",
      },
    ],
    nabeeh: "It checks every text before it goes out, and answers your team instead of you.",
    price: "Pay for the brand, not the people. {price:company} a month per brand, 5 editors, unlimited viewers.",
    faq: [
      {
        q: "Do we pay for every employee?",
        a: "No. 5 editors per brand, {price:company-editor} for each extra editor, unlimited viewers.",
      },
      { q: "What happens to the text we check?", a: "It isn't kept, unless you choose." },
      { q: "Do we need a studio?", a: "No. Start on your own, and invite a studio if you want." },
    ],
  },
  COMMON,
);

export const audiencePages: PageDoc[] = [hub, studios, freelancers, companies];
