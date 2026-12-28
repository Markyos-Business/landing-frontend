import assert from "node:assert/strict";
import { test } from "node:test";
import { publishedLinks } from "../src/components/public/editorial/published-links.ts";

test("retain markup, check each article once and respect its language", async () => {
  const ar = '<a href="/blog/intro">المقدمة</a>';
  const draft = '<a href="/en/blog/intro#top" rel="noopener"><em>Intro</em></a>';
  const external = '<a href="https://example.org/blog/intro">More</a>';
  const calls: string[] = [];
  const result = await publishedLinks(ar + draft + external + draft, async (target) => {
    calls.push(target.locale);
    return target.locale === "ar";
  });
  assert.deepEqual(calls, ["ar", "en"]);
  assert.equal(result, ar + "<em>Intro</em>" + external + "<em>Intro</em>");
});

test("preserve a guide link on transient errors and restore it when published", async () => {
  const link = '<a href="/en/guides/one">One</a>';
  assert.equal(await publishedLinks(link, async () => false), "One");
  assert.equal(await publishedLinks(link, async () => { throw Error("offline"); }), link);
  assert.equal(await publishedLinks(link, async () => true), link);
});
