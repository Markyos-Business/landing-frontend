import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

/*
 * The English edition follows the Arabic one.
 *
 * Arabic leads on this site: it is the edition the copy is written in, and the
 * English is made from it. This check holds the English to that, page by page
 * and block by block, and fails when the two say different things in
 * different shapes. It is the proof behind "the English is the same as the
 * Arabic", and the reason that stays true after the next edit to either.
 *
 *   node scripts/check-page-parity.mjs              gate: exit 1 on any gap
 *   node scripts/check-page-parity.mjs --report     list every gap, grouped by page
 *
 * ── What it compares, and what it leaves alone ──────────────────────────────
 *
 * Wording is the one thing the two editions are allowed to differ on. This
 * does not read sentences; it reads everything a sentence hangs from:
 *
 *   - the set of pages: every Arabic path has an English page and the reverse;
 *   - the shape: the same blocks in the same order, the same number of items,
 *     rows, steps and questions in each, and the same optional parts present;
 *   - the tokens that are not prose: block kinds, ids, hrefs, status-chip
 *     feature ids, icons, mocks, signup and contact topics, column counts;
 *   - the figures: every number a text carries, compared as a multiset, so a
 *     "5 editors" that became "3 editors" in one edition cannot pass.
 *
 * The English is not required to be a literal rendering of the Arabic. It is
 * required to contain the same pages, the same parts and the same facts.
 */

const root = path.resolve(import.meta.dirname, "..");
const report = process.argv.includes("--report");

const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file).exports;
  const loaded = { exports: {} };
  cache.set(file, loaded);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const requireLocal = (name) => {
    if (!name.startsWith(".")) throw new Error(`${path.relative(root, file)}: runtime dependency ${name}`);
    let target = path.resolve(path.dirname(file), name);
    if (!fs.existsSync(target)) target += ".ts";
    return load(target);
  };
  vm.runInNewContext(`(function(require,module,exports){${code}\n})`, { Intl }, { filename: file })(
    requireLocal,
    loaded,
    loaded.exports,
  );
  return loaded.exports;
}

/* A JSON round trip: the modules are evaluated in their own realm, and arrays
   from another realm are not `Array.isArray`-different but are not `===` in
   prototype either. Plain data is what is being compared. */
const plain = (value) => JSON.parse(JSON.stringify(value));

const arPages = plain(load(path.join(root, "content/pages/ar/index.ts")).pages);
const enPages = plain(load(path.join(root, "content/pages/en/index.ts")).pages);

const nabeeh = load(path.join(root, "content/pages/feature-guides/nabeeh.ts")).nabeeh;
const home = load(path.join(root, "content/home.ts")).HOME;
arPages.push({ path: "/", ...plain(home.ar) });
enPages.push({ path: "/", ...plain(home.en) });
arPages.push(plain(nabeeh.ar));
enPages.push(plain(nabeeh.en));

/* Strings under these keys are tokens, not prose: they must be identical. */
const TOKEN = new Set([
  "kind", "id", "feature", "icon", "mock", "cols", "align", "topic", "param", "numeric",
  "rowHeaders", "emphasiseLast", "strong", "recommended", "opens", "closes", "priority",
  "layout", "opener", "src", "captureId", "display", "path", "href", "target", "tab", "variant", "tone", "size", "external",
]);

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const digits = (text) =>
  [...text]
    .map((ch) => (ARABIC_INDIC.includes(ch) ? String(ARABIC_INDIC.indexOf(ch)) : ch))
    .join("");

/* Every figure in a text, in a form both editions can agree on: "1,000" and
   "1000" are one number, "$3.80" is 3.8, and a decimal comma is not a thousands
   separator. */
const figures = (text) =>
  (digits(text).match(/\d+(?:[.,]\d+)*/g) ?? [])
    .map((n) => (/^\d{1,3}(,\d{3})+$/.test(n) ? n.replaceAll(",", "") : n.replace(",", ".")))
    .map((n) => String(Number(n)))
    .sort();

const gaps = [];
const gap = (page, where, what, detail = "") => gaps.push({ page, where, what, detail });

const snip = (value) => {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return text.length > 70 ? `${text.slice(0, 67)}…` : text;
};

function compare(page, a, b, where) {
  if (a === undefined && b === undefined) return;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      gap(page, where, "different shape", `ar ${Array.isArray(a) ? "list" : typeof a}, en ${Array.isArray(b) ? "list" : typeof b}`);
      return;
    }
    if (a.length !== b.length) {
      gap(page, where, `${a.length} in Arabic, ${b.length} in English`, a.length > b.length ? `missing in en: ${snip(a[b.length])}` : `extra in en: ${snip(b[a.length])}`);
    }
    for (let i = 0; i < Math.min(a.length, b.length); i++) compare(page, a[i], b[i], `${where}[${i}]`);
    return;
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const here = where ? `${where}.${key}` : key;
      if (!(key in b)) gap(page, here, "missing in English", snip(a[key]));
      else if (!(key in a)) gap(page, here, "only in English", snip(b[key]));
      else compare(page, a[key], b[key], here);
    }
    return;
  }
  if (typeof a !== typeof b) {
    gap(page, where, "different type", `ar ${typeof a}, en ${typeof b}`);
    return;
  }
  if (typeof a === "string") {
    const key = where.split(/[.[]/).pop().replace(/\]$/, "");
    if (TOKEN.has(key)) {
      if (a !== b) gap(page, where, "token differs", `ar ${snip(a)} · en ${snip(b)}`);
      return;
    }
    const fa = figures(a);
    const fb = figures(b);
    if (fa.join("|") !== fb.join("|")) {
      gap(page, where, "figures differ", `ar [${fa}] · en [${fb}] — ${snip(a)}`);
    }
    if (a.trim() !== "" && b.trim() === "") gap(page, where, "empty in English", snip(a));
    return;
  }
  if (a !== b) gap(page, where, "value differs", `ar ${snip(a)} · en ${snip(b)}`);
}

const ar = new Map(arPages.map((p) => [p.path, p]));
const en = new Map(enPages.map((p) => [p.path, p]));

for (const route of ar.keys()) if (!en.has(route)) gap(route, "(page)", "no English page", snip(ar.get(route).title));
for (const route of en.keys()) if (!ar.has(route)) gap(route, "(page)", "English page with no Arabic page", snip(en.get(route).title));
for (const [route, page] of ar) if (en.has(route)) compare(route, page, en.get(route), "");

const pages = new Set(gaps.map((g) => g.page));
if (report) {
  for (const route of [...ar.keys(), ...[...en.keys()].filter((k) => !ar.has(k))]) {
    const own = gaps.filter((g) => g.page === route);
    if (!own.length) continue;
    console.log(`\n${route}  (${own.length})`);
    for (const g of own) console.log(`  ${g.where || "·"}  ${g.what}${g.detail ? `\n      ${g.detail}` : ""}`);
  }
  console.log(`\n${gaps.length} gaps across ${pages.size} of ${ar.size} pages.`);
}

if (gaps.length) {
  if (!report) {
    console.error(`✗ The English edition does not follow the Arabic: ${gaps.length} gaps across ${pages.size} pages.`);
    console.error("  Run `node scripts/check-page-parity.mjs --report` for each one.");
  }
  process.exit(1);
}
console.log(`✓ English follows Arabic: ${ar.size} pages, the same blocks, items, links, chips and figures in both.`);
