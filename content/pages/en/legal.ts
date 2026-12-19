import type { PageDoc } from "../types";
import { HOME, LINK } from "./_shared";

/*
 * Privacy policy, Terms of service and Cookies.
 *
 * The English counterpart of `../ar/legal.ts`, and the same page in the same
 * blocks: a plain-language summary, the outline of the full text, and a line
 * pointing to where to ask. Arabic leads; if a sentence changes there, it
 * changes here, and `npm run check:parity` fails until it does.
 *
 * ── These are frames. Read this before adding a sentence. ─────────────────
 *
 * The full text has to be drafted or reviewed by a lawyer who knows the laws
 * that apply to Markyos before launch. So each page is exactly two things:
 *
 *   1. The plain-language summary. Every line of it is a product fact stated
 *      elsewhere on the site and checkable in the code, not a legal promise.
 *   2. The outline a lawyer will fill, shown as the list of what the finished
 *      document will cover.
 *
 * There is no sentence here that reads as a term or a policy. A plausible
 * privacy policy is worse than an obviously unfinished one: the unfinished
 * page sends a careful buyer to ask, and the plausible one gets relied on.
 * All three pages are `noindex` for the same reason.
 */

/* ── Privacy policy ──────────────────────────────────────────────────── */

const privacy: PageDoc = {
  path: "/privacy",
  shortTitle: "Privacy policy",
  title: "Privacy policy · Markyos",
  description: "How Markyos handles your data and your brand's content, in plain language.",
  breadcrumbs: [HOME],
  noindex: true,
  blocks: [
    {
      kind: "hero",
      title: "Your information in Markyos",
      lead: "Review what information we process, why we use it and how to contact us about your data.",
    },
    {
      kind: "terms",
      title: "The short version, in plain language",
      cols: 1,
      items: [
        { term: "We collect only what we need to run your account and your brand." },
        { term: "Your files and brand content are yours. We don't sell them, and we don't use them for ads." },
        {
          term: "Text you check in the tone check isn't kept, unless you choose to keep it for 30 days.",
        },
        {
          term: "Nothing is sent to the AI provider unless you run an AI action yourself.",
        },
        { term: "You can download your data or delete your account whenever you want." },
        {
          term: "The free trial and launch offer are once per person, so we keep a one-way fingerprint of your email address, even after you delete your account. It can't be turned back into the address and is used for nothing else.",
        },
      ],
      note: "This summary doesn't replace the full text.",
    },
    {
      kind: "table",
      title: "What the full text will cover",
      head: ["#", "Section"],
      rows: [
        ["1", "Who we are and how to reach us"],
        ["2", "The data we collect"],
        ["3", "Why we use it, and the legal basis for each use"],
        ["4", "AI: what is sent, when, and the provider's terms"],
        ["5", "Who we share it with, and our sub-processors"],
        ["6", "Where data is stored and how it moves between countries"],
        ["7", "How long we keep each kind of data"],
        ["8", "Your rights: access, correction, deletion, export and objection"],
        ["9", "Security"],
        ["10", "Children's data"],
        ["11", "Cookies"],
        ["12", "Changes to this policy"],
      ],
    },
    {
      kind: "prose",
      body: [
        "Until the full text is published, the security page explains in detail what we do with your files and texts, and everything on it can be checked.",
      ],
      links: [LINK.security, LINK.terms, LINK.contact],
    },
  ],
};

/* ── Terms of service ────────────────────────────────────────────────── */

const terms: PageDoc = {
  path: "/terms",
  shortTitle: "Terms",
  title: "Terms of service · Markyos",
  description: "Content ownership, handoff, plans and billing, in plain language.",
  breadcrumbs: [HOME],
  noindex: true,
  blocks: [
    {
      kind: "hero",
      title: "Using Markyos",
      lead: "Review account and subscription terms and your responsibilities when uploading or sharing brand materials.",
    },
    {
      kind: "terms",
      title: "The short version, in plain language",
      cols: 1,
      items: [
        { term: "Your brand and files are yours. We host them so you can work on them." },
        { term: "When a studio hands a hub to its client, ownership moves to the client." },
        {
          term: "AI drafts are suggestions. The decision, and responsibility for what you publish, are yours.",
        },
        { term: "Upload only what you have the right to use, especially fonts and images." },
        { term: "Subscriptions renew automatically, and you can cancel any time." },
      ],
      note: "This summary doesn't replace the full text.",
    },
    {
      kind: "table",
      title: "What the full text will cover",
      head: ["#", "Section"],
      rows: [
        ["1", "Acceptance and eligibility"],
        ["2", "Accounts and workspaces"],
        ["3", "Content ownership"],
        ["4", "Handoff and transfer of ownership"],
        ["5", "AI: drafts and responsibility"],
        ["6", "Acceptable use"],
        ["7", "Fonts, images and third-party rights"],
        ["8", "Subscriptions and billing"],
        ["9", "Upgrading and cancelling"],
        ["10", "Refunds"],
        ["11", "Availability and support"],
        ["12", "Ending the service and exporting data"],
        ["13", "Limits of liability and warranties"],
        ["14", "Governing law and dispute resolution"],
        ["15", "Changes to the terms"],
      ],
    },
    /* A heading and a line, because a row of three links under nothing is not
       a sign-off. It is three links nobody introduced. */
    {
      kind: "prose",
      title: "A question about the terms?",
      body: [
        "Write to us before you agree to anything that isn't clear. The privacy page explains what data we collect and why, and the security page explains where your files are kept and who can reach them.",
      ],
      links: [LINK.privacy, LINK.security, LINK.contact],
    },
  ],
};

/* ── Cookies ─────────────────────────────────────────────────────────── */

const cookies: PageDoc = {
  path: "/cookies",
  shortTitle: "Cookies",
  title: "Cookies · Markyos",
  description: "The one cookie this site sets, and how we count visits without cookies.",
  breadcrumbs: [HOME],
  noindex: true,
  blocks: [
    {
      kind: "hero",
      title: "Choose your cookie settings",
      lead: "Essential cookies keep the site working. With your permission, optional cookies help us understand how people use it.",
    },
    {
      kind: "prose",
      body: [
        "This site sets one cookie, and only if you rate an article in the Help Center. Signing in happens in the app, and your language is part of the page address.",
      ],
      align: "start",
    },
    {
      kind: "table",
      title: "The categories",
      head: ["Category", "What happens", "A cookie?"],
      rows: [
        [
          "Help article ratings",
          "An anonymous ID is set when you rate an article, so your vote counts once. It stays for a year.",
          "Yes",
        ],
        [
          "Visit counts",
          "How many pages were viewed, with no IP address stored. It doesn't run if your browser sends Do Not Track.",
          "No",
        ],
        ["Preferences", "Nothing. Your language is in the page address: / for Arabic and /en for English.", "No"],
        ["Marketing", "Nothing", "No"],
      ],
      // Worth saying plainly, because it is both true and unusual: the site's
      // own analytics are first-party and cookieless (app/api/track/route.ts),
      // which is why there is no banner on it today.
      note: "Visit counting on this site works without cookies and without storing your IP address, which is why there's no consent banner here.",
    },
    {
      kind: "prose",
      title: "A question about our cookies?",
      body: [
        "The privacy page covers what data we collect and why, and the terms cover what you agree to when you open an account.",
      ],
      links: [LINK.privacy, LINK.terms],
    },
  ],
};

export const legalPages: PageDoc[] = [privacy, terms, cookies];
