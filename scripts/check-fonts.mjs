import assert from "node:assert/strict";
import { BASE, assertServerUp, launch } from "./browser-lib.mjs";

// Computed styles alone cannot tell whether Arial took over a run of Arabic.
// Check the actual glyphs for each script, plus inheritance in live page UI.
await assertServerUp();
const browser = await launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const client = await page.context().newCDPSession(page);
  await client.send("DOM.enable");
  await client.send("CSS.enable");

  for (const route of ["/platform/mcp", "/en", "/tools/colors", "/en/tools/colors"]) {
    const response = await page.goto(BASE + route, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200, route);
    await page.evaluate(async () => {
      const probe = document.createElement("div");
      probe.id = "font-check";
      probe.style.cssText = "position:fixed;inset-block-start:0;pointer-events:none";
      for (const weight of [400, 500, 600, 700]) {
        const sample = document.createElement("span");
        sample.style.fontWeight = String(weight);
        sample.textContent = "ماركيوس Markyos 2027";
        probe.append(sample);
      }
      document.body.append(probe);
      await document.fonts.ready;
    });

    const { root } = await client.send("DOM.getDocument");
    const { nodeIds } = await client.send("DOM.querySelectorAll", {
      nodeId: root.nodeId,
      selector: "#font-check span",
    });
    assert.equal(nodeIds.length, 4);
    for (const nodeId of nodeIds) {
      const { fonts } = await client.send("CSS.getPlatformFontsForNode", { nodeId });
      const names = fonts.map((font) => font.postScriptName);
      assert.ok(names.some((name) => /^thmanyahsans/i.test(name)), route + " " + names);
      assert.ok(names.some((name) => /^Inter/.test(name)), route + " " + names);
      assert.equal(names.length, 2, route + " " + names);
    }

    const mismatches = await page.evaluate(() => {
      const family = getComputedStyle(document.body).fontFamily;
      const elements = document.querySelectorAll(
        "header a, nav button, main :is(h1,h2,h3,p,button,input,select,textarea), footer a",
      );
      return [...elements]
        .filter((el) => el.checkVisibility() && getComputedStyle(el).fontFamily !== family)
        .map((el) => el.tagName + " " + el.className);
    });
    assert.deepEqual(mismatches, [], route);
    console.log(route + " passed");
  }
} finally {
  await browser.close();
}
