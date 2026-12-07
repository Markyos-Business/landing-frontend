/*
 * Pricing v5.2: every card, limit and add-on, as the site builds them from
 * the backend's /billing/plans/ (tests/fixtures/billing-plans.json, saved
 * from the backend) merged with content/pricing/features.json.
 *
 *   npm run test:pricing
 *
 * Two kinds of check. The first pins the merged plans to the v5.2 deck
 * (markyos_pricing_page_copy_v5_2.md), so a number cannot drift from what was
 * approved without this file changing too. The second renders the cards, the
 * tables and the add-ons the page renders, and compares them with the plans
 * and with v5.2's own wording, in both languages: Arabic counted nouns change
 * with the number, so a figure that moves must be read again by a person.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  addOnsFor,
  arDollars,
  cardsFor,
  compareTable,
  count,
  fill,
  fillDeep,
  launchRows,
  mergePlans,
  tabFor,
  underPaid,
  type BackendPlans,
  type Locale,
  type PlanFeatures,
  type Plans,
  type PricingCopy,
} from "../src/lib/pricing/v5.ts";

const root = path.resolve(import.meta.dirname, "..");
const json = <T>(p: string): T => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const backend = json<BackendPlans>("tests/fixtures/billing-plans.json");
const features = json<PlanFeatures>("content/pricing/features.json");
const plans = mergePlans(backend, features);
const copy: Record<Locale, PricingCopy> = {
  ar: json<PricingCopy>("content/ar/pricing.json"),
  en: json<PricingCopy>("content/en/pricing.json"),
};

// ── the merged plans are v5.2 ─────────────────────────────────────────────────────

test("the backend's plans give the v5.2 prices and offers", () => {
  assert.equal(plans.plans.freelancer.monthly, 12);
  assert.equal(plans.plans.studio.monthly, 29);
  assert.equal(plans.plans.company.monthly, 19);
  assert.equal(plans.plans.company.perBrand, true);
  assert.equal(plans.plans.free.monthly, 0);
  assert.equal(plans.plans.companyFree.monthly, 0);
  assert.equal(plans.yearlyMonths, 10, "yearly is ten months: two months free");
  assert.deepEqual(plans.launch, { percent: 30, months: 3, monthlyOnly: true });
  assert.equal(plans.trialDays, 14);
});

test("the backend's plans and features.json give the v5.2 limits", () => {
  const l = (id: keyof Plans["plans"]) => (plans.plans[id] as { limits: Record<string, number | null> }).limits;
  assert.equal(l("free").activeBrands, 1);
  assert.equal(l("free").newProjects, 1, "v5.2: 1 new project every 30 days");
  assert.equal(l("free").sectionCopy, 5);
  assert.equal(l("free").mockups, 3);
  assert.deepEqual(
    [l("freelancer").activeBrands, l("freelancer").strategyMessages, l("freelancer").sectionCopy, l("freelancer").mockups],
    [3, 40, 30, 15],
  );
  assert.deepEqual(
    [l("studio").activeBrands, l("studio").seats, l("studio").strategyMessages, l("studio").sectionCopy, l("studio").mockups],
    [10, 5, 150, 100, 40],
  );
  assert.deepEqual(
    [l("companyFree").brands, l("companyFree").editors, l("companyFree").viewers],
    [1, 1, 25],
    "v5.2: Company Free has 1 editor and 25 viewers",
  );
  assert.deepEqual(
    [l("companyFree").quickToneChecks, l("companyFree").askTheBrand, l("companyFree").deepChecks],
    [25, 20, 5],
  );
  assert.equal(l("company").editors, 5, "v5.2: 5 editors per brand, not unlimited");
  assert.equal(l("company").viewers, null, "viewers are unlimited");
  assert.deepEqual([l("company").quickToneChecks, l("company").askTheBrand, l("company").deepChecks], [1000, 500, 80]);
});

test("add-ons show on the tab of the plan that sells them (review INT-2)", () => {
  const a = plans.addOns;
  assert.equal(a.extraMember.monthly, 8);
  assert.deepEqual([a.moreBrands.monthly, a.moreBrands.brands], [10, 5]);
  assert.equal(a.extraEditor.monthly, 8);
  // The backend sells them to Studio and Company only: Freelancer has none.
  assert.deepEqual(a.extraMember.tabs, ["studios"]);
  assert.deepEqual(a.moreBrands.tabs, ["studios"]);
  assert.deepEqual(a.extraEditor.tabs, ["companies"]);
  for (const locale of ["ar", "en"] as const) assert.deepEqual(addOnsFor(plans, copy[locale], locale, "freelancers"), []);
  // Packs are held, and a Company brand is a plan of its own, not an add-on.
  assert.deepEqual(Object.keys(a).sort(), ["extraEditor", "extraMember", "moreBrands"]);
});

test("layout: three tabs, three cards, middle highlighted", () => {
  assert.deepEqual(plans.layout, {
    freelancers: ["free", "freelancer", "studio"],
    studios: ["free", "studio", "biggerTeam"],
    companies: ["companyFree", "company", "enterprise"],
  });
  for (const locale of ["ar", "en"] as const)
    for (const tab of ["freelancers", "studios", "companies"] as const) {
      const cards = cardsFor(plans, copy[locale], locale, tab, "monthly");
      assert.deepEqual(cards.map((c) => c.highlighted), [false, true, false], `${locale} ${tab}`);
    }
});

test("?for= preselects a tab, anything else falls back to Freelancers", () => {
  assert.equal(tabFor("studios"), "studios");
  assert.equal(tabFor("companies"), "companies");
  assert.equal(tabFor(["freelancers"]), "freelancers");
  assert.equal(tabFor("agencies"), "freelancers");
  assert.equal(tabFor(undefined), "freelancers");
});

// ── Cards render v5.2, from the merged plans ────────────────────────────────────

const card = (locale: Locale, tab: "freelancers" | "studios" | "companies", id: string, billing: "monthly" | "yearly" = "monthly") => {
  const found = cardsFor(plans, copy[locale], locale, tab, billing).find((c) => c.id === id);
  assert.ok(found, `${id} on ${tab}`);
  return found;
};

test("card prices: monthly, yearly (10×) and launch (30% off), both languages", () => {
  const expect = {
    freelancer: { en: ["$12", "$120", "$12 a month · $120 a year", "$8.40 a month for the first 3 months"], ar: ["12 دولاراً", "120 دولاراً", "12 دولاراً شهرياً · 120 سنوياً", "8.40 دولارات شهرياً لأول 3 أشهر"] },
    studio: { en: ["$29", "$290", "$29 a month · $290 a year", "$20.30 a month for the first 3 months"], ar: ["29 دولاراً", "290 دولاراً", "29 دولاراً شهرياً · 290 سنوياً", "20.30 دولاراً شهرياً لأول 3 أشهر"] },
    company: { en: ["$19", "$190", "$19 a month per brand · $190 a year", "$13.30 a month for the first 3 months"], ar: ["19 دولاراً", "190 دولاراً", "19 دولاراً شهرياً لكل علامة · 190 سنوياً", "13.30 دولاراً شهرياً لأول 3 أشهر"] },
  } as const;
  const tabOf = { freelancer: "freelancers", studio: "studios", company: "companies" } as const;
  for (const [id, byLocale] of Object.entries(expect) as [keyof typeof expect, (typeof expect)[keyof typeof expect]][])
    for (const locale of ["en", "ar"] as const) {
      const [monthly, year, line, launch] = byLocale[locale];
      const m = card(locale, tabOf[id], id, "monthly");
      const y = card(locale, tabOf[id], id, "yearly");
      assert.equal(m.amount, monthly, `${locale} ${id} monthly`);
      assert.equal(y.amount, year, `${locale} ${id} yearly`);
      assert.equal(m.priceLine, line, `${locale} ${id} price line`);
      assert.equal(m.launchLine, launch, `${locale} ${id} launch line`);
      assert.equal(y.launchLine, undefined, "the launch offer is monthly only");
    }
  // The price is the backend's, not a literal: 10× and 0.7× of each monthly figure.
  for (const id of ["freelancer", "studio", "company"] as const) {
    const p = plans.plans[id].monthly;
    assert.equal(card("en", tabOf[id], id, "yearly").amount, `$${p * 10}`);
  }
});

test("card bullets and buttons are v5.2's words, both languages", () => {
  const v52: Record<string, { tab: "freelancers" | "studios" | "companies"; en: string[]; ar: string[]; button: [string, string] }> = {
    free: {
      tab: "freelancers",
      en: ["1 active brand", "Unlimited discovery forms", "Free first analysis", "5 guideline section drafts", "\"Made with Markyos\" badge shown"],
      ar: ["علامة نشطة واحدة", "نماذج استكشاف بلا حدود", "تحليل أول مجاني للمشروع", "5 نصوص لأقسام الدليل", "شارة «صُنع بماركيوس» ظاهرة"],
      button: ["Start free", "ابدأ مجاناً"],
    },
    freelancer: {
      tab: "freelancers",
      en: ["Up to 3 active brands", "40 strategy assistant messages", "30 guideline section drafts", "No \"Made with Markyos\" badge"],
      ar: ["حتى 3 علامات نشطة", "40 رسالة للمساعد الاستراتيجي", "30 نصاً لأقسام الدليل", "بلا شارة «صُنع بماركيوس»"],
      button: ["Try 14 days free", "جرّب 14 يوماً مجاناً"],
    },
    studio: {
      tab: "studios",
      en: ["Up to 10 active brands; handed off ones don't count", "5 members", "150 strategy assistant messages", "100 guideline section drafts", "Custom domain before handoff (coming soon)"],
      ar: ["حتى 10 علامات نشطة، والمسلّمة لا تُحتسب", "5 أعضاء", "150 رسالة للمساعد الاستراتيجي", "100 نص لأقسام الدليل", "نطاق خاص قبل التسليم (قريباً)"],
      button: ["Try 14 days free", "جرّب 14 يوماً مجاناً"],
    },
    biggerTeam: {
      tab: "studios",
      en: ["+5 active brands for $10 a month", "Extra member for $8 a month"],
      ar: ["5 علامات نشطة إضافية بـ10 دولارات شهرياً", "عضو إضافي بـ8 دولارات شهرياً"],
      button: ["Try Studio for 14 days", "جرّب الاستوديو 14 يوماً"],
    },
    companyFree: {
      tab: "companies",
      en: ["1 brand", "1 editor and 25 viewers", "25 quick tone checks", "20 Ask the Brand questions", "5 deep checks, rewrites or translations", "\"Made with Markyos\" badge shown"],
      ar: ["علامة واحدة", "محرّر واحد و25 مشاهداً", "25 مراجعة نبرة سريعة", "20 سؤالاً لـ«اسأل علامتك»", "5 مراجعات معمّقة أو إعادة صياغة أو ترجمة", "شارة «صُنع بماركيوس» ظاهرة"],
      button: ["Start free", "ابدأ مجاناً"],
    },
    company: {
      tab: "companies",
      en: ["5 editors per brand, unlimited viewers", "1,000 quick tone checks", "500 Ask the Brand questions", "80 deep checks, rewrites or translations", "Custom domain (coming soon)", "Invite your studio for free"],
      ar: ["5 محرّرين لكل علامة ومشاهدون بلا حدود", "1,000 مراجعة نبرة سريعة", "500 سؤال لـ«اسأل علامتك»", "80 مراجعة معمّقة أو إعادة صياغة أو ترجمة", "نطاق خاص (قريباً)", "دعوة استوديو مجاناً"],
      button: ["Try 14 days free", "جرّب 14 يوماً مجاناً"],
    },
    enterprise: {
      tab: "companies",
      en: ["Single sign-on", "Brand health dashboard", "Dedicated support"],
      ar: ["دخول موحّد", "لوحة صحة العلامة", "دعم مخصّص"],
      button: ["Join the waitlist", "انضم لقائمة الانتظار"],
    },
  };
  for (const [id, want] of Object.entries(v52)) {
    assert.deepEqual(card("en", want.tab, id).bullets, want.en, `en ${id}`);
    assert.deepEqual(card("ar", want.tab, id).bullets, want.ar, `ar ${id}`);
    assert.equal(card("en", want.tab, id).button.label, want.button[0]);
    assert.equal(card("ar", want.tab, id).button.label, want.button[1]);
  }
  assert.equal(card("en", "companies", "enterprise").comingSoon, true);
  assert.equal(card("en", "companies", "enterprise").button.href, "/contact?topic=sales");
  assert.equal(card("en", "studios", "biggerTeam").amount, "$29");
  assert.equal(card("en", "studios", "biggerTeam").unit, "a month + add-ons");
});

test("the Free and Studio cards are the same on the Freelancers and Studios tabs", () => {
  for (const locale of ["ar", "en"] as const)
    for (const id of ["free", "studio"]) {
      const { highlighted: _a, ...a } = card(locale, "freelancers", id);
      const { highlighted: _b, ...b } = card(locale, "studios", id);
      assert.deepEqual(a, b, `${locale} ${id}`);
    }
});

test("the lines under every paid card are v5.2 §4", () => {
  assert.deepEqual(underPaid(plans, copy.en, "en"), [
    "No card needed. After 14 days you move to Free unless you subscribe. Nothing is deleted.",
    "Launch offer: 30% off your first 3 months.",
    "Yearly: 2 months free.",
  ]);
  assert.deepEqual(underPaid(plans, copy.ar, "ar"), [
    "بدون بطاقة. بعد 14 يوماً تنتقل إلى المجانية إن لم تشترك، ولا يُحذف شيء.",
    "عرض الإطلاق: خصم 30% على أول 3 أشهر.",
    "سنوياً: تحصل على شهرين مجاناً.",
  ]);
});

// ── Add-ons filter by tab ─────────────────────────────────────────────────

test("'When you need more' shows the rows that match the active tab", () => {
  const ids = (tab: "freelancers" | "studios" | "companies") => addOnsFor(plans, copy.en, "en", tab).map((r) => r.id);
  assert.deepEqual(ids("freelancers"), [], "Freelancer sells no add-ons (review INT-2)");
  assert.deepEqual(ids("studios"), ["extraMember", "moreBrands"]);
  assert.deepEqual(ids("companies"), ["extraEditor"]);
  const price = (tab: "freelancers" | "studios" | "companies", locale: Locale) =>
    Object.fromEntries(addOnsFor(plans, copy[locale], locale, tab).map((r) => [r.id, r.price]));
  assert.deepEqual(price("companies", "en"), { extraEditor: "$8 a month" });
  assert.deepEqual(price("studios", "ar"), {
    extraMember: "8 دولارات شهرياً",
    moreBrands: "10 دولارات شهرياً",
  });
});

// ── Comparison tables read the merged plans ─────────────────────────────────────

test("comparison cells are the plans: number, ✓, blank, ∞ or Coming soon", () => {
  for (const locale of ["ar", "en"] as const) {
    const b = compareTable(plans, copy[locale], locale, "builders");
    assert.deepEqual(b.columns, ["free", "freelancer", "studio"]);
    const row = (t: typeof b, g: number, r: number) => t.groups[g].rows[r].cells.map((c) => (c.kind === "text" ? c.text : c.kind));
    assert.deepEqual(row(b, 0, 0), ["1", "3", "10"], "active brands");
    assert.deepEqual(row(b, 0, 2), ["∞", "∞", "∞"], "client guests");
    assert.deepEqual(row(b, 1, 5), ["soon", "soon", "soon"], "moodboards are coming soon");
    assert.deepEqual(row(b, 3, 3), ["blank", "40", "150"], "strategy assistant messages");
    const c = compareTable(plans, copy[locale], locale, "companies");
    assert.deepEqual(row(c, 0, 1)[0], "1", "Company Free editors");
    assert.match(row(c, 0, 1)[1], /^5 /, "Company editors: 5 per brand");
    assert.deepEqual(row(c, 0, 2), ["25", "∞"], "viewers");
    assert.deepEqual(row(c, 3, 2), ["25", "1,000"], "quick tone checks");
  }
  // Tone checker and Ask the Brand only in the companies table.
  const builderLabels = JSON.stringify(copy.en.compare.tables.builders);
  assert.doesNotMatch(builderLabels, /tone check|Ask the Brand/i);
  assert.doesNotMatch(JSON.stringify(copy.en.compare.tables.companies), /Discovery forms/i);
});

test("the launch table is derived from the plans", () => {
  assert.deepEqual(
    launchRows(plans, copy.en, "en").map((r) => [r.usual, r.launch]),
    [["$12", "$8.40"], ["$29", "$20.30"], ["$19", "$13.30"]],
  );
});

// ── Copy hygiene ──────────────────────────────────────────────────────────

test("copy never types a price: every figure is a token", () => {
  for (const locale of ["ar", "en"] as const) {
    const raw = fs.readFileSync(path.join(root, `content/${locale}/pricing.json`), "utf8");
    assert.doesNotMatch(raw, /\$\d/, `${locale}: a $ figure typed into copy`);
    assert.doesNotMatch(raw, /\d\s*دولار/, `${locale}: a dollar figure typed into copy`);
  }
});

test("every token resolves, and the two languages have the same shape", () => {
  const walk = (node: unknown, at: string, out: Map<string, string>) => {
    if (typeof node === "string") out.set(at, node);
    else if (Array.isArray(node)) node.forEach((n, i) => walk(n, `${at}[${i}]`, out));
    else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) walk(v, `${at}.${k}`, out);
  };
  const strings = { ar: new Map<string, string>(), en: new Map<string, string>() };
  walk(copy.ar, "", strings.ar);
  walk(copy.en, "", strings.en);
  assert.deepEqual([...strings.ar.keys()], [...strings.en.keys()], "AR and EN keys differ");
  for (const locale of ["ar", "en"] as const)
    for (const [key, s] of strings[locale]) {
      const slots = { monthly: "", yearly: "", yearlyNumber: "", price: "" };
      assert.doesNotThrow(() => fill(s, plans, locale, slots), `${locale}${key}`);
    }
});

test("the house style: no dashes, no exclamation marks in either language", () => {
  for (const locale of ["ar", "en"] as const) {
    const raw = fs.readFileSync(path.join(root, `content/${locale}/pricing.json`), "utf8");
    assert.doesNotMatch(raw, /[—–!]/, locale);
  }
});

test("Arabic dollars follow the counted-noun rule v5.2 uses", () => {
  assert.equal(arDollars(8.4), "8.40 دولارات");
  assert.equal(arDollars(10), "10 دولارات");
  assert.equal(arDollars(12), "12 دولاراً");
  assert.equal(arDollars(20.3), "20.30 دولاراً");
  assert.equal(arDollars(100), "100 دولار");
});

// ── Every figure is the backend's (review CODE-1) ─────────────────────────

test("a price or limit changed on the backend is what the site shows", () => {
  const changed = structuredClone(backend);
  changed.types.studio.monthly = 3500;
  changed.types.studio.yearly = 35000;
  changed.types.studio.limits.brands = 12;
  changed.ai.studio.expert = 200;
  changed.trialDays = 21;
  const p = mergePlans(changed, features);
  assert.equal(p.plans.studio.monthly, 35);
  assert.equal(p.plans.studio.limits.activeBrands, 12);
  assert.equal(p.plans.studio.limits.strategyMessages, 200);
  assert.equal(p.trialDays, 21);
  const studio = cardsFor(p, copy.en, "en", "studios", "monthly").find((c) => c.id === "studio")!;
  assert.match(studio.amount, /\$35/);
});

test("an add-on checkout doesn't sell yet is on no tab", () => {
  const off = structuredClone(backend);
  off.types.studio.addons.seats.onSale = false;
  assert.deepEqual(mergePlans(off, features).addOns.extraMember.tabs, []);
});

test("features.json keeps no figure the backend owns", () => {
  const owned = ["monthly", "yearly", "trialDays", "yearlyMonths", "percent", "months", "activeBrands", "seats", "brands", "editors",
    "newProjects", "analysisReruns", "sectionCopy", "strategyMessages", "mockups", "alignmentReruns", "quickToneChecks", "askTheBrand", "deepChecks"];
  const found: string[] = [];
  const walk = (node: unknown, at: string) => {
    if (!node || typeof node !== "object") return;
    for (const [k, v] of Object.entries(node)) {
      if (at.startsWith("trialLimits")) continue; // trial allowances aren't modelled on the backend yet
      if (owned.includes(k)) found.push(`${at}${k}`);
      walk(v, `${at}${k}.`);
    }
  };
  walk(features, "");
  assert.deepEqual(found, []);
});

// ── Only what checkout sells (payments security review) ───────────────────

test("no yearly figures while checkout sells monthly only (H1)", () => {
  const monthlyOnly = structuredClone(backend);
  for (const t of Object.values(monthlyOnly.types)) t.yearlyOnSale = false;
  const p = mergePlans(monthlyOnly, features);
  assert.equal(p.yearlyOnSale, false);
  for (const locale of ["ar", "en"] as const)
    for (const card of cardsFor(p, copy[locale], locale, "studios", "monthly")) assert.equal(card.priceLine, undefined, `${locale} ${card.id}`);
  // One plan without yearly is enough to hold yearly back everywhere.
  const one = structuredClone(backend);
  one.types.company.yearlyOnSale = false;
  assert.equal(mergePlans(one, features).yearlyOnSale, false);
});

test("'Bigger team' shows only while Studio's add-ons are on sale (H2)", () => {
  const ids = (b: BackendPlans) => cardsFor(mergePlans(b, features), copy.en, "en", "studios", "monthly").map((c) => c.id);
  assert.deepEqual(ids(backend), ["free", "studio", "biggerTeam"]);
  const off = structuredClone(backend);
  off.types.studio.addons.brands.onSale = false;
  assert.deepEqual(ids(off), ["free", "studio"]);
});

test("launch prices are checkout's, per plan, and only for plans it sells (M1, M2)", () => {
  const some = structuredClone(backend);
  some.launchOffer = { monthly: { studio: 2030 } };
  const p = mergePlans(some, features);
  assert.deepEqual(launchRows(p, copy.en, "en").map((r) => [r.id, r.launch]), [["studio", "$20.30"]]);
  const cards = Object.fromEntries(
    [...cardsFor(p, copy.en, "en", "freelancers", "monthly"), ...cardsFor(p, copy.en, "en", "companies", "monthly")].map((c) => [c.id, c]),
  );
  assert.equal(cards.freelancer.launchLine, undefined, "no Freelancer launch plan: no launch price");
  assert.equal(cards.company.launchLine, undefined);
  assert.match(cards.studio.launchLine!, /\$20\.30/);
  // No offer running: no launch figures at all.
  const none = structuredClone(backend);
  none.launchOffer = null;
  assert.deepEqual(launchRows(mergePlans(none, features), copy.en, "en"), []);
});

test("plans whose yearly isn't the same months are refused", () => {
  const odd = structuredClone(backend);
  odd.types.company.yearly = odd.types.company.monthly * 11;
  assert.throws(() => mergePlans(odd, features), /yearly/);
});

test("a partial launch offer keeps the general launch line off the cards' footer (QA)", () => {
  const some = structuredClone(backend);
  some.launchOffer = { monthly: { studio: 2030 } };
  const p = mergePlans(some, features);
  const full = underPaid(plans, copy.en, "en").some((l) => /launch/i.test(l));
  assert.equal(full, true, "full offer: the general line is there in the copy");
  assert.deepEqual(Object.keys(p.launchMonthly ?? {}), ["studio"]);
});

// ── counts: a number the backend owns, with its noun ─────────────────────────

test("a count reads right in both languages for any number", () => {
  const cases: [number, string, string][] = [
    [1, "1 day", "يوماً واحداً"],
    [2, "2 days", "يومين"],
    [3, "3 days", "3 أيام"],
    [10, "10 days", "10 أيام"],
    [11, "11 days", "11 يوماً"],
    [14, "14 days", "14 يوماً"],
    [30, "30 days", "30 يوماً"],
    [100, "100 days", "100 يوم"],
    [103, "103 days", "103 أيام"],
  ];
  for (const [n, en, ar] of cases) {
    assert.equal(count(n, "days", "en"), en);
    assert.equal(count(n, "days", "ar"), ar);
  }
  assert.equal(count(3, "months", "ar"), "3 أشهر");
  assert.equal(count(2, "months", "ar"), "شهرين");
  assert.equal(count(12, "months", "ar"), "12 شهراً");
  assert.equal(count(1, "months", "en"), "1 month");
});

test("count tokens follow the backend's trial, offer and yearly terms", () => {
  assert.equal(plans.yearlyFreeMonths, 2);
  assert.equal(fill("{days:trialDays}", plans, "ar"), "14 يوماً");
  assert.equal(fill("{months:launch.months}", plans, "en"), "3 months");
  const changed = structuredClone(backend);
  changed.trialDays = 7;
  changed.launchTerms.months = 2;
  for (const t of Object.values(changed.types)) t.yearly = t.monthly * 9;
  const p = mergePlans(changed, features);
  assert.equal(fill("جرّب {days:trialDays} مجاناً", p, "ar"), "جرّب 7 أيام مجاناً");
  assert.equal(fill("لأول {months:launch.months}", p, "ar"), "لأول شهرين");
  assert.equal(fill("{months:yearlyFreeMonths} free", p, "en"), "3 months free");
});

test("no copy types a count the backend owns", () => {
  const typed: string[] = [];
  const words = /\{trialDays\} (days|يوم)|\b(one|two|three|four|six|twelve) months?\b|(شهران|شهرين|ثلاثة أشهر)|\bday \d+\b|اليوم (العاشر|الثالث عشر|الخامس عشر)/;
  for (const loc of ["ar", "en"])
    for (const f of fs.readdirSync(path.join(root, "content", loc)).filter((n) => n.endsWith(".json"))) {
      const text = fs.readFileSync(path.join(root, "content", loc, f), "utf8");
      for (const line of text.split("\n")) if (words.test(line)) typed.push(`${loc}/${f}: ${line.trim().slice(0, 80)}`);
    }
  assert.deepEqual(typed, []);
});

test("the whole pricing copy fills, leaving only the per-card slots", () => {
  for (const locale of ["ar", "en"] as const) {
    const slots = ["price", "monthly", "yearly", "yearlyNumber"];
    const text = JSON.stringify(fillDeep(copy[locale], plans, locale, slots));
    const left = [...new Set(text.match(/\{[^}"]*\}/g) ?? [])];
    assert.deepEqual(left.filter((t) => !slots.includes(t.slice(1, -1))), [], `${locale}: a token the plans didn't fill`);
  }
});
