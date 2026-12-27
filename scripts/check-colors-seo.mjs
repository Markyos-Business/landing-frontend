// Verify server HTML without hydration. For an offline production build, set
// BUILD_ROOT to the project directory containing .next and SITE_URL to its origin.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
import { launch } from "./browser-lib.mjs";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const origin = process.env.SITE_URL ?? base;
const root = process.env.BUILD_ROOT;
const built = (path) => readFile(join(root, ".next/server/app", path), "utf8");
const browser = await launch();
try {
  const page = await browser.newPage({ javaScriptEnabled: false, userAgent: "Googlebot" });
  if (root) await page.route("**/*", (route) => route.abort());
  const robots = root
    ? await built("robots.txt.body")
    : await (await page.request.get(base + "/robots.txt")).text();
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m);
  assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
  const sitemap = root
    ? await built("sitemap.xml.body")
    : await (await page.request.get(base + "/sitemap.xml")).text();
  const attr = (selector, key = "content") => page.locator(selector).getAttribute(key);
  for (const lang of ["ar", "en"]) {
    const prefix = lang === "ar" ? "" : "/en";
    const path = prefix + "/tools/colors";
    const canonical = origin + path;
    if (root) {
      await page.setContent(await built(lang + ".html"));
      assert.ok(await page.locator(`a[href="${path}"]`).count(), "Missing homepage link to " + path);
    }
    for (const suffix of ["", "/methodology"]) {
      const url = canonical + suffix;
      assert.ok(sitemap.includes("<loc>" + url + "</loc>"), "Missing sitemap entry for " + url);
      if (root) {
        const file = lang + "/tools/colors" + suffix;
        const meta = JSON.parse(await built(file + ".meta"));
        assert.doesNotMatch(meta.headers["x-robots-tag"] ?? "", /noindex/i);
        await page.setContent(await built(file + ".html"));
      } else {
        const response = await page.goto(base + path + suffix, { waitUntil: "domcontentloaded" });
        assert.equal(response.status(), 200);
        assert.equal(page.url(), base + path + suffix);
        assert.doesNotMatch(response.headers()["x-robots-tag"] ?? "", /noindex/i);
      }
      assert.equal(await page.locator('meta[name="robots"][content*="noindex" i]').count(), 0);
      assert.equal(await attr("html", "lang"), lang);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await attr('link[rel="canonical"]', "href"), url);
      for (const alternate of ["en", "ar", "x-default"]) {
        assert.equal(
          await attr(`link[hreflang="${alternate}"]`, "href"),
          origin + (alternate === "en" ? "/en" : "") + "/tools/colors" + suffix,
        );
      }
      if (suffix) {
        assert.ok(await page.locator(`main a[href="${path}"]`).count());
        continue;
      }
      const description = await attr('meta[name="description"]');
      assert.ok(description.length >= 70 && description.length <= 160);
      assert.equal(await attr('meta[property="og:url"]'), url);
      const image = await attr('meta[property="og:image"]');
      assert.equal(image, origin + "/brand/colors-" + lang + ".png");
      assert.equal(await attr('meta[name="twitter:image"]'), image);
      const file = new URL(image).pathname;
      const card = root
        ? await readFile(join(root, "public", file))
        : await (await page.request.get(base + file)).body();
      const size = await sharp(card).metadata();
      assert.deepEqual([size.width, size.height], [1200, 630]);
      const graphs = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(
        (text) => JSON.parse(text)["@graph"] ?? [],
      );
      const schema = (type) => graphs.find((entry) => entry["@type"] === type);
      assert.equal(schema("WebApplication").url, url);
      assert.equal(schema("WebApplication").name, await page.locator("h1").textContent());
      assert.equal(schema("BreadcrumbList").itemListElement.at(-1).item, url);
      const questions = schema("FAQPage").mainEntity;
      assert.deepEqual(
        await page.locator("#faq summary").allTextContents(),
        questions.map((q) => q.name),
      );
      assert.deepEqual(
        await page.locator("#faq details p").allTextContents(),
        questions.map((q) => q.acceptedAnswer.text),
      );
      assert.equal(await page.locator(".ct-examples button").count(), 3);
      assert.ok(await page.locator(`main a[href="${path}/methodology"]`).count());
      console.log(url, await page.title(), description.length, "characters");
    }
  }
} finally {
  await browser.close();
}
