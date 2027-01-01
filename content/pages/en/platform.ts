import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, PLATFORM } from "./_shared";

/*
 * Product · Arabic and English · Security (Sections 18, 20, 40) — English v7.
 * Mirrors Arabic 1:1 with Gantryline 2x2 hairline bento + Holdfast alternating rows.
 */

const platform: PageDoc = {
  path: "/platform",
  shortTitle: "Product",
  title: "Product · Markyos",
  description:
    "One workspace for the life of a brand, with linked assets and Nabeeh to help apply your decisions.",
  breadcrumbs: [HOME],
  priority: 0.9,
  blocks: [
    {
      kind: "splitHero",
      eyebrow: "Markyos platform",
      title: "One workspace for the life of a brand",
      highlight: "life of a brand",
      lead: "Instead of scattering strategy in slides, logos in folders, and voice rules in chat threads, Markyos keeps every brand decision in one live hub with Nabeeh working beside you.",
      primary: { label: "I design for clients", href: "/start?type=studio" },
      secondary: { label: "I manage a company brand", href: "/start?type=company" },
      note: "14 days free, no card required",
      captureId: "S02",
    },
    {
      kind: "hairlineBento",
      title: "Four pillars that keep a brand usable after launch",
      leadStrong: "Every decision, term, and file stays connected in one workspace.",
      lead: "Start with strategy, lock in approved assets and voice, and share the hub with your team and AI tools.",
      primary: { label: "Start free", href: "/start" },
      secondary: { label: "Compare plans", href: "/pricing" },
      cells: [
        {
          title: "Brand strategy",
          body: "Record positioning and audience, and review drafts beside the client's answers.",
          visual: "filter",
          meta: ["position: approved", "source: Q7", "zarook · strategy"],
          link: { label: "Open strategy hub", href: "/platform/strategy-hub" },
        },
        {
          title: "Voice checker and tone",
          body: "Score drafts against your voice guidelines and glossary with clear reasons.",
          visual: "bars",
          meta: ["Voice", "Terms", "Clarity"],
          link: { label: "Try voice checker", href: "/solutions/tone-checker" },
        },
        {
          title: "AI connections (MCP)",
          body: "Let compatible AI assistants read your approved brand context without pasting docs.",
          visual: "toggles",
          meta: ["Reads your brand via MCP", "Your approval before any change"],
          link: { label: "Connection settings", href: "/platform/mcp" },
        },
        {
          title: "Sharing and viewers",
          body: "Choose who edits and who views, and give everyone Ask the Brand.",
          visual: "team",
          meta: ["Brand hub", "Unlimited viewers", "Linked to live guide"],
          link: { label: "Review permissions", href: "/platform/viewers-sharing" },
        },
      ],
    },
    {
      kind: "hairlineRows",
      title: "How guidelines turn into everyday work",
      leadStrong: "From updating a logo once to checking replies before they go out.",
      lead: "Every library update flows into the guide, and every suggestion from Nabeeh cites its source.",
      rows: [
        {
          tag: "Asset library",
          title: "Update the source once",
          body: "Keep the approved file in the library. Use references in the guide and department pages so linked uses follow the source without digging through chats.",
          captureId: "S07",
          cta: { label: "Explore assets", href: "/platform/assets" },
        },
        {
          tag: "Nabeeh",
          title: "See what your guidelines mean in practice",
          body: "Ask Nabeeh to review a draft or explain how to introduce the brand to a new audience. Every note shows the rule behind it, and you always make the final call.",
          captureId: "S03",
          cta: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
        },
        {
          tag: "MCP connections",
          title: "Bring your brand into the tools you already use",
          body: "Connect ChatGPT or Claude through MCP so your assistant checks approved terms and voice rules right while you write. Any Strategy change it suggests waits for your approval.",
          captureId: "G1",
          cta: { label: "Explore AI connections", href: "/platform/mcp" },
        },
      ],
    },
    {
      kind: "hairlineBento",
      id: "features",
      title: "Visual identity and bilingual publishing",
      leadStrong: "Built for Arabic and English from the very first line.",
      lead: "Test palettes and paired typography, publish live guides, and preview approved logos in realistic scenes.",
      primary: { label: "Try 14 days free", href: "/start" },
      secondary: { label: "See pricing", href: "/pricing" },
      cells: [
        {
          title: "Visual identity",
          body: "Test color palettes and pair Arabic and Latin typography before documenting choices.",
          visual: "filter",
          meta: ["palette: synced", "type: AR / Latin", "zarook · identity"],
          link: { label: "Explore visual identity", href: "/platform/visual-identity" },
        },
        {
          title: "Arabic and English",
          body: "Independent reading direction per language, with room for each audience to sound natural.",
          visual: "bilingual",
          link: { label: "Preview both languages", href: "/platform/arabic" },
        },
        {
          title: "Guideline sites",
          body: "Eight looks and 16 sections built to show every rule right beside its example.",
          visual: "toggles",
          meta: ["Light & dark backgrounds", "Mobile preview before sharing"],
          link: { label: "Explore guideline sites", href: "/solutions/guideline-sites" },
        },
        {
          title: "Mockup builder",
          body: "Place your approved logo into realistic scenes before anything goes to print.",
          visual: "voice",
          meta: ["Logo", "Approved SVG", "Scene ready"],
          link: { label: "Open mockup builder", href: "/platform/mockup-builder" },
        },
      ],
    },
    {
      kind: "cta",
      title: "Start with your brand or a client project today",
      lead: "Try any paid plan free for 14 days without a card, or stay on Free and keep your work.",
      buttons: [
        { label: "I design for clients", href: "/start?type=studio" },
        { label: "I manage a company brand", href: "/start?type=company" },
      ],
    },
  ],
};

