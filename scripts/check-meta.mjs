#!/usr/bin/env node
/*
 * check:meta — every built page's <title> and description (SEO-3/4, 5 Dec review).
 *
 *   npm run build && npm run check:meta        (runs inside check:live in CI)
 *
 * Reads the prerendered HTML in .next/server/app, so it needs no server.
 *
 * Titles: the brand in the page's own script, parts joined by a middle dot,
 * never a dash — Arabic pages ended "— Markyos" in Latin, and help used
 * dashes. Most titles end " · ماركيوس"; a page may lead with the brand
 * ("ماركيوس للشركات · …"), which this allows.
 * Descriptions: 70–160 characters, roughly what a results page shows. Several
 * were the page's headline again at 25–40 characters; About ran to 273.
 * CMS articles are checked for their title only: their description is the
 * editor's excerpt, and a short one shouldn't fail a deploy.
 * Not-found pages and untranslated notices are noindex and left out.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = ".next/server/app";
const MIN = 70, MAX = 160;
const BRAND = { ar: "ماركيوس", en: "Markyos" };

const html = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? html(path) : name.endsWith(".html") ? [path] : [];
});

const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const failures = [];
let checked = 0;

for (const file of html(ROOT)) {
  const page = readFileSync(file, "utf8");
  // Forward slashes on Windows too, or the article pattern below never matches.
  const route = "/" + relative(ROOT, file).replaceAll("\\", "/").replace(/\.html$/, "").replace(/^ar(\/|$)/, "").replace(/(^|\/)index$/, "");
  if (/_not-found|_global-error|global-not-found|hub-unavailable|preview/.test(file)) continue;
  if (/<meta name="robots" content="noindex/.test(page) && !/<meta name="description"/.test(page)) continue;
  const lang = /<html[^>]*\blang="(ar|en)"/.exec(page)?.[1];
  if (!lang) continue;
  const title = decode(/<title>([^<]*)<\/title>/.exec(page)?.[1] ?? "");
  const description = decode(/<meta name="description" content="([^"]*)"/.exec(page)?.[1] ?? "");
  const noindex = /<meta name="robots" content="noindex/.test(page);
  checked++;
  const brand = BRAND[lang], other = BRAND[lang === "ar" ? "en" : "ar"];
  const problems = [];
  if (!title) problems.push("no title");
  if (/\s[—–|-]\s/.test(title)) problems.push("dash or bar in title (use ' · ')");
  if (!title.includes(brand)) problems.push(`no "${brand}" in the title`);
  if (lang === "ar" && title.includes(other)) problems.push(`Latin "${other}" in an Arabic title`);
  // Untranslated notices are noindex by design; their length is not a ranking concern.
  const article = /^\/(en\/)?(blog|guides|compare|whats-new|help)\/./.test(route);
  if (!noindex && !article) {
    const n = [...description].length;
    if (n < MIN || n > MAX) problems.push(`description ${n} chars (want ${MIN}–${MAX})`);
  }
  if (problems.length) failures.push(`${lang === "en" ? route.replace(/^\/en/, "/en") : route}  "${title}"\n    ${problems.join("; ")}`);
}

if (!checked) {
  console.error("check:meta: no built pages found — run `npm run build` first.");
  process.exit(1);
}
if (failures.length) {
  console.error(`check:meta: ${failures.length} of ${checked} pages\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log(`check:meta: ${checked} pages, titles and descriptions in shape.`);
