import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

/*
 * Pricing has one source: the backend's `GET /billing/plans/`, read at render
 * by src/lib/billing/plans.ts. This check keeps it that way for v5.2:
 *
 *   1. No hard-coded price figure is written into pricing content or components.
 *   2. Retired v4 plan names (Solo, Starter, Pro, Agency, Project Pass, Stripe)
 *      never appear on the site.
 *   3. The account types match the backend's PRICES keys when sibling repo exists.
 *   4. Both locales render v5.2 pricing + teaser cleanly from a live payload,
 *      and without guessed figures when the backend is unreachable (`null`).
 */

const root = path.resolve(import.meta.dirname, "..");
const rel = (file) => path.relative(root, file).replaceAll("\\", "/");
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file).exports;
  const loadedModule = { exports: {} };
  cache.set(file, loadedModule);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const requireLocal = (name) => {
    assert(name.startsWith("."), `Unexpected runtime dependency: ${name}`);
    let target = path.resolve(path.dirname(file), name);
    if (!fs.existsSync(target)) target += ".ts";
    return load(target);
  };
  vm.runInNewContext(`(function(require,module,exports){${code}\n})`, { Intl }, { filename: file })(
    requireLocal,
    loadedModule,
    loadedModule.exports,
  );
  return loadedModule.exports;
}

// The site sells pricing v5.2 (Enterprise is back as coming soon).
const V5 = true;
const withoutComments = (code) =>
  ts.transpileModule(code, {
    compilerOptions: { removeComments: true, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.Preserve },
  }).outputText;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(ts|tsx|md|mdx|json)$/.test(entry.name) ? [full] : [];
  });

const shipped = (file) => {
  const raw = fs.readFileSync(file, "utf8");
  return /\.(ts|tsx)$/.test(file) ? withoutComments(raw) : raw;
};

const pricing = load(path.join(root, "content/current-pricing.ts"));
const { ACCOUNT_TYPES, buildPricingV52, currentPricingPage, currentPricingTeaser, resolvePriced, teaserPlans } = pricing;
assert.equal(pricing.CURRENT_PRICES, undefined, "CURRENT_PRICES is back: prices come from /billing/plans/");
assert.equal(pricing.CURRENT_LIMITS, undefined, "CURRENT_LIMITS is back: limits come from /billing/plans/");

// 1. No hard-coded currency figures in pricing content or pricing components.
const PRICING_FILES = [
  "content/pages/en/pricing.ts",
  "content/pages/ar/pricing.ts",
  "src/components/public/home/pricing-teaser",
  "src/components/public/pricing",
  "src/components/public/pages/blocks/PlansBlock.tsx",
  "src/lib/billing",
]
  .map((p) => path.join(root, p))
  .filter((full) => fs.existsSync(full))
  .flatMap((full) => (fs.statSync(full).isDirectory() ? walk(full) : [full]));

const CURRENCY_FIGURE = [
  /[$€£]\s?\d/,
  /\d+(\.\d+)?\s?(USD|usd|SAR|دولار|ريال)/,
  /(USD|SAR)\s?\d/,
  /\b\d{3,5}\s*(cents|سنت)/,
];
const AMOUNT_FIELD = /\b(monthly|yearly|subscription|price|amount)\s*:\s*\d/;

const figures = [];
for (const file of PRICING_FILES) {
  const text = shipped(file);
  for (const pattern of [...CURRENCY_FIGURE, AMOUNT_FIELD]) {
    const hit = text.match(pattern);
    if (hit) figures.push(`${rel(file)}: "${hit[0]}"`);
  }
}
assert.deepEqual(figures, [], `Hard-coded price figures; read them from /billing/plans/:\n${figures.join("\n")}`);

// The current plan amounts, written as money anywhere on the site.
// Since pricing v5.2 the backend's one price table is apps/brands/catalog.py
// (CATALOG: MONTH/YEAR cents per type); older backends wrote PRICES out in billing.py.
const backendDir = path.resolve(root, "../markyos-backend/apps/brands");
const catalogFile = path.join(backendDir, "catalog.py");
const billingFile = path.join(backendDir, "billing.py");
const catalogSource = fs.existsSync(catalogFile) ? fs.readFileSync(catalogFile, "utf8") : null;
const backendSource = catalogSource ?? (fs.existsSync(billingFile) ? fs.readFileSync(billingFile, "utf8") : null);
const amounts = new Set([19, 29, 99]);
if (backendSource) {
  const price = catalogSource ? /\b(?:MONTH|YEAR):\s*(\d+)/g : /"subscription":\s*(\d+)/g;
  for (const [, cents] of backendSource.matchAll(price)) amounts.add(Number(cents) / 100);
}
const list = [...amounts].join("|");
const PLAN_AMOUNT = [new RegExp(`\\$\\s?(${list})(?![\\d.,])`), new RegExp(`(?<![\\d.])(${list})\\s?(USD|دولار)`)];
const stray = [];
for (const file of [...walk(path.join(root, "content")), ...walk(path.join(root, "src"))]) {
  const text = shipped(file);
  for (const pattern of PLAN_AMOUNT) {
    const hit = text.match(pattern);
    if (hit) stray.push(`${rel(file)}: "${hit[0]}"`);
  }
}
assert.deepEqual(stray, [], `A current plan price is written into the site:\n${stray.join("\n")}`);

