import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, PLATFORM } from "./_shared";

/*
 * Product · Arabic and English · Security (Sections 18, 20, 40) — English v7.
 */

const platform = v7CapturePage({
  path: "/platform",
  shortTitle: "Product",
  title: "Product · Markyos",
  description:
    "One workspace for the life of a brand, with linked assets and Nabeeh to help apply your decisions.",
  breadcrumbs: [HOME],
  priority: 0.9,
  sections: [
    {
      title: "One workspace for the life of a brand",
      body: "Use discovery answers to shape a strategy, connect the guide to approved assets and ask Nabeeh for help applying your decisions.",
      captureId: "S02",
      cta: { label: "I design for clients", href: "/start?type=studio" },
      secondaryCta: { label: "I manage a company brand", href: "/start?type=company" },
    },
    {
      title: "Update the source once",
      body: "Keep the approved file in the library. Use references in the guide and department pages so linked uses follow the source.",
      captureId: "S07",
      cta: { label: "Explore assets", href: "/platform/assets" },
    },
    {
      title: "See what your guidelines mean in practice",
      body: "Ask Nabeeh to review a draft or explain how to introduce the brand to a new audience. Compare the suggestion with your strategy.",
      captureId: "S03",
      cta: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
    },
  ],
});

const arabic = v7CapturePage({
  path: "/platform/arabic",
  shortTitle: "Arabic and English",
  title: "Arabic and English · Markyos",
  description:
    "Switch languages without losing the layout and keep your promise consistent across markets.",
  breadcrumbs: [HOME, PLATFORM],
  priority: 0.8,
  sections: [
    {
      title: "Switch languages without losing the layout",
      body: "Review Arabic in its natural reading direction and English in its own. Switch between them to check how headings, examples and assets fit together.",
      captureId: "S08",
      cta: { label: "Preview both languages", href: "/start" },
    },
    {
      title: "Keep the promise consistent across markets",
      body: "Document the terms that need to stay fixed. Give local writers room to choose a greeting or turn of phrase that feels right for the reader.",
      captureId: "S22",
      cta: { label: "Set voice guidelines", href: "/solutions/brand-voice" },
    },
  ],
});

const security: PageDoc = {
  path: "/security",
  shortTitle: "Security",
  title: "Security · Markyos",
  description:
    "Review who can access your brand and check member roles before sharing files.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "hero",
      title: "Review who can access your brand",
      lead: "Check member roles before sharing files. If you notice unexpected access, contact us without including your sign in credentials.",
      buttons: [{ label: "Report a security concern", href: "/contact?topic=security" }],
    },
    {
      kind: "terms",
      title: "Built-in safeguards",
      cols: 3,
      items: [
        { term: "Private until published", body: "Your workspace and guidelines stay private until you choose to publish." },
        { term: "Role-based access", body: "Choose who edits and who views, and review members at any time." },
        { term: "Read-only MCP access", body: "Connected AI tools read only what you permit, and never save edits on their own." },
      ],
    },
  ],
};

export const platformPages: PageDoc[] = [platform, arabic, security];
