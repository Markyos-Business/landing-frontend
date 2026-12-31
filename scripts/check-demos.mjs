import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { launch, BASE, assertServerUp } from "./browser-lib.mjs";

// Exercise local demo controls only. Never submit a form or leave the site.
const manifest = JSON.parse(readFileSync(new URL("../.next/prerender-manifest.json", import.meta.url)));
const paths = Object.keys(manifest.routes)
  .filter(path => /^\/(ar|en)(\/|$)/.test(path) && !path.includes("."))
  .map(path => path.replace(/^\/ar(?=\/|$)/, "") || "/");
const widths = [320, 390, 600, 768, 980, 981, 1024, 1280, 1440, 1920];
const failures = [];
let actions = 0;
await assertServerUp();
const browser = await launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  await page.context().addCookies([{ name: "mk-consent", value: "essential", url: BASE }]);
  page.on("pageerror", e => failures.push(page.url() + " " + e.message));
  for (const path of paths) {
    try {
      await page.goto(BASE + path, { waitUntil: "load", timeout: 25000 });
      await page.evaluate(() => document.fonts.ready);
      for (const width of widths) {
        await page.setViewportSize({ width, height: width <= 390 ? 800 : 940 });
        const result = await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth - root.clientWidth;
        });
        if (result > 1) failures.push(path + " " + width + "px overflow by " + result);
      }
      // Check control state and layout after every interaction at phone width.
      await page.setViewportSize({ width: 390, height: 844 });
      const controls = page.locator("main button:is([aria-pressed],[role=tab],[role=radio]):visible:enabled");
      const count = await controls.count();
      for (let i = 0; i < count; i++) {
        const control = controls.nth(i);
        if (!await control.count()) continue;
        const attribute = await control.evaluate(el => el.hasAttribute("aria-pressed")
          ? "aria-pressed" : el.getAttribute("role") === "radio" ? "aria-checked" : "aria-selected");
        const before = await control.getAttribute(attribute);
        if (before !== "false") continue;
        const capped = await control.evaluate(el =>
          el.closest(".ct-traits")?.querySelectorAll('[aria-pressed="true"]').length === 3);
        await control.click();
        await page.waitForTimeout(50);
        if (capped) {
          assert.equal(await control.getAttribute(attribute), "false");
          assert(await page.locator(".ct-form [role=alert]").isVisible(), "trait limit message");
        } else if (await control.count() && await control.getAttribute(attribute) !== "true") {
          failures.push(path + " did not select " + (await control.innerText()).slice(0, 48));
        }
        if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) {
          failures.push(path + " overflow after click " + i);
        }
        actions++;
      }
      for (const summary of await page.locator("main details > summary:visible").all()) {
        const expanded = () => summary.evaluate(el => el.parentElement.open);
        const initial = await expanded();
        await summary.click();
        assert.notEqual(await expanded(), initial, "disclosure");
        await summary.click();
        actions++;
      }
      if (path.endsWith("/platform/nabeeh")) {
        const face = page.getByRole("button", { name: /اسأل نبيه سؤالًا آخر|Ask Nabeeh another question/u }).first();
        await face.press("Enter");
        const source = page.locator("main [role=tabpanel] summary").first();
        await source.click();
        assert(await source.evaluate(e => e.parentElement.open));
        const demo = page.locator("main [role=tabpanel]").nth(1);
        const modes = page.locator("main [role=tablist]").nth(1).getByRole("tab");
        await modes.nth(1).click();
        await demo.locator("button[aria-pressed]").last().click();
        await demo.locator("button").last().click();
        assert.match(await demo.innerText(), /وقتك|your time/);
        const approve = demo.getByRole("button");
        const label = await approve.innerText();
        await approve.click();
        assert.notEqual(await approve.innerText(), label);
        await approve.click();
        assert.equal(await approve.innerText(), label);
        actions += 7;
      }
    } catch (error) {
      failures.push(path + " " + error.message.slice(0, 240));
    }
    console.log(path, actions, failures.length);
  }
} finally {
  await browser.close();
}
console.log(paths.length + " pages × " + widths.length + " widths, " + actions + " interactions");
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