const arabic = v7CapturePage({
  path: "/platform/arabic",
  shortTitle: "Arabic and English",
  title: "Arabic and English · Markyos",
  description:
    "Switch languages without losing the layout and keep your promise consistent across markets.",
  breadcrumbs: [HOME, PLATFORM],
  priority: 0.8,
  header: {
    title: "Arabic and English, from the first line",
    leadStrong: "Independent reading direction for each language.",
    lead: "Review guidelines and examples in both languages while keeping one shared promise.",
  },
  sections: [
    {
      tag: "Layout & direction",
      title: "Switch languages without losing the layout",
      body: "Review Arabic in its natural reading direction and English in its own. Switch between them to check how headings, examples and assets fit together.",
      captureId: "S08",
      cta: { label: "Preview both languages", href: "/start" },
    },
    {
      tag: "Glossary & voice",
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
  title: "Security and brand access controls · Markyos",
  description: "Learn how team roles, guideline publishing and connected AI tools affect access to your brand in Markyos, and how to report a security concern.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "splitHero",
      accessDemo: true,
      title: "You decide who can access your brand",
      lead: "Choose who can view and edit your files. Review what you publish in your guidelines and what connected tools can read.",
      primary: {
        label: "Report a security concern",
        href: "/contact?topic=security"
      }
    },
    {
      kind: "cards",
      title: "What are you sharing, and with whom?",
      cols: 3,
      items: [
        {
          title: "Team members",
          body: "Invite colleagues as viewers when they only need to use files. Give editors access when they need to change the content.",
          cta: {
            label: "Explore team roles",
            href: "/solutions/company-rollout"
          }
        },
        {
          title: "Guideline visitors",
          body: "Your guide stays private until you publish it. Review its sections and files before sharing the link with a client or printer.",
          cta: {
            label: "Explore guideline sites",
            href: "/solutions/guideline-sites"
          }
        },
        {
          title: "Connected AI tools",
          body: "Through MCP, tools read your written brand, never drafts or questionnaire answers. A Strategy change they suggest waits in Drafts until you approve it. The brand's owner can disconnect them in settings.",
          cta: {
            label: "How MCP works",
            href: "/platform/mcp"
          }
        }
      ]
    },
    {
      kind: "faq",
      title: "Reviewing access",
      items: [
        {
          q: "When should I review team roles?",
          a: "Check the member list when responsibilities change or a project with an outside partner ends. Update each role to match the work that remains."
        },
        {
          q: "Does a brand reviewer need editing access?",
          a: "Viewers can read and leave feedback. Reserve the editor role for people who update brand content."
        },
        {
          q: "How can I check a connected tool?",
          a: "Review the brand you authorized in connection settings. Ask about an approved term and compare the response with the guide. Disconnect any tools you no longer use."
        },
        {
          q: "What if I notice unexpected access?",
          a: "Review the members and tools connected to the affected brand. Send a report describing what you saw and when. Remove sensitive details from any screenshots."
        }
      ]
    },
    {
      kind: "cta",
      title: "Spotted a security issue?",
      lead: "Tell us which page you were on, roughly when it happened and what you saw. Keep passwords, verification codes and secret connection links out of the report.",
      buttons: [
        {
          label: "Report a security concern",
          href: "/contact?topic=security"
        },
        {
          label: "Privacy policy",
          href: "/privacy"
        }
      ]
    }
  ]
};

export const platformPages: PageDoc[] = [platform, arabic, security];