// 2. Retired products and providers never appear on the site again.
const RETIRED = [
  /project pass\b/i, /تصريح (ال)?مشروع/, /\bstripe\b/i,
  // The pre-billing plan model (Nov 2026): plan names, project slots, seats and
  // the partner reward. The app sells one plan per brand, by account type.
  // v5.2 brings the Enterprise plan back (coming soon), so it is not retired there.
  V5 ? /\b(Solo|Starter|Agency|Business|Brand|Team|Pro) plans?\b/ : /\b(Solo|Starter|Agency|Business|Enterprise|Brand|Team|Pro) plans?\b/,
  /\bon (Solo|Pro|Agency|Brand|Team|Starter)\b/,
  /partner reward|\b2[05]% (of what|back|when)/i,
  /«(الوكالة|العلامة|الفريق|البداية|الفردية|الاحترافية|الأعمال|المؤسسات)»/,
  V5 ? /مكافأة الشريك|حصة المشروع|الخطة الاحترافية/ : /مكافأة الشريك|حصة المشروع|خطة المؤسسات|الخطة الاحترافية/,
  // A dollar figure in copy is a price that can drift from /billing/plans/.
  /\$\d/,
];
const offenders = [];
for (const file of [...walk(path.join(root, "content")), ...walk(path.join(root, "src/components"))]) {
  const text = shipped(file);
  for (const pattern of RETIRED) if (pattern.test(text)) offenders.push(`${rel(file)}: ${pattern}`);
}
assert.deepEqual(offenders, [], `Retired pricing still on the site:\n${offenders.join("\n")}`);

// 3. The account types match the backend's price table (catalog.py, read
//    above) when the sibling repo is checked out.
let compared = false;
if (backendSource) {
  const literal = catalogSource ? catalogSource.match(/^CATALOG = \{([\s\S]*?)\n\}/m) : backendSource.match(/^PRICES = \{([\s\S]*?)\n\}/m);
  assert(literal, "The price table (CATALOG in catalog.py, or PRICES in billing.py) not found in markyos-backend");
  const keys = [...literal[1].matchAll(/^\s{4}"([a-z_]+)":/gm)].map((m) => m[1]);
  assert.deepEqual([...keys].sort(), ["company", "freelancer", "studio"]);
  assert.deepEqual([...ACCOUNT_TYPES].sort(), [...keys].sort());
  compared = true;
}

// 4. Both locales render v5.2 pricing + teaser from a live payload, and cleanly without one.
const serial = (value) => JSON.parse(JSON.stringify(value));
const SAMPLE = {
  currency: "usd",
  interval: "month",
  perBrand: true,
  trialDays: 14,
  launchTerms: { percentOff: 30, months: 3 },
  launchOffer: null,
  free: { brands: 1, editors: 0, editorsByType: { company: 1 }, publishedSites: 1 },
  types: {
    studio: {
      monthly: 4100,
      yearly: 41000,
      yearlyOnSale: true,
      limits: { brands: 10, editors: 4 },
      addons: {
        brands: { monthly: 1000, limit: "brands", adds: 5 },
        seats: { monthly: 800, limit: "editors", adds: 1 },
      },
    },
    freelancer: {
      monthly: 3100,
      yearly: 31000,
      yearlyOnSale: true,
      limits: { brands: 3, editors: 0 },
      addons: {},
    },
    company: {
      monthly: 13100,
      yearly: 131000,
      yearlyOnSale: true,
      limits: { brands: 1, editors: 5 },
      addons: {
        editors: { monthly: 800, limit: "editors", adds: 1 },
      },
    },
  },
};

for (const locale of ["en", "ar"]) {
  const { pricingPages } = load(path.join(root, `content/pages/${locale}/pricing.ts`));
  const page = pricingPages.find((p) => p.path === "/pricing");
  assert.deepEqual(serial(page), serial(currentPricingPage(locale)));

  const home = load(path.join(root, `content/${locale}/${locale === "en" ? "index" : "overrides"}.ts`));
  const teaser = (home.copy ?? home.overrides).home.pricingTeaser;
  assert.deepEqual(serial(teaser), serial(currentPricingTeaser(locale)));

  const withFigures = JSON.stringify(buildPricingV52(locale, SAMPLE));
  const without = JSON.stringify(buildPricingV52(locale, null));
  for (const figure of ["$41", "$31", "$131", "$410", "$310", "$1,310"]) {
    assert(withFigures.includes(figure), `${locale} v5.2 pricing: ${figure} from payload is missing`);
    assert(!without.includes(figure), `${locale} v5.2 pricing: ${figure} leaked without payload`);
  }
  assert(!/[$]\s?\d/.test(without), `${locale} v5.2 pricing: dollar figure leaked without payload`);

  // Verify 3 tabs × 3 cards.
  const model = buildPricingV52(locale, SAMPLE);
  assert.equal(model.cards.freelancers.length, 3);
  assert.equal(model.cards.studios.length, 3);
  assert.equal(model.cards.companies.length, 3);

  // Verify resolvePriced and teaserPlans.
  const priced = page.blocks.filter((b) => b.kind === "priced");
  for (const block of priced) {
    const out = JSON.stringify(resolvePriced(block, locale, SAMPLE));
    const empty = JSON.stringify(resolvePriced(block, locale, null));
    assert(!/[$]\s?\d/.test(empty), `${locale} ${block.part}: figure shown without plans`);
    assert(out.includes("$41"), `${locale} ${block.part}: live Studio figure missing`);
  }

  for (const payload of [SAMPLE, null]) {
    const cards = teaserPlans(locale, payload);
    for (const plan of [...cards.studioPlans, ...cards.companyPlans]) {
      assert.equal(new URL(plan.cta.href, "https://markyos.test").searchParams.has("plan"), false);
      assert.equal(Boolean(plan.price), Boolean(payload));
    }
  }
}

console.log(
  `Pricing v5.2: no hard-coded figures, no retired v4 products; both locales render live /billing/plans/ and null fallback cleanly; ${
    compared ? "account types match backend PRICES" : "markyos-backend not found, PRICES keys skipped"
  }.`,
);
