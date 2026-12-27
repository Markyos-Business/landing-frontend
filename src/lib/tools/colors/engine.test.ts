import test from "node:test";
import assert from "node:assert/strict";
import * as E from "./engine.ts";
import { DESCRIPTIONS } from "./content.ts";

const traits = Object.keys(E.TRAITS) as E.Trait[],
  combos: E.Trait[][] = [];
for (const a of traits) {
  combos.push([a]);
  for (const b of traits)
    if (b !== a) {
      combos.push([a, b]);
      for (const c of traits) if (c !== a && c !== b) combos.push([a, b, c]);
    }
}

test("كل التركيبات: 3 لوحات من 5 ألوان صحيحة، ولكل لوحة زوجان مقروءان على الأقل", () => {
  let n = 0,
    minBest = 99,
    minSecond = 99;
  for (const t of combos)
    for (const activity of Object.keys(E.ACTIVITY) as E.Activity[])
      for (const price of Object.keys(E.PRICE) as E.Price[]) {
        const ps = E.buildPalettes({ traits: t, activity, price });
        n++;
        assert.equal(ps.length, 3);
        assert.notEqual(ps[0].bucket, ps[2].bucket);
        for (const p of ps) {
          assert.equal(p.colors.length, 5);
          p.colors.forEach((c) => assert.match(c, /^#[0-9A-F]{6}$/));
          assert.equal(new Set(p.colors).size, 5);
          const pairs = E.contrastPairs(p.colors);
          minBest = Math.min(minBest, pairs[0].ratio);
          minSecond = Math.min(minSecond, pairs[1].ratio);
        }
      }
  console.log({ n, minBest, minSecond });
  assert.ok(n === 22140);
  assert.ok(minBest >= 11);
  assert.ok(minSecond >= 6.7);
});
test("الحتمية", () => {
  const i: Parameters<typeof E.buildPalettes>[0] = {
    traits: ["calm", "refined"],
    activity: "cafe",
    price: "premium",
  };
  assert.deepEqual(E.buildPalettes(i), E.buildPalettes(i));
  assert.deepEqual(E.randomPalettes(7), E.randomPalettes(7));
});
test("التخطي العشوائي مقروء", () => {
  for (let s = 0; s < 20000; s++)
    for (const p of E.randomPalettes(s)) assert.ok(E.contrastPairs(p.colors)[1].ratio >= 4.5, String(s));
});
test("اللون المقفل لا يتغير، وكل أنواع التناسق تعمل", () => {
  for (const h of Object.keys(E.HARMONY) as E.Harmony[])
    assert.equal(E.paletteFrom({ hue: 100, harmony: h, locks: { 2: "#123456" } })[2], "#123456");
});
test("التباين المرجعي", () => {
  assert.equal(E.contrast("#000000", "#FFFFFF"), 21);
  assert.ok(Math.abs(E.contrast("#777777", "#FFFFFF") - 4.48) < 0.01);
  assert.equal(E.grade(4.499), "LARGE");
});
test("OKLCH ذهاباً وإياباً", () => {
  for (const x of ["#0033FF", "#09090B", "#FF0000", "#00FF00", "#FFFFFF", "#7F6601"]) {
    const o = E.toOklch(x);
    assert.equal(E.hex(o.L, o.C, o.h), x);
  }
});
test("الدرجات", () => {
  const s = E.shades("#0033FF");
  assert.equal(s.length, 11);
  assert.equal(s.filter((x) => x.isBase).length, 1);
  assert.equal(s.find((x) => x.isBase)!.hex, "#0033FF");
  const L = s.filter((x) => !x.isBase).map((x) => E.toOklch(x.hex).L);
  L.slice(1).forEach((v, i) => assert.ok(v < L[i]));
});
test("المدخلات الخاطئة", () => {
  for (const t of [[], ["x"], ["calm", "calm"], ["calm", "warm", "bold", "precise"]])
    assert.throws(() => E.buildPalettes({ traits: t as E.Trait[] }));
  assert.equal(E.parseHex("abc"), "#AABBCC");
  assert.equal(E.parseHex("#12"), null);
});
test("لكل لون وصف", () => {
  for (const k of [...Object.keys(E.HUES), "white", "grey", "black"] as (keyof typeof DESCRIPTIONS)[])
    assert.ok(DESCRIPTIONS[k]?.ar && DESCRIPTIONS[k]?.en, k);
});

test("Color codes and CSS exports use the selected format", () => {
  assert.equal(E.formatColor("#00A0FF", "rgb"), "rgb(0 160 255)");
  assert.equal(E.formatColor("#FF0000", "hsl"), "hsl(0 100% 50%)");
  assert.equal(E.formatColor("#FF00FF", "hsl"), "hsl(300 100% 50%)");
  assert.equal(E.formatColor("#00FF00", "hsl"), "hsl(120 100% 50%)");
  assert.equal(E.formatColor("#FFFFFF", "hsl"), "hsl(0 0% 100%)");
  assert.equal(E.formatColor("#000000", "oklch"), "oklch(0% 0 0)");
  assert.equal(E.formatColor("#FF0000", "oklch"), "oklch(62.8% 0.2577 29.23)");
  for (const format of E.COLOR_FORMATS) {
    const css = E.toCss(["#123456"], format);
    assert.ok(css.includes("--color-1: " + E.formatColor("#123456", format)));
    if (format !== "hex") assert.ok(!css.includes("#"));
  }
});
