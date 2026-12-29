/*
 * The Help Center article body (C4): headings, table of contents, images,
 * videos and Latin runs in Arabic.
 *
 *   npm run test:help
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { bodyHtml } from "../src/components/ui/composites/body-html.ts";
import { prepareHelpBody, readingMinutes, videoSource } from "../src/components/public/help/body.ts";

const opts = (locale: "en" | "ar") => ({
  locale,
  origin: "https://api.example.com",
  anchorLabel: (h: string) => `Link to ${h}`,
  videoTitle: (n: number) => `Video ${n}`,
});

test("CMS links and empty table cells use plain labels in both languages", () => {
  const link = '<a href="/en/brand-kit">Brand kit &rarr;</a>';
  assert.equal(bodyHtml(link, "en"), '<a href="/en/brand-kit">Brand kit</a>');
  assert.equal(bodyHtml('<a href="/help">المساعدة ←</a>', "ar"), '<a href="/help">المساعدة</a>');
  assert.equal(bodyHtml('<td data-label="باقة">—</td>', "ar"), '<td data-label="باقة">غير متاح</td>');
  assert.equal(bodyHtml("<td>–</td><td>10–20</td><code>a -> b</code>", "en"),
    "<td>Not available</td><td>10–20</td><code>a -> b</code>");
});

test("headings get ids, anchors and a table of contents", () => {
  const { html, toc } = prepareHelpBody("<h2>Before you start</h2><p>x</p><h3>What you need</h3><h2>Before you start</h2>", opts("en"));
  assert.deepEqual(toc, [
    { id: "before-you-start", text: "Before you start", level: 2 },
    { id: "what-you-need", text: "What you need", level: 3 },
    { id: "before-you-start-2", text: "Before you start", level: 2 },
  ]);
  assert.match(html, /<h2 id="before-you-start">Before you start<a class="mk-anchor" href="#before-you-start" aria-label="Link to Before you start">/);
});

test("Arabic headings keep Arabic ids, without tashkeel", () => {
  const { toc } = prepareHelpBody("<h2>قبل البَدء</h2>", opts("ar"));
  assert.equal(toc[0].id, "قبل-البدء");
});

test("images are lazy, keep their alt, and get absolute URLs", () => {
  const { html } = prepareHelpBody('<img src="/media/a.png" alt="Library"><img src="https://cdn.x/b.png">', opts("en"));
  assert.match(html, /<img src="https:\/\/api.example.com\/media\/a.png" alt="Library" loading="lazy" decoding="async">/);
  assert.match(html, /<img src="https:\/\/cdn.x\/b.png" alt="" loading="lazy"/);
});

test("YouTube and Vimeo links become lazy players; other links stay links", () => {
  assert.equal(videoSource("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?hl=en");
  assert.equal(videoSource("https://youtu.be/dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?hl=en");
  assert.equal(videoSource("https://vimeo.com/76979871"), "https://player.vimeo.com/video/76979871?dnt=1");
  assert.equal(videoSource("https://example.com/v.mp4"), null);
  const { html } = prepareHelpBody(
    '<p><a class="video-embed" href="https://youtu.be/dQw4w9WgXcQ">https://youtu.be/dQw4w9WgXcQ</a></p><p><a class="video-embed" href="https://example.com/v">v</a></p>',
    opts("en"),
  );
  assert.match(html, /<iframe src="https:\/\/www.youtube-nocookie.com\/embed\/dQw4w9WgXcQ\?hl=en" title="Video 1" loading="lazy"/);
  assert.match(html, /<a class="video-embed" href="https:\/\/example.com\/v">v<\/a>/);
});

test("Latin runs in Arabic are isolated, but not in code, tags or entities", () => {
  const { html } = prepareHelpBody(
    '<p>افتح markyos.com واختر Start free ثم R&amp;D.</p><pre><code>npm run dev</code></pre><p><a href="https://x.com">رابط</a></p>',
    opts("ar"),
  );
  assert.match(html, /افتح <bdi>markyos.com<\/bdi> واختر <bdi>Start free<\/bdi> ثم <bdi>R<\/bdi>&amp;<bdi>D<\/bdi>\./);
  assert.match(html, /<pre><code>npm run dev<\/code><\/pre>/);
  assert.match(html, /<a href="https:\/\/x.com">رابط<\/a>/);
  assert.doesNotMatch(prepareHelpBody("<p>Open markyos.com</p>", opts("en")).html, /bdi/);
});

test("sentence punctuation stays outside the isolated run", () => {
  const { html } = prepareHelpBody("<p>تتبع الترتيب نفسه في Markyos.</p>", opts("ar"));
  assert.match(html, /في <bdi>Markyos<\/bdi>\.<\/p>/);
});

test("reading time is words / 200, at least a minute", () => {
  assert.equal(readingMinutes(50), 1);
  assert.equal(readingMinutes(1000), 5);
});

/* A11Y-3: article and help tables are named, focusable scroll regions. */
import { wrapTables } from "../src/components/ui/composites/body-html.ts";

test("every body table becomes a labelled, focusable scroll region", () => {
  const html = "<p>a</p><table><tr><td>1</td></tr></table><table class=\"x\"></table>";
  const ar = wrapTables(html, "ar");
  assert.equal(ar.match(/<div class="mk-prose-table" role="region" tabindex="0" aria-label="جدول، مرّره جانبياً"><table/g)?.length, 2);
  assert.equal(ar.match(/<\/table><\/div>/g)?.length, 2);
  assert.match(wrapTables(html, "en"), /aria-label="Table, scrolls sideways"/);
  assert.equal(wrapTables("<p>no tables</p>", "en"), "<p>no tables</p>");
});

/* PERF-2: body images go through the optimiser when its host allows them. */
import { optimiseImages } from "../src/components/ui/composites/body-html.ts";
import { optimisable } from "../src/lib/content/media-hosts.ts";

test("body images from the API's /media/ get a srcset and load lazily", () => {
  const src = "https://api-staging.markyos.com/media/content/abc.png";
  const out = optimiseImages(`<p>x</p><img src="${src}" alt="مخطط" width="1600" height="900">`);
  const enc = encodeURIComponent(src);
  assert.match(out, new RegExp(`<img src="/_next/image\\?url=${enc.replace(/[.%]/g, "\\$&")}&amp;w=1080&amp;q=75"`));
  for (const w of [640, 828, 1080, 1200]) assert.ok(out.includes(`&amp;w=${w}&amp;q=75 ${w}w`), `${w}w`);
  assert.match(out, / alt="مخطط" width="1600" height="900" loading="lazy" decoding="async">/);
  assert.equal((out.match(/<img/g) ?? []).length, 1);
});

test("images the optimiser would refuse stay as written, still lazy", () => {
  for (const src of ["https://example.com/a.png", "http://api.markyos.com/media/a.png", "https://api.markyos.com/media/a.png?x=1", "https://api.markyos.com/static/a.png", "/local.png"]) {
    assert.equal(optimisable(src), false, src);
    assert.equal(optimiseImages(`<img src="${src.replace(/&/g, "&amp;")}" alt="">`), `<img src="${src.replace(/&/g, "&amp;")}" alt="" loading="lazy" decoding="async">`);
  }
  assert.equal(optimisable("https://api.markyos.com/media/x/y.webp"), true);
  assert.equal(optimisable("https://cdn.example.com/a.png", [{ protocol: "https", hostname: "cdn.example.com", pathname: "/**", search: "" }]), true);
});
