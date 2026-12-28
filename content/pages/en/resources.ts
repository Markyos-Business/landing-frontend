import type { PageDoc } from "../types";
import { HOME } from "./_shared";

/*
 * Resources · About Markyos · Contact (Sections 28, 34, 35) — English v7.
 */

const resources: PageDoc = {
  path: "/resources",
  shortTitle: "Resources",
  title: "Resources · Markyos",
  description:
    "Practical advice for the next client interview, the first version of a guide or a final copy review.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "What do you need to get done today?",
      lead: "Find practical advice for the next client interview, the first version of a guide or a final copy review.",
      buttons: [
        { label: "Browse guides", href: "/guides" },
        { label: "Get help", href: "/help" },
      ],
    },
    {
      kind: "cards",
      cols: 2,
      items: [
        {
          title: "Blog",
          body: "Brand decisions in practice: the choices behind a design brief and the work that follows handoff.",
          cta: { label: "Latest articles", href: "/blog" },
        },
        {
          title: "Guides",
          body: "Work through your next brand task, from client discovery to reviewing the guide.",
          cta: { label: "Browse guides", href: "/guides" },
        },
        {
          title: "Comparisons",
          body: "What happens after you find the file? See how Markyos connects files, guides and strategy.",
          cta: { label: "Explore comparisons", href: "/compare" },
        },
        {
          title: "Help center",
          body: "Search by feature or describe what you're trying to do.",
          cta: { label: "Search help", href: "/help" },
        },
      ],
    },
  ],
};

const about: PageDoc = {
  path: "/about",
  shortTitle: "About Markyos",
  title: "About Markyos · Markyos",
  description:
    "What happens to a brand after handoff?. Why we built Markyos for teams working in Arabic and English.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "A brand guide is only the beginning",
      lead: "After handoff, a writer has an ad to finish, a designer needs a file and someone has a customer waiting. We built Markyos to put the decisions behind the brand within reach of all three.",
    },
    {
      kind: "prose",
      title: "Why build for two languages?",
      body: [
        "A team can discuss an idea in Arabic and pitch it in English that afternoon. Markyos gives both languages space to sound natural while keeping the underlying decisions together.",
      ],
    },
    {
      kind: "cta",
      title: "See how Markyos works",
      buttons: [{ label: "See how Markyos works", href: "/platform" }],
    },
  ],
};

const contact: PageDoc = {
  path: "/contact",
  shortTitle: "Contact",
  title: "Contact · Markyos",
  description:
    "What would you like to ask us?. Choose a topic and include enough detail for us to understand the request.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "hero",
      title: "Tell us what you need",
      lead: "Choose a topic and include enough detail for us to understand the request. Leave out passwords and private client information.",
    },
    {
      kind: "contact",
      title: "Send message",
      submit: "Send message",
      note: "We'll reply to the address you provided.",
    },
  ],
};

export const resourcePages: PageDoc[] = [resources, about, contact];
