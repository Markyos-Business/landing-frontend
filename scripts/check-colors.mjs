import assert from "node:assert/strict";
import sharp from "sharp";
import { launch } from "./browser-lib.mjs";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await launch();
try {
  for (const prefix of ["", "/en"])
    for (const width of [320, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: 850 },
        hasTouch: width < 640,
        reducedMotion: "reduce",
      });
      const path = prefix + "/tools/colors";
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.context().addCookies([{ name: "mk-consent", value: "essential", url: base }]);
      await page.goto(base + path, { waitUntil: "networkidle" });
      const find = (selector) => page.locator(".ct-tool " + selector);
      const colors = () => find(".ct-choose bdi").allTextContents();
      const fits = async () =>
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          path + " overflow at " + width,
        );
      await fits();
      const faq = page.locator(".ct-faq");
      assert.equal(await faq.count(), 1);
      assert.equal(await find(".ct-form").count(), 1);
      await find(".ct-industry select").selectOption("tech");
      await find(".ct-price button").last().click();
      assert.equal(await find(".ct-price").getAttribute("data-price"), "premium");
      await find(".ct-skip").click();
      assert.equal(await faq.count(), 0);
      assert.equal(await find(".ct-strip").count(), 3);
      const strips = () =>
        find(".ct-strip span").evaluateAll((nodes) => nodes.map((node) => node.style.backgroundColor));
      const first = await strips();
      await find(".ct-actions .ct-primary").click();
      assert.notDeepEqual(await strips(), first);
      await find(".ct-choices button").first().click();
      assert.equal(await faq.count(), 0);
      const starter = await colors();
      assert.equal(starter.length, 5);
      await find(".ct-lock").nth(2).click();
      await find(".ct-insert").first().click();
      const expanded = await colors();
      assert.equal(expanded.length, 6);
      assert.deepEqual(
        expanded.filter((_, i) => i !== 1),
        starter,
      );
      assert.equal(await find(".ct-lock").nth(3).getAttribute("aria-pressed"), "true");
      await find(".ct-generate").click();
      assert.equal((await colors()).length, 6);
      assert.equal((await colors())[3], starter[2]);
      await find(".ct-history button").first().click();
      assert.deepEqual(await colors(), expanded);
      await find(".ct-choose").nth(1).click();
      await find(".ct-delete").click();
      assert.deepEqual(await colors(), starter);
      await find(".ct-lock").nth(2).click();
      await find(".ct-lock").first().click();
      const handles = find(".ct-move");
      const tile = find(".ct-tile").first();
      const from = await tile.boundingBox(),
        to = await find(".ct-tile").nth(2).boundingBox();
      await page.mouse.move(from.x + from.width / 2, from.y + 12);
      await page.mouse.down();
      await page.mouse.move(to.x + to.width / 2, to.y + 12, { steps: 6 });
      await page.waitForSelector(".ct-tile[data-lifted=true]");
      const moving = await tile.boundingBox();
      assert.ok(Math.abs(moving.x - to.x) < 2 && Math.abs(moving.y - to.y) < 2);
      assert.notEqual(
        await find(".ct-tile")
          .nth(1)
          .evaluate((el) => el.style.transform),
        "",
      );
      await page.mouse.up();
      assert.deepEqual(await colors(), [starter[1], starter[2], starter[0], ...starter.slice(3)]);
      assert.equal(await find(".ct-lock").nth(2).getAttribute("aria-pressed"), "true");
      await handles.nth(2).click();
      await find(".ct-order button").first().click();
      assert.deepEqual(await colors(), starter);
      await page.keyboard.press("Space");
      assert.equal((await colors())[0], starter[0]);
      assert.notDeepEqual(await colors(), starter);
      await find(".ct-history button").first().click();
      assert.deepEqual(await colors(), starter);
      await find(".ct-history button").last().click();
      assert.notDeepEqual(await colors(), starter);
      await find(".ct-brand").click();
      assert.equal(await find(".ct-strip").count(), 3);
      await find(".ct-actions button").last().click();
      assert.equal(await faq.count(), 1);
      assert.equal(await find(".ct-industry select").inputValue(), "tech");
      await find("button[type=submit]").click();
      assert.equal(await find("[role=alert]").count(), 1);
      for (let i = 0; i < 4; i++) await find(".ct-traits button").nth(i).click();
      assert.equal(await find(".ct-form button[aria-pressed=true]").count(), 4); // three traits and the default price
      await find("button[type=submit]").click();
      await fits();
      assert.equal(await find(".ct-strip").count(), 3);
      await find(".ct-choices button").first().click();
      await fits();
      const original = await colors();
      assert.equal(original.length, 5);
      assert.equal(original[0], starter[0]);
      await find(".ct-check").click();
      assert.equal(await find(".ct-pairs article").count(), 10);
      await page.keyboard.press("Escape");
      await find(".ct-lock").nth(2).click();

      await page.keyboard.press("Space");
      assert.notDeepEqual(await colors(), original);
      assert.equal((await colors())[2], original[2]);
      await page.keyboard.press("Control+z");
      assert.deepEqual(await colors(), original);
      await find(".ct-choose").nth(2).click();
      assert.equal(await find(".ct-shades button").count(), 11);
      await fits();
      const field = find(".ct-edit input");
      await field.fill("#abc");
      await field.press("Enter");
      assert.equal((await colors())[2], "#AABBCC");
      await find(".ct-editDialog .ct-primary").click();
      for (const mode of ["accent", "monochrome", "complementary", "split", "triadic", "analogous", "auto"]) {
        const preview = await find(`.ct-harmony option[value="${mode}"]`).evaluate((option) =>
          option.style.getPropertyValue("--ct-sample").match(/#[A-F0-9]{6}/gi),
        );
        await find(".ct-harmony select").selectOption(mode);
        assert.deepEqual(await colors(), preview);
        assert.equal((await colors())[2], "#AABBCC");
      }
      const hexCodes = await colors();
      const picker = find(".ct-top .ct-format select");
      for (const format of ["rgb", "hsl", "oklch"]) {
        await picker.selectOption(format);
        await fits();
        const codes = await colors();
        assert.ok(codes.every((code) => code.startsWith(format + "(")));
        const rendered = await page.evaluate((values) => {
          const ctx = document.createElement("canvas").getContext("2d");
          return values.map((code) => {
            ctx.fillStyle = code;
            ctx.fillRect(0, 0, 1, 1);
            return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
          });
        }, codes);
        assert.deepEqual(
          rendered,
          hexCodes.map((code) => Array.from(Buffer.from(code.slice(1), "hex"))),
        );
      }
      await picker.selectOption("hex");
      for (let i = 0; i < 5; i++) await find(".ct-add").click();
      assert.equal(await find(".ct-add").isDisabled(), true);
      const fullPalette = await colors();
      assert.equal(fullPalette.length, 10);
      assert.deepEqual(fullPalette.slice(0, 5), hexCodes);
      await fits();
      await find(".ct-check").click();
      assert.equal(await find(".ct-pairs article").count(), 45);
      await page.keyboard.press("Escape");
      await find(".ct-brand").click();
      assert.equal(await find(".ct-strip span").count(), 30);
      await find(".ct-choices button").first().click();
      assert.deepEqual(await colors(), fullPalette);
      await find(".ct-top .ct-format select").selectOption("oklch");
      await find(".ct-openExport").click();
      assert.equal(await find(".ct-exportDialog select").inputValue(), "oklch");
      await find(".ct-exportDialog select").selectOption("hex");
      assert.deepEqual(await colors(), fullPalette);
      await fits();
      const pending = page.waitForEvent("download");
      await find(".ct-export .ct-primary").click();
      const png = sharp(await (await pending).path());
      const { width: w, height: h } = await png.metadata();
      assert.deepEqual([w, h], [3080, 1000]);
      const row = await png
        .extract({ left: 60, top: 300, width: 2960, height: 1 })
        .removeAlpha()
        .raw()
        .toBuffer();
      const exported = Array.from({ length: 10 }, (_, i) => {
        const start = (i * 296 + 148) * 3;
        return (
          "#" +
          row
            .subarray(start, start + 3)
            .toString("hex")
            .toUpperCase()
        );
      });
      assert.deepEqual(prefix ? exported : exported.reverse(), await colors());
      assert.equal(
        await page.evaluate(() => window.dataLayer?.some((entry) => entry.tool === "colors") ?? false),
        false,
      );
      assert.deepEqual(errors, []);
      await page.context().close();
      console.log(path, width, "passed");
    }
} finally {
  await browser.close();
}
