import type { PageDoc } from "../types";
import { COMMON, CTA, HOME, LINK } from "./_shared";

/*
 * Resources · About · Contact, copy v6 (9 Dec 2026). Same blocks as the
 * Arabic file.
 */

const resources: PageDoc = {
  path: "/resources",
  shortTitle: "Resources",
  title: "Resources · Markyos",
  description: "Articles, guides and free templates on building brands. In Arabic and English.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "How brands are built. And how they last.",
      lead: "Articles, guides and free templates. In Arabic and English.",
    },
    {
      kind: "cards",
      cols: 3,
      items: [
        {
          title: "Blog",
          icon: "book",
          body: "What building brands taught us.",
          cta: { label: "Read the blog", href: "/blog" },
        },
        {
          title: "Guides and templates",
          icon: "fileAlt",
          body: "Take it free. Use it tomorrow.",
          cta: { label: "Browse the guides", href: "/guides" },
        },
        {
          title: "Help centre",
          icon: "help",
          body: "How can we help?",
          cta: { label: "Open the help centre", href: "/help" },
        },
        {
          title: "Compare",
          icon: "exchange",
          body: "Honest comparisons. What we do better, and what your tools do better.",
          cta: { label: "Read the comparisons", href: "/compare" },
        },
        {
          title: "What's new",
          icon: "history",
          body: "Every update in a line: what changed, and why it matters.",
          cta: LINK.whatsNew,
        },
      ],
    },
    {
      kind: "signup",
      title: "One email a month. One idea worth it.",
      placeholder: "Your email",
      submit: "Subscribe",
      topic: "newsletter",
    },
  ],
};

const about: PageDoc = {
  path: "/about",
  shortTitle: "About",
  title: "About · Markyos",
  description: "A brand designer since 2019 built Markyos because brands left as files and drifted, and Arabic was always the weakest part. The story, and who's behind it.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "Built from inside the problem.",
      lead: "I've designed brands since 2019. Every time, the brand went out as a file, then drifted within a year. So I built the place I'd wanted on every project.",
    },
    {
      kind: "cards",
      cols: 4,
      items: [
        { title: "A brand is a place, not a file", icon: "folderOpen" },
        { title: "Arabic is a first language, not a translation", icon: "languages" },
        { title: "The AI suggests. People decide.", icon: "magic" },
        { title: "When the client wins, the studio wins", icon: "users" },
      ],
    },
    {
      kind: "cta",
      title: "Leave your mark. Make it last.",
      buttons: [CTA.startFree],
      links: [COMMON.contact],
    },
  ],
};

const contact: PageDoc = {
  path: "/contact",
  shortTitle: "Contact",
  title: "Contact · Markyos",
  description: "Talk to the Markyos team: sales and Enterprise, support, studio partnerships and press.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "hero",
      title: "Talk to us.",
      lead: "A small team that reads every message.",
    },
    {
      kind: "contact",
      submit: "Send",
    },
  ],
};

export const resourcePages: PageDoc[] = [resources, about, contact];
