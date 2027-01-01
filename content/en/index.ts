import { currentPricingTeaser } from "../current-pricing.ts";
import type { SiteCopy } from "../types";

/*
 * Pricing copy is driven live by content/current-pricing.ts and /billing/plans/.
 */

/*
 * English page copy — markyos_landing_page_copy.md v1.0 (16 Oct 2026).
 *
 * This is approved copy. Edits are copy decisions, not code changes: keep the
 * voice rules in §1.5 (short sentences, "you" over "we", real nouns, no
 * exclamation marks, none of "revolutionary / seamless / leverage / unlock").
 *
 * Two things in here are deliberately unfinished and must not ship as they
 * stand. Each is marked CONFIRM at its line, and both are listed in
 * docs/BEFORE-PUBLISH.md:
 *   - "No card needed" on the free plans
 *   - the founder note, which Abdullah rewrites in his own words
 */

export const copy: SiteCopy = {
  meta: {
    title: "Markyos · The bilingual brand hub for studios and companies",
    description:
      "Discovery forms, strategy, files, guidelines and brand voice in one place, in Arabic and English. Built for studios, freelancers and companies. Start free.",
    ogTitle: "Studios build it. Companies live it.",
    ogDescription:
      "One home for your whole brand, with Nabeeh, an AI mentor that knows it and works with you at every step. In Arabic and English, as equals.",
  },

  chips: {
    comingSoon: "Coming soon",
    arrivingSoon: "Arriving soon",
  },

  /*
   * The chrome, copy v6 (9 Dec 2026): the menus, and the footer in the
   * reference's five columns. Platform lists the thirteen feature pages by
   * stage, with Nabeeh as the side card; Solutions is the three audiences.
   */
  nav: {
    items: [
      {
        label: "Solutions",
        href: "/solutions",
        grouping: "audience",
        groups: [
          {
            heading: "Who it's for",
            line: "",
            items: [
              {
                title: "Studios",
                line: "See where each project stands and what's ready to hand over.",
                href: "/solutions/studios",
                icon: "layers",
              },
              {
                title: "Freelancers",
                line: "Find the questions worth asking before you design.",
                href: "/solutions/freelancers",
                icon: "user",
              },
              {
                title: "Companies",
                line: "Give every team a reliable place to check brand decisions.",
                href: "/solutions/companies",
                icon: "building",
              },
            ],
          },
          {
            heading: "Workflows",
            line: "",
            items: [
              {
                title: "Discovery and brief analysis",
                line: "Sharper questions and AI analysis before you design.",
                href: "/solutions/discovery",
                icon: "form",
              },
              {
                title: "Guideline sites",
                line: "Interactive brand guides linked to approved files.",
                href: "/solutions/guideline-sites",
                icon: "book",
              },
              {
                title: "Leadership alignment",
                line: "Compare leadership answers before settling on wording.",
                href: "/solutions/leadership-alignment",
                icon: "users",
              },
            ],
          },
          {
            heading: "Explore solutions",
            line: "",
            items: [
              {
                icon: "grid",
                title: "All solutions",
                line: "Find the starting point for your team",
                href: "/solutions",
              },
              {
                icon: "exchange",
                title: "Client handoff",
                line: "Hand over the guide and files together",
                href: "/solutions/client-handoff",
              },
              {
                icon: "languages",
                title: "Arabic and English",
                line: "Give each language room to sound natural",
                href: "/platform/arabic",
              },
            ],
          },
        ],
      },
      {
        label: "Product",
        href: "/platform",
        grouping: "audience",
        featured: {
          kind: "nabeeh",
          eyebrow: "Brand AI",
          title: "Meet Nabeeh",
          line: "Get answers grounded in your brand strategy and voice.",
          href: "/platform/nabeeh",
        },
        groups: [
          {
            heading: "Core workspace",
            line: "",
            items: [
              {
                title: "Brand strategy",
                line: "Keep positioning and audience close to every decision.",
                href: "/platform/strategy-hub",
                icon: "bullseye",
              },
              {
                title: "Assets and guidelines",
                line: "Approved files linked straight to guide sections.",
                href: "/platform/assets",
                icon: "folderOpen",
              },
              {
                title: "Visual identity",
                line: "Test palettes and pair Arabic and Latin typography.",
                href: "/platform/visual-identity",
                icon: "palette",
              },
            ],
          },
          {
            heading: "AI & connections",
            line: "",
            items: [
              {
                title: "Voice checker",
                line: "Score drafts against your voice with clear reasons.",
                href: "/solutions/tone-checker",
                icon: "check",
              },
              {
                title: "Connect your AI tools",
                line: "Your tools read your brand through MCP and suggest. You decide.",
                href: "/platform/mcp",
                icon: "sync",
              },
              {
                title: "Mockup builder",
                line: "Place your approved logo into realistic scenes.",
                href: "/platform/mockup-builder",
                icon: "image",
              },
            ],
          },
          {
            heading: "Platform essentials",
            line: "",
            items: [
              {
                icon: "layers",
                title: "All features",
                line: "Explore everything in the platform",
                href: "/platform",
              },
              {
                icon: "languages",
                title: "Arabic and English",
                line: "Independent reading direction per language",
                href: "/platform/arabic",
              },
              {
                icon: "shieldAlt",
                title: "Security & roles",
                line: "Control who can edit or view your brand",
                href: "/security",
              },
            ],
          },
        ],
      },
      {
        label: "Pricing",
        href: "/pricing",
      },
      {
        label: "Resources",
        href: "/resources",
        grouping: "audience",
        featured: {
          kind: "colors",
          eyebrow: "Markyos tools",
          title: "Color generator",
          line: "Build a palette, check contrast and export your colors.",
          href: "/tools/colors",
          badge: "Free",
        },
        groups: [
          {
            heading: "Learn & apply",
            line: "",
            items: [
              {
                title: "Blog",
                line: "Brand decisions in practice, from brief to launch.",
                href: "/blog",
                icon: "penSquare",
              },
              {
                title: "Guides",
                line: "Practical steps for your next brand project.",
                href: "/guides",
                icon: "book",
              },
            ],
          },
          {
            heading: "Compare & support",
            line: "",
            items: [
              {
                title: "Comparisons",
                line: "What happens after you find the file?",
                href: "/compare",
                icon: "sliders",
              },
              {
                title: "Help center",
                line: "Search by feature or the step you are working on.",
                href: "/help",
                icon: "help",
              },
            ],
          },
          {
            heading: "Markyos",
            line: "",
            items: [
              {
                icon: "info",
                title: "About us",
                line: "Why we built Markyos for two languages",
                href: "/about",
              },
              {
                icon: "chartLine",
                title: "Roadmap",
                line: "What is live today and what is planned",
                href: "/roadmap",
              },
              {
                icon: "envelope",
                title: "Contact",
                line: "Ask a question or suggest an improvement",
                href: "/contact",
              },
            ],
          },
        ],
      },
    ],
    login: "Log in",
    startFree: "Start free",
    languageLabel: "Site language",
    menuLabel: "Menu",
    skipToContent: "Skip to content",
  },

  footer: {
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Overview", href: "/platform" },
          { label: "Meet Nabeeh", href: "/platform/nabeeh" },
          { label: "Brand strategy", href: "/platform/strategy-hub" },
          { label: "Assets and guidelines", href: "/platform/assets" },
          { label: "Voice checker", href: "/solutions/tone-checker" },
          { label: "Connect your AI tools", href: "/platform/mcp" },
        ],
      },
      {
        heading: "Solutions",
        links: [
          { label: "Studios", href: "/solutions/studios" },
          { label: "Freelancers", href: "/solutions/freelancers" },
          { label: "Companies", href: "/solutions/companies" },
          { label: "Pricing", href: "/pricing" },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Brand color palette generator", href: "/tools/colors" },
          { label: "Guides", href: "/guides" },
          { label: "Comparisons", href: "/compare" },
          { label: "Help center", href: "/help" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About us", href: "/about" },
          { label: "Contact", href: "/contact" },
          { label: "Roadmap", href: "/roadmap" },
        ],
      },
    ],
    line: "At home in both languages.",
    legalHeading: "Legal",
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Security", href: "/security" },
      { label: "Cookie settings", href: "/cookies" },
    ],
    copyright: "© 2027 Markyos",
  },

  announcement: {
    live: {
      text: "New: Markyos is open. Studios and companies can start free today.",
      cta: { label: "See what's new", href: "/whats-new" },
    },
    // The scarcity is real — these are the actual beta sizes — so it creates
    // urgency without inventing it.
    beta: {
      text: "Private beta is open for 25 studios and 15 companies in the Gulf and Southeast Asia.",
      cta: { label: "Apply for a spot", href: "/start" },
    },
  },

  home: {
    hero: {
      /*
       * §1.1 option A, the deck's recommended headline. B to E are in the
       * copy deck and belong to ads and the audience pages; E is the v1.0
       * line this one replaced, "Build the brand. Hand it over. Keep it
       * alive.", which the deck keeps for the studios page.
       */
      eyebrow: "The brand hub, in Arabic and English",
      headline: "Studios build it.",
      headlineAccent: "Companies live it.",
      subheadline:
        "From the first client brief to the daily post, your whole brand lives in one bilingual hub, with Nabeeh beside you.",
      studioCta: { label: "I design brands for clients", href: "/start?type=studio" },
      companyCta: { label: "I run my company's brand", href: "/start?type=company" },
      microcopy: "Try it free for 14 days. No card needed.",
      /*
       * The scroll story's two strings.
       *
       * The elements are the hub's own sidebar, in the hub's own order, so
       * the names flying into the window are the names found inside it.
       */
      scene: {
        elements: ["Logo", "Colour", "Type", "Tone", "Moodboard", "Strategy", "Icons"],
        templatesLabel: "Three ready-made templates for the guideline site",
      },
      // §6.3. The spot counts are the real beta sizes, and the locked price is
      // a commitment — do not change either without changing the offer.
      beta: {
        studioCta: { label: "Apply for the studio beta", href: "/start?type=studio" },
        companyCta: { label: "Apply for the company beta", href: "/start?type=company" },
        microcopy:
          "25 studio spots and 15 company spots. Free during the beta, and your beta price is locked for 12 months.",
      },
    },

    proofStrip: {
      facts: [
        "7 tools in one platform",
        "Arabic and English, from line one",
        "A guideline site that builds itself in minutes",
        "Your first AI analysis, free",
      ],
    },

    productGlimpse: {
      headline: "One brand. Every place it needs to live.",
      body: [
        "Discovery answers turn into strategy. Strategy and the final files turn into a guideline site. The site turns into the hub your client's team opens every day.",
        "No copying and pasting at any step, so nothing goes out of date.",
      ],
      // The same four stages the paragraph above describes, as a list you can
      // scan. Order is the product's order and is not a layout choice.
      flow: [
        { name: "Questionnaire", line: "Questions in both languages, answered by your client with no account" },
        { name: "Strategy", line: "Drafts from the analysis, and you accept what helps" },
        { name: "Guide", line: "A site that builds itself from the project's files" },
        { name: "The hub", line: "Opened by your client's team every day" },
      ],
    },

    problem: {
      eyebrow: "How a brand gets built today",
      headline: "Brands don't die. They drift.",
      body: [
        "Brands get lost in the gaps between tools: sales uses the old logo, Arabic drifts from English, and every question lands on one desk.",
        "Nobody did anything wrong. The brand just never had a home. We call this brand decay.",
      ],
      cards: [
        { headline: "Sales is still using the old logo.", line: "Sales deck · slide 4" },
        { headline: "The Arabic says what the English never did.", line: "Summer Sale, up to 30%" },
        {
          headline: "Every brand question lands on one desk.",
          line: "Where's the latest version of the logo?",
        },
      ],
      transition: "Nobody did anything wrong. The brand just never had a home.",
      lead: "Five stops, five disconnected tools, and files lost in between.",
      stationColumns: { station: "Stop", tool: "Usual tool", what: "What happens" },
      stations: [
        {
          station: "Discovery",
          tool: "Google Forms · Typeform",
          what: "Retyped manually into another file.",
          icon: "form",
        },
        {
          station: "Strategy",
          tool: "Word · Notion · PowerPoint",
          what: "Presented once, then filed away.",
          icon: "fileAlt",
        },
        {
          station: "Files",
          tool: "Google Drive · Dropbox",
          what: "“logo_final_2_new.png” and five versions.",
          icon: "folder",
        },
        {
          station: "Handoff",
          tool: "WeTransfer",
          what: "The link expires. So does the relationship.",
          icon: "package",
        },
        {
          station: "Everyday writing",
          tool: "ChatGPT · Grammarly",
          what: "Confident copy, wrong brand voice.",
          icon: "commentDots",
        },
      ],
    },

    shift: {
      headline: "A brand isn't a document. It's a place.",
      body: [
        "A place where the logo is always the right one. Where the strategy and the voice sit next to the files they explain. Where the Arabic and the English are written together, not one after the other. And where anyone in the company can find the answer without asking.",
        "That place is Markyos. A studio builds it. A company runs it.",
      ],
      cta: { label: "See how it works for you", href: "#choose-path" },
    },

    choosePath: {
      headline: "Three ways in. One brand.",
      youGetLabel: "You start with",
      studio: {
        label: "Studios and agencies",
        who: "Every client on one board.",
        headline: "Run every client project from brief to handoff and see each stage at a glance.",
        youGet: "Discovery forms, AI brief analysis and the studio board.",
        cta: { label: "I design brands for clients", href: "/start?type=studio" },
      },
      company: {
        label: "Companies",
        who: "One company, one voice.",
        headline: "Your team finds the right logo, asks the hub, and writes on brand everywhere.",
        youGet: "Brand hub, tone check and Ask the Brand.",
        cta: { label: "I run my company's brand", href: "/start?type=company" },
      },
      freelancer: {
        label: "Freelancers",
        who: "Work alone. Show up as a team.",
        headline: "A strategist's brief, sharp AI analysis, and a living guide built in minutes.",
        youGet: "AI brief analysis, guideline site and handoff.",
        cta: { label: "Start as a freelancer", href: "/start?type=freelancer" },
      },
      closing:
        "The studio builds it, and the company runs it. The whole brand moves into the client's space in one click.",
    },

    studioPath: {
      eyebrow: "For studios",
      headline: "From the first question to the final handoff. In one place.",
      subheadline:
        "Every step feeds the next one. Skip any step you don't need, or start from the middle with a brand you've already designed.",
      stepLabel: "Step",
      steps: [
        {
          name: "Discover",
          feature: "question-library",
          headline: "Send a brief your client will actually finish.",
          body: "Bilingual discovery forms your client answers at their own link, in Arabic or English, without making an account. Start from a template for a new brand, a rebrand or a sub-brand, then add, remove or reorder questions from a library written by a brand strategist, not a translation tool. Paste your call notes in too, so nothing said on Zoom gets lost.",
          smallPrint: "Forms and responses are free and unlimited on every plan.",
        },
        {
          name: "Analyze",
          feature: "brief-analysis",
          headline: "Get a senior strategist's read on the answers. The first one's free.",
          body: "Markyos reads the brief and your call notes and gives you a structured report: goals, audience, competitors, personality signals, and the two things a junior designer would miss: the contradictions in what the client said, and the questions you still need to ask. It ends with two or three strategic routes the brand could take. Every finding lands as a draft. You accept what's useful. Nothing goes into the strategy without you.",
          smallPrint: "One free analysis in every project, on every plan. Re-runs come with your plan's monthly limit.",
        },
        {
          name: "Strategize",
          headline: "Write the strategy where the brand will live.",
          body: "Vision, mission, purpose, positioning, personas, voice traits, values and competitors, in both languages. Accept the analysis drafts you agree with, write the rest yourself, and the strategy flows straight into the guideline site later. Doing visual identity only? Skip it.",
        },
        {
          name: "Explore",
          headline: "Find the direction with your client, not just for them.",
          body: "Collect references on a moodboard and Markyos pulls the palette out of the real pixels in your images. Group them, cull them, and show the client a direction they can react to.",
          coming: {
            feature: "art-direction",
            headline: "AI art direction.",
            body: "Nabeeh reads your board and turns it into mood words, a rationale for the palette, and Arabic and Latin type pairings.",
          },
        },
        {
          name: "Design",
          headline: "Keep designing in the tools you love.",
          body: "Markyos isn't a design tool, and it doesn't want to be. Design the identity in Figma, Illustrator or whatever you use. Everything you need to design well (the brief, the analysis, the strategy, the boards) is one tab away.",
        },
        {
          name: "Deliver",
          feature: "brand-kit-intake",
          headline: "Drop the zip. We'll sort it.",
          body: "Drag in the final folder. Markyos opens it in your browser, finds the logos (and guesses which is primary, icon, mono or reversed), groups the fonts into families and checks which ones cover Arabic, pulls the colours, and files the rest. Then it shows you one screen that says “We found 6 logo files, two font families and 9 colours”, so you can confirm and move on.",
        },
        {
          name: "Build",
          feature: "auto-compose",
          headline: "Your guideline site, built in a few clicks.",
          body: "Pick one of 8 looks. Markyos assembles the site from what the project already holds: the logo system with clearspace and misuse examples, the colour section with a contrast check, typography in Arabic and Latin, imagery, and the strategy you accepted. Sixteen sections build themselves when their data exists. Then edit anything, with 19 layouts and a full builder, on desktop, tablet and phone.",
        },
        {
          name: "Hand off",
          feature: "handoff",
          headline: "Hand it over like it's worth what they paid.",
          body: "Invite your client, and the hub becomes theirs. Their own brand site, live and editable, with their own login. You stay on as an editor, and the brand moves to their account and their plan. No zip file. No “final_FINAL_v3.pdf”. A brand they can actually use.",
        },
      ],
      cta: { label: "Start your first project free", href: "/start?type=studio" },
    },

    handoffLoop: {
      feature: "handoff",
      headline: "Build the brand. Hand it over. Keep it alive.",
      body: [
        "Build the strategy, the identity and the guideline free, and publish your first guideline site free, with the badge. Every other brand you share takes a monthly plan, priced by the owner's account type.",
        "Hand it over and your client owns it, plan and all. You stay on as an editor, so the brand keeps your standard after launch.",
      ],
      strip: [
        { label: "You build", line: "the brand, the strategy, the hub" },
        { label: "They own", line: "a live brand hub with their name on it" },
        { label: "You stay", line: "on the team, as an editor" },
      ],
      cta: { label: "I make brands for clients", href: "/start?type=studio" },
    },

    company: {
      eyebrow: "For companies",
      headline: "Your whole company, on brand. In both languages.",
      subheadline:
        "Markyos holds your strategy, your assets and your voice in one hub, and helps everyone use them right, so you stop being the brand's help desk.",
      partLabel: "Part",
      parts: [
        {
          name: "Set it up your way",
          headline: "Start from wherever your brand is today.",
          table: [
            {
              condition: "Brand files and maybe an old PDF",
              action: "Import. Drop the files in and Markyos builds the hub from them",
            },
            {
              condition: "A logo and colours, but nothing written down",
              action:
                "Define. Send a short questionnaire to your leadership and let Markyos show you where they agree and where they don't",
            },
            {
              condition: "Nothing yet",
              action:
                "Bring your studio. Invite the studio you already work with, or start with one",
            },
          ],
        },
        {
          name: "Get your leaders on the same page",
          feature: "stakeholder-workshop",
          headline: "Find out what your leadership really thinks the brand is.",
          body: [
            "Send the same brand questions to your CEO, sales, marketing and customer service. Each person answers alone, in Arabic or English. Markyos compares the answers and shows you where leadership agrees, where they don't (“premium” from the CEO, “affordable” from sales), and which questions nobody could answer.",
            "It's the most useful page you'll bring to your next management meeting. The first one is free.",
          ],
        },
        {
          name: "Define the voice once",
          feature: "voice-profile",
          headline: "Write down how you sound, so everyone can sound like it.",
          body: [
            "Set three to five voice traits (“we are / we are not”), add examples of content that's perfectly on-brand, and decide how the voice shifts for social, email, website, ads and customer service. Choose the Arabic register for each channel (Modern Standard Arabic, Gulf, Egyptian or Levantine), UK or US English, and whether mixing is fine.",
            "Then build your term base: preferred words, banned words, product names, and the approved translation of each one in both directions.",
          ],
          coming: {
            feature: "department-playbooks",
            headline: "Department playbooks.",
            body: "Each team gets its own page: who they talk to, key messages in both languages, and a voice dial that shifts the master voice a step warmer for HR or a step more precise for sales, while staying recognisably you.",
          },
        },
        {
          name: "Check before it goes out",
          headline: "The tone check gets its own section below.",
        },
        {
          name: "Bring everyone in",
          feature: "company-free-plan",
          headline: "Editors change the brand. Everyone else can use it, free.",
          body: [
            "On paid plans, viewers are unlimited and free. Your whole company can open the hub, download the right logo, and check their own writing, without you buying a seat for every person. Share approved files with your agency, printer or a journalist through a link that expires.",
          ],
          coming: {
            feature: "ask-the-brand",
            headline: "Ask the Brand.",
            body: "A sidebar assistant that answers “Can I put the logo on red?” or “What's our tagline in Arabic?” from your hub, with a link to the exact page. If the hub doesn't say, it tells you, and the question goes on your list of gaps to fill.",
          },
        },
      ],
      cta: { label: "Set up your brand free", href: "/start?type=company" },
    },

    toneChecker: {
      feature: "tone-checker",
      eyebrow: "The tone check",
      headline: "Is this on brand? Know in seconds. In Arabic and English.",
      body: "Paste any piece of content, pick the channel, and Markyos checks it against your voice, your department rules and your term base. Not a generic “friendly” or “formal” setting. Yours.",
      outputHeading: "What you get back",
      outputs: [
        { term: "A score out of 100", line: "with a word: On brand, Close, or Off brand" },
        { term: "A score for each voice trait", line: "with the reason in one line" },
        { term: "Flagged sentences", line: "with the rule or trait each one breaks" },
        { term: "Term problems", line: "a banned word, a product name translated wrong" },
        {
          term: "Arabic register mismatches",
          line: "Egyptian dialect on a channel set to Gulf, for example",
        },
      ],
      extrasHeading: "Two more things it does",
      extras: [
        { term: "Rewrite in brand voice.", line: "Keep the meaning, fix the voice." },
        {
          term: "Translate in brand voice.",
          line: "Arabic to English and back, following your term base and the register of the channel. Transcreation, not word-for-word.",
        },
      ],
      privacy:
        "Your text is checked, not kept. We store the score, not the words, unless you choose to save it (for 30 days).",
      comingHeading: "Coming next for the checker",
      coming: [
        { feature: "chrome-extension", label: "Check text anywhere you write, from a Chrome extension" },
      ],
      cta: { label: "Run your first tone check free", href: "/start?type=company" },
    },

    pillars: {
      headline: "Change it once. It changes everywhere.",
      body: "Most brand tools keep copies. A logo in the guidelines, another in the sales folder, another in a deck. Copies drift. Markyos keeps one of everything and shows it wherever it's needed, so when a colour changes, every page that uses it changes with it.",
      pillars: [
        {
          name: "Assets",
          headline: "Every file, one home",
          line: "Logos, fonts, colours, imagery and documents, with the right version always on top.",
        },
        {
          name: "Guidelines",
          headline: "The rules, as a real site",
          line: "A guideline site people actually open, built from the assets, never copies of them.",
        },
        {
          name: "Strategy",
          headline: "The thinking behind it",
          line: "Strategy and department pages that point back to the same assets and rules, so every team reads the same brand.",
        },
      ],
    },

    bilingual: {
      eyebrow: "Arabic and English",
      headline: "Right to left. Left to right. Always right.",
      body: "Arabic isn't an afterthought here. Markyos was built on both languages from line one: full interface mirroring, with briefs and templates written natively in both languages.",
      points: [
        { term: "Full mirroring", line: "every layout, menu and arrow" },
        { term: "Arabic and Latin logos", line: "each in its own slot" },
        { term: "Both scripts' typefaces", line: "side by side" },
        { term: "Arabic register", line: "set per channel" },
        { term: "Fixed terms", line: "across both languages" },
      ],
      lineEn: "Every asset. Every instruction. Both directions.",
      lineAr: "كل الأصول. كل الإرشادات. بالاتجاهين.",
      features: [
        { term: "Full mirroring", line: "every layout, menu and arrow", icon: "layers" },
        { term: "Arabic and Latin logos", line: "each in its own slot", icon: "copyright" },
        { term: "Both scripts' typefaces", line: "side by side", icon: "font" },
        { term: "Arabic register", line: "set per channel", icon: "comments" },
        { term: "Fixed terms", line: "across both languages", icon: "book" },
      ],
      link: { label: "Built in Arabic", href: "/platform/arabic" },
    },

    aiRules: {
      headline: "AI does the first draft. You make the call.",
      body: "Markyos uses AI where it saves you real time: reading a brief, comparing stakeholder answers, checking content against your voice. It never gets the last word.",
      promises: [
        {
          term: "Drafts, never decisions",
          line: "Everything AI produces lands as a draft with its sources shown. Nothing changes in your brand until a person accepts it.",
        },
        {
          term: "Real artwork only",
          line: "AI never draws your logo or invents your brand's lettering. Your files are your files.",
        },
        {
          term: "Your words stay yours",
          line: "Content you check isn't stored unless you choose to save it.",
        },
        {
          term: "No surprise bills",
          line: "Every AI tool has a monthly limit you can see. If one runs out, it stops and asks. It never charges you on the side.",
        },
      ],
    },

    /*
     * v2 §03 — what the AI does, shown before it is explained.
     *
     * Three articles, each a picture with the words underneath. Taken from
     * `Markyos Homepage v2.dc.html`; the stance that used to open this part
     * of the page is still `aiRules`, now at /platform.
     */
    ecosystem: {
      headline: "One home.",
      headlineAccent: "Every piece connected.",
      body: "Your brand grows in one place. Answers become strategy, files become a living guide, and one colour change updates every page.",
      tools: [
        { label: "Discovery", tool: "Google Forms", icon: "form" },
        { label: "Strategy", tool: "Word · Notion", icon: "fileAlt" },
        { label: "Files", tool: "Drive", icon: "folder" },
        { label: "Handoff", tool: "WeTransfer", icon: "package" },
        { label: "Writing", tool: "ChatGPT", icon: "commentDots" },
      ],
      brainLabel: "Nabeeh",
      stages: [
        {
          name: "Create",
          what: "Discover the brand and build its guide.",
          who: "Studios and freelancers",
          icon: "pencilRuler",
        },
        {
          name: "Deliver",
          what: "Hand it over whole to its owner.",
          who: "Studio and client",
          icon: "key",
        },
        {
          name: "Run",
          what: "Live in everything the company writes.",
          who: "Companies",
          icon: "link",
        },
      ],
      closing: "One source of truth: a single version of every logo, colour and rule. Nabeeh reads from it.",
      link: { label: "All features", href: "/platform" },
    },

    aiAlongside: {
      eyebrow: "The AI behind every feature",
      headline: "Nabeeh notices",
      headlineAccent: "what you'd miss.",
      body: [
        "An AI mentor that reads your brand, not the internet.",
        "It asks before it tells, and shows before it judges. You decide.",
      ],
      dialogue: {
        speaker: "Nabeeh",
        badge: "Illustrative example",
        steps: [
          {
            label: "Asks",
            text: "Sara, one question before we go on. You wrote that the brand is premium, and that your audience is university students. The student you have in mind, how much do they spend on a coffee?",
          },
          {
            label: "Shows",
            text: "Many cafés hit the same tension. Some pick approachable luxury: an elevated feel at a price a student can still reach. Want to see how a positioning line reads that way?",
          },
          {
            label: "Respects your call",
            text: "Understood, your call Sara. I logged it as an open question in the strategy so we can revisit it whenever you like.",
          },
        ],
      },
      places: {
        headline: "One Nabeeh, at every step",
        rows: [
          { where: "Discovery forms", what: "Finds contradictions and missing questions before design." },
          { where: "Leadership alignment", what: "Shows where leaders agree and where they don't." },
          { where: "Strategy hub", what: "Turns findings into drafts and thinks with you." },
          { where: "Guideline site", what: "Drafts bilingual section copy from your strategy." },
          { where: "Mockup builder", what: "Stages scenes with your approved identity." },
          { where: "Tone check", what: "Scores, rewrites and translates in your brand voice." },
          { where: "Ask the Brand", what: "Answers your team from the hub, citing the source." },
        ],
        closing: "What it learns at one step carries to the next, always reading the latest version.",
      },
      threePeople: {
        headline: "Three people, one Nabeeh",
        cards: [
          {
            who: "For freelancers",
            lead: "Your private coach.",
            text: "Reads client briefs with you and stays completely invisible to your client.",
          },
          {
            who: "For founders",
            lead: "A mentor from the ground up.",
            text: "Asks only about the gaps until your strategy is whole.",
          },
          {
            who: "For company teams",
            lead: "A colleague who knows the brand.",
            text: "Answers quick questions instantly and explains judgment calls.",
          },
        ],
      },
      whyNot: {
        headline: "Why not just ChatGPT?",
        points: [
          "You explain your brand in every chat. Nabeeh already read it.",
          "It writes in a generic voice. Nabeeh writes in yours, in both languages.",
          "It sees one prompt. Nabeeh sees the whole brand.",
        ],
        closing: "ChatGPT knows the world. Nabeeh knows your brand.",
      },
      limitsHeadline: "Clear limits",
      limits: [
        "Nabeeh suggests sourced drafts, changes nothing without approval, and never draws a logo.",
      ],
      connector: {
        line: "On paid plans, ChatGPT and Claude can read your brand via the AI Connector, and suggest Strategy changes that wait for your approval.",
      },
      cta: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
    },

    /*
     * v2 §04 — the platform, as seven windows onto it.
     *
     * The headline is `pillars.headline` verbatim: the same approved line, and
     * this section is what that line was always claiming. The three pillars
     * themselves are still rendered at /platform, where they have room to be
     * read rather than looked at.
     */
    platformGrid: {
      headline: "Everything a brand needs. And what's inside each part.",
      cta: { label: "See the platform", href: "/platform" },
      subheadline:
        "Every module works on its own, and works better with the rest. Start anywhere.",
      stageLabels: {
        create: "Stage one · Create",
        handOver: "Stage two · Hand over",
        manage: "Stage three · Manage",
      },
      replacesLabel: "Replaces:",
      moduleLabel: "Module",
      modules: [
        {
          n: 1,
          stage: "create",
          name: "The discovery form",
          replaces: "Google Forms and Typeform",
          promise: "Better questions, and answers that turn into work.",
          icon: "form",
          feats: [
            {
              name: "Ready-made templates",
              line: "New brand, redesign, sub-brand, naming project, product launch.",
            },
            {
              name: "A bilingual question library",
              line: "Every question written by a brand strategist in Arabic and English. Add, remove, reorder.",
            },
            {
              name: "Questions built for brands",
              line: "Personality sliders, priority ranking, reference-image picking, and a current-logo upload.",
            },
            {
              name: "A client link with no account",
              line: "They answer in Arabic or English, and the form carries your studio's logo and colours.",
            },
            {
              name: "Simple logic",
              line: "Show or hide a question based on an earlier answer.",
            },
            {
              name: "Call notes",
              line: "Paste your notes or a Zoom transcript, so they feed the analysis alongside the answers.",
            },
            { name: "Free and unlimited", line: "On every plan." },
          ],
          link: { label: "The discovery form and AI analysis", href: "/platform/discovery-forms" },
        },
        {
          n: 2,
          stage: "create",
          name: "The strategy hub",
          replaces: "Word files and decks",
          promise:
            "Most strategies live in a file nobody opens after the meeting. Here it lives where it gets used.",
          icon: "layers",
          feats: [
            { name: "Brand foundations", line: "Vision, mission, purpose and values." },
            {
              name: "Positioning and competitors",
              line: "Where your brand stands, and who stands around it.",
            },
            {
              name: "Audiences",
              line: "Who you're speaking to, and what they need to hear.",
            },
            {
              name: "Voice traits",
              line: "“We are this, not that”. The basis for the tone check later.",
            },
            {
              name: "Both languages",
              line: "Every field in Arabic and English, side by side.",
            },
            {
              name: "From the analysis in one click",
              line: "AI findings arrive as drafts; accept the ones that fit.",
            },
            {
              name: "It carries itself across",
              line: "Approved strategy shows up in the guideline site and the brand voice, with no copying.",
            },
            {
              name: "A strategy assistant and brainstorm",
              line: "Thinks with you about positioning, naming and lines.",
              chip: "strategy-ai",
            },
          ],
          link: { label: "The strategy hub", href: "/platform" },
        },
        {
          n: 3,
          stage: "create",
          name: "Moodboards",
          replaces: "Milanote and Pinterest",
          promise: "Your references don't stay images. They become decisions.",
          icon: "grid",
          feats: [
            {
              name: "An ordered board",
              line: "Ready-made zones to group references by what they are.",
            },
            {
              name: "Colour from your images",
              line: "Markyos pulls the palette out of the real pixels in your images and proposes it as a draft.",
            },
            {
              name: "Private until you approve it",
              line: "Inspiration references never appear on a public page.",
            },
            {
              name: "AI art direction",
              line: "Nabeeh reads the board and suggests mood words, colours, and Arabic/Latin font pairings.",
              chip: "art-direction",
            },
          ],
          link: { label: "Moodboards", href: "/platform" },
        },
        {
          n: 4,
          stage: "create",
          name: "The asset hub",
          replaces: "Google Drive and Dropbox",
          promise: "Drop the folder. We'll do the sorting.",
          icon: "folderOpen",
          feats: [
            {
              name: "File intake",
              line: "Drop a folder or a zip, and Markyos opens it in your browser.",
            },
            {
              name: "Automatic sorting",
              line: "It recognises logos and which kind each one is, groups fonts into families, and extracts colours.",
            },
            {
              name: "Arabic fonts",
              line: "It checks which fonts actually support Arabic.",
            },
            {
              name: "One confirmation",
              line: "“We found 6 logo files, two font families and 9 colours.” You confirm and move on.",
            },
            {
              name: "One correct version",
              line: "Every file in its place, and the approved version always in front.",
            },
            {
              name: "Font licences",
              line: "Fonts not licensed for distribution are shown but not downloadable.",
            },
          ],
          link: { label: "The asset hub", href: "/platform" },
        },
        {
          n: 5,
          stage: "create",
          name: "The guideline site",
          replaces: "A PDF guideline and Guidelines.site",
          promise: "From the final files to a complete guideline site. In a few clicks.",
          icon: "book",
          feats: [
            {
              name: "8 ready-made looks",
              line: "Pick one, and the site is built from what the project contains.",
            },
            {
              name: "16 sections that build themselves",
              line: "The logo system with clear space and misuse examples, colour with contrast checks, type, imagery, strategy.",
            },
            {
              name: "A full editor",
              line: "19 section layouts, blocks you add as you like, undo and redo.",
            },
            {
              name: "Both languages",
              line: "One guideline every visitor reads in their own language, not two guidelines.",
            },
            { name: "On every screen", line: "Review on desktop, tablet and phone." },
            {
              name: "It updates itself",
              line: "Change a colour in the assets and it changes on every page of the guideline.",
            },
            {
              name: "Safe publishing",
              line: "A Markyos link or password protection. Your own domain is coming soon.",
            },
          ],
          link: { label: "The guideline site", href: "/platform/guideline-site" },
        },
        {
          n: 6,
          stage: "create",
          name: "The studio board",
          replaces: "Tracking spreadsheets and Trello",
          promise: "Every client, and every stage they're in, at a glance.",
          icon: "scan",
          feats: [
            {
              name: "A track per project",
              line: "Discovery, analysis, strategy, exploration, design, intake, build, handoff. Skip what you don't need.",
            },
            {
              name: "A board by stage",
              line: "All your projects in columns, so you know what needs you today.",
            },
            { name: "Team and roles", line: "Owner, editor, viewer." },
            {
              name: "Clients as guests",
              line: "On the form and the review, with no account and no limit.",
            },
            {
              name: "Sign-off pins",
              line: "Your client approves the core guideline sections, and every approval is kept with its date.",
            },
          ],
          link: { label: "The studio board", href: "/platform/studio-board" },
        },
        {
          n: 7,
          stage: "handOver",
          name: "Handoff",
          replaces: "The zip file and the goodbye email",
          promise:
            "No zip. No “final_FINAL_v3.pdf”. A brand your client genuinely owns.",
          icon: "key",
          feats: [
            {
              name: "Ownership transfer",
              line: "Invite your client, and the hub becomes theirs on their own account.",
            },
            { name: "You keep a role", line: "Editor or viewer, whichever you agreed." },
            {
              name: "Their plan, their account",
              line: "The brand moves to your client's account, and its plan is theirs to keep.",
            },
            {
              name: "Free to hand over",
              line: "Handing a brand over costs nothing, on any account type.",
            },
          ],
          link: { label: "How handoff works", href: "/platform/handoff" },
        },
        {
          n: 8,
          stage: "manage",
          name: "Brand voice and the tone check",
          replaces: "Grammarly and Writer, for everything to do with your brand's voice",
          promise: "Does this text speak in your brand's voice? Know in seconds.",
          icon: "penSquare",
          feats: [
            {
              name: "Voice traits and examples",
              line: "Write how your brand speaks once, with sample text that shows it.",
            },
            {
              name: "An Arabic register per channel",
              line: "Modern Standard, Gulf, Egyptian or Levantine, and British or American English.",
            },
            {
              name: "A term base",
              line: "Preferred, banned, do-not-translate, and the approved translation for every word.",
            },
            {
              name: "The quick review",
              line: "A score out of 100, the reason for every note, banned words, and register mismatches.",
            },
            {
              name: "The deep review",
              line: "An explanation for every note, and a suggested rewrite for each sentence.",
            },
            {
              name: "Rewrite, or translate, in the brand's voice",
              line: "Arabic to English and back, following your term base.",
            },
            { name: "Your text isn't stored", line: "We keep the score, not the words." },
          ],
          link: { label: "Brand voice", href: "/solutions/brand-voice" },
          link2: { label: "The tone check", href: "/solutions/tone-checker" },
        },
        {
          n: 9,
          stage: "manage",
          name: "The whole company",
          replaces: "Shared folders, and “where's the logo?” messages",
          promise: "Editors change the brand. Everyone else uses it, free.",
          icon: "building",
          feats: [
            {
              name: "Unlimited viewers",
              line: "On paid plans every employee gets into the hub free, downloads the right file, and checks their own writing.",
            },
            {
              name: "Align the leadership",
              line: "One workshop for your leaders, and a report showing where they agree and where they don't. The first report is free.",
            },
            {
              name: "Partner links",
              line: "Share approved files with your agency or printer over a link that expires on a date you set.",
            },
            {
              name: "Invite the studio",
              line: "Your studio works inside your brand without counting against your editors.",
            },
            {
              name: "Department playbooks",
              line: "Voice and key messages per department, and a bilingual signature for every employee.",
              chip: "department-playbooks",
            },
            {
              name: "Templates, reviews and brand health",
              line: "Posts and decks with your real assets, approvals before publishing, and a dashboard you show the board.",
              chip: "brand-health",
            },
          ],
          link: { label: "Viewers and sharing", href: "/platform/viewers-sharing" },
        },
      ],
      cells: [
        { name: "Discovery", href: "/platform#discovery" },
        {
          name: "Asset library",
          line: "Drop the final zip. Markyos sorts primary, icon, mono and reversed.",
          href: "/platform#assets",
        },
        {
          name: "Guideline site",
          line: "Logo, colour with a contrast check, type in both scripts. Built in a few clicks.",
          href: "/platform#guidelines",
        },
        {
          name: "Handoff",
          line: "No zip, no final_FINAL_v3.pdf. The client owns a live hub.",
          href: "/platform#handoff",
        },
        {
          name: "Unlimited viewers",
          line: "Pay for the people who change the brand, not the people who use it.",
          href: "/pricing",
        },
        {
          name: "Rights and expiry",
          line: "Usage windows per region, pulled before they lapse.",
          href: "/platform#rights",
        },
        {
          name: "Brand health",
          line: "See what got checked, what got fixed and where the Arabic is missing.",
          href: "/platform#health",
        },
      ],
    },
    replaceStack: {
      headline: "Fewer files. A clearer brand.",
      columns: {
        job: "Task",
        usually: "Today",
        markyos: "In Markyos",
        change: "What changes",
      },
      rows: [
        {
          job: "Discovery and analysis",
          usually: "Google Forms · ChatGPT",
          markyos: "Bilingual brief and AI analysis",
          change: "Catches contradictions and gaps. First one free",
        },
        {
          job: "Strategy",
          usually: "Word · Notion · decks",
          markyos: "Bilingual strategy hub",
          change: "Flows straight into the guide and voice",
        },
        {
          job: "Brand assets",
          usually: "Google Drive · Dropbox",
          markyos: "Auto-sorted asset library",
          change: "One approved version of every logo, font and colour",
        },
        {
          job: "Guideline site",
          usually: "PDF · Guidelines.site",
          markyos: "Auto-built guideline site",
          change: "Minutes instead of days, in both languages",
        },
        {
          job: "Client handoff",
          usually: "WeTransfer · email",
          markyos: "Live brand hub transfer",
          change: "Client owns it, with their name on it",
        },
        {
          job: "Brand voice",
          usually: "Grammarly · ChatGPT",
          markyos: "Arabic-aware tone check",
          change: "Checks against your voice and terms, per brand",
        },
        {
          job: "Team and AI tools",
          usually: "Repeated messages · ChatGPT",
          markyos: "Ask the Brand and AI Connector",
          change: "Your team and AI tools read your real brand",
        },
      ],
      line: "Fewer tabs. One brand. Both languages.",
      subheadline: "What matters isn't how many tools you drop. It's that everything left is connected.",
      trademarkNote: "Names above are trademarks of their owners, used for description only.",
      link: { label: "All comparisons", href: "/compare" },
      notReplacedHeadline: "What Markyos doesn't replace.",
      notReplaced: [
        {
          title: "Your design tool",
          line: "Design in Figma or Illustrator. Markyos takes the final files.",
          icon: "bezier",
        },
        {
          title: "Sales and invoicing",
          line: "Proposals and invoices stay in your tools.",
          icon: "invoice",
        },
        {
          title: "General whiteboards",
          line: "Keep Miro for general team meetings.",
          icon: "chalkboard",
        },
      ],
    },

    /*
     * One undated list, not three dated seasons.
     *
     * Copy deck v4.1 collapsed the roadmap, here and on /roadmap, for the
     * two reasons written at the roadmap block in content/pages/en/pricing.ts:
     * a dated promise is the one thing src/lib/status.ts exists to keep off
     * this site, and nine of the entries below named features v4.1 removed
     * from the product.
     *
     * This section is not rendered -- it was cut from the homepage on
     * 5 Nov 2026 with four others, and its copy stayed. That is exactly why
     * it was worth correcting: unrendered copy is where a promise survives
     * longest after it stops being true, and this one would have come back
     * with the section.
     */
    comingNext: {
      headline: "The ecosystem is growing. Here's what comes next.",
      subheadline: "We ship in the open, and without dates: each one arrives when it is real.",
      phases: [
        {
          season: "Coming soon",
          theme: "Already being built",
          items: [
            "Moodboards, with the palette pulled from your real images",
            "Art direction from Nabeeh",
            "Department playbooks",
            "Turn an old PDF guideline into a living hub",
            "Check your writing anywhere with a Chrome extension",
            "Reviews and approvals, and a brand health dashboard",
            "Download tracking on partner links",
            "Single sign-on and audit logs for larger teams",
          ],
        },
      ],
      link: { label: "See the full roadmap", href: "/roadmap" },
    },

    // Keep the homepage offer aligned with the pricing page and current checkout.
    pricingTeaser: currentPricingTeaser("en"),

    // CONFIRM: Abdullah to rewrite in his own words, and correct the regions
    // to match his real client history. Do not publish as drafted.
    founderNote: {
      headline: "Why we built this",
      body: [
        "I've worked as a brand designer and strategist since 2019. On every project I opened the same tools: a form in Google Forms, a board in Milanote, a strategy in a Word file, a folder in Drive, a guideline as a PDF. And every time, the brand faded within months of the handoff. And the Arabic was always the weakest part, because every one of those tools was built for English first.",
        "Markyos is the place I wanted on every one of those projects: one ecosystem where a brand is made, handed over, and lives, in Arabic and English as equals.",
      ],
      signature: "Abdullah Saeedan, Founder",
    },

    faq: {
      headline: "Questions. Short answers.",
      items: [
        {
          question: "Is Markyos a design tool?",
          answer: "No. Design in Figma or Illustrator; Markyos holds everything around the brand.",
        },
        {
          question: "Who is Nabeeh? Will my client see it?",
          answer:
            "Nabeeh is Markyos's built-in AI mentor. It reads your brand, writes sourced drafts, and stays invisible to your client.",
        },
        {
          question: "Does Nabeeh design logos?",
          answer: "Never. It reads and drafts words only; mockups use your own approved assets.",
        },
        {
          question: "Do I need a studio to use Markyos?",
          answer: "No. A company can start on its own and invite a studio later for free.",
        },
        {
          question: "What happens after handoff if my client doesn't pay?",
          answer:
            "Their hub stays live on Free with the “Made with Markyos” badge. When they subscribe, the badge goes.",
        },
        {
          question: "Can I connect ChatGPT or Claude to my brand?",
          answer: "Yes, on every paid plan. The tool reads your brand and can suggest Strategy changes, which apply only when you approve them. Team members connect their own tools, and the brand's owner can disconnect any of them.",
        },
      ],
      link: { label: "All questions", href: "/pricing#faq" },
    },

    finalCta: {
      eyebrow: "Start today",
      headline: "Build it. Hand it over. Keep it alive.",
      subheadline: "Your whole brand in one bilingual place. Open it a year from now, and find it as you left it.",
      studioCta: { label: "I design brands for clients", href: "/start?type=studio" },
      companyCta: { label: "I run my company's brand", href: "/start?type=company" },
      microcopy: "Try it free for 14 days. No card needed.",
      beta: {
        studioCta: { label: "Save my studio spot", href: "/start?type=studio" },
        companyCta: { label: "Save my company spot", href: "/start?type=company" },
        microcopy: "25 spots for studios and 15 for companies in the beta.",
      },
    },
  },
};
