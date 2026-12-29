// محرك ألوان العلامة. دوال نقية بلا React وبلا شبكة.
export type Trait = keyof typeof TRAITS;
export type Activity = keyof typeof ACTIVITY;
export type Price = keyof typeof PRICE;
export type Harmony = keyof typeof HARMONY;
type Hue = keyof typeof HUES;
type Input = { traits: Trait[]; activity?: Activity; price?: Price; variant?: number };
export type Palette = {
  id: "closest" | "accent" | "second";
  bucket: Hue;
  harmony: Harmony;
  hue: number;
  chroma: number;
  lightness: number;
  colors: string[];
};
export const CONFIG_VERSION = "2026-12-26";

export const HUES = {
  red: 25,
  orange: 55,
  yellow: 92,
  green: 145,
  teal: 190,
  blue: 250,
  indigo: 278,
  purple: 308,
  pink: 355,
};

// صفة -> أوزان الدرجات، ومدى التشبّع c (0 إلى 1) وإزاحة الإضاءة l
// evidence: 'study' = يسنده بحث على كلمات الألوان أو قياس المشاعر، 'convention' = عرف تصميمي
export const TRAITS = {
  calm: { hues: { teal: 3, blue: 3, green: 2 }, c: 0.5, l: 0.04, evidence: "convention" },
  friendly: { hues: { orange: 3, pink: 2, yellow: 2 }, c: 0.75, l: 0.03, evidence: "study" },
  confident: { hues: { blue: 3, indigo: 2, red: 1 }, c: 0.7, l: -0.04, evidence: "convention" },
  initiative: { hues: { red: 3, orange: 2, yellow: 1 }, c: 0.95, l: 0.0, evidence: "convention" },
  refined: { hues: { purple: 3, indigo: 2, teal: 1 }, c: 0.45, l: -0.06, evidence: "convention" },
  natural: { hues: { green: 3, teal: 2, orange: 1 }, c: 0.55, l: 0.0, evidence: "convention" },
  playful: { hues: { yellow: 3, orange: 2, pink: 2 }, c: 0.95, l: 0.04, evidence: "study" },
  precise: { hues: { blue: 3, teal: 2, indigo: 1 }, c: 0.6, l: 0.0, evidence: "convention" },
  bold: { hues: { red: 3, pink: 2, purple: 2 }, c: 1.0, l: 0.0, evidence: "study" },
  warm: { hues: { orange: 3, pink: 2, red: 2, yellow: 2 }, c: 0.7, l: 0.02, evidence: "study" },
};

export const ACTIVITY = {
  cafe: "orange",
  clinic: "teal",
  tech: "indigo",
  beauty: "pink",
  food: "red",
  retail: "yellow",
  education: "blue",
  property: "green",
  other: null,
} as const;
export const PRICE = { economy: { c: 1.1, l: 0.03 }, mid: { c: 1, l: 0 }, premium: { c: 0.7, l: -0.05 } };

// ---------- تحويلات اللون ----------
const toLin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGam = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
function linRgb(L: number, C: number, h: number) {
  const r = (h * Math.PI) / 180,
    a = C * Math.cos(r),
    b = C * Math.sin(r);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
export function hex(L: number, C: number, h: number) {
  while (C > 0 && linRgb(L, C, h).some((v) => v < -0.0005 || v > 1.0005)) C = Math.max(0, C - 0.003);
  return (
    "#" +
    linRgb(L, C, h)
      .map((v) =>
        Math.round(255 * toGam(Math.min(1, Math.max(0, v))))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}
export function parseHex(input: unknown) {
  const s = String(input).trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(s))
    return (
      "#" +
      [...s]
        .map((c) => c + c)
        .join("")
        .toUpperCase()
    );
  if (/^[0-9a-f]{6}$/i.test(s)) return "#" + s.toUpperCase();
  return null;
}
const channels = (x: string) => [1, 3, 5].map((i) => toLin(parseInt(x.slice(i, i + 2), 16) / 255));
export function toOklch(x: string) {
  const [r, g, b] = channels(x);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
    m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
    s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    q = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(a, q), h: ((Math.atan2(q, a) * 180) / Math.PI + 360) % 360 };
}

// ---------- التباين (WCAG 2.x) ----------
export function luminance(x: string) {
  const [r, g, b] = channels(x);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}
export function grade(ratio: number): "AAA" | "AA" | "LARGE" | "FAIL" {
  return ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "LARGE" : "FAIL";
}
export function contrastPairs(colors: string[]) {
  const out = [];
  for (let i = 0; i < colors.length; i++)
    for (let j = i + 1; j < colors.length; j++) {
      const ratio = contrast(colors[i], colors[j]);
      out.push({ a: colors[i], b: colors[j], ratio: Math.floor(ratio * 100) / 100, grade: grade(ratio) });
    }
  return out.sort((p, q) => q.ratio - p.ratio);
}

export const hueDistance = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};
export function nearestBucket(h: number) {
  return (Object.keys(HUES) as Hue[]).reduce(
    (best, k) => (hueDistance(h, HUES[k]) < hueDistance(h, HUES[best]) ? k : best),
    "red",
  );
}
export function bucketOf(color: string) {
  const o = toOklch(color);
  if (o.C < 0.03) return o.L > 0.85 ? "white" : o.L < 0.3 ? "black" : "grey";
  return nearestBucket(o.h);
}

// ---------- الترتيب ----------
export function score({ traits = [], activity = "other" }: Partial<Input>) {
  const s = Object.fromEntries((Object.keys(HUES) as Hue[]).map((k) => [k, 0]));
  traits.forEach((t, i) => {
    for (const [k, w] of Object.entries(TRAITS[t].hues)) s[k] += w * (i === 0 ? 1.5 : 1);
  });
  if (ACTIVITY[activity]) s[ACTIVITY[activity]] += 1;
  return s;
}
function profile(traits: Trait[], price: Price) {
  const weights = traits.map((_, i) => (i === 0 ? 1.5 : 1)),
    total = weights.reduce((a, b) => a + b, 0);
  const mix = (key: "c" | "l") => traits.reduce((sum, t, i) => sum + TRAITS[t][key] * weights[i], 0) / total;
  return { c: Math.min(1, mix("c") * PRICE[price].c), l: mix("l") + PRICE[price].l };
}

// ---------- بناء اللوحة ----------
// سلّم إضاءة ثابت يضمن وجود أزواج مقروءة. chroma نسبة من الحد الأعلى للوحة.
const LADDER = [
  { L: 0.29, k: 0.55 },
  { L: 0.45, k: 0.9 },
  { L: 0.62, k: 1.0 },
  { L: 0.79, k: 0.7 },
  { L: 0.95, k: 0.14 },
];
const MAX_C = 0.19;
// الأصفر فاتح بطبيعته، وإنزال إضاءته يقلبه زيتياً. نرفع الدرجات الوسطى له.
const YELLOW_LIFT = [0, 0.03, 0.2, 0.09, 0];
export const HARMONY = {
  analogous: [-30, -15, 0, 15, 30],
  accent: [-20, 0, 180, 20, 0],
  monochrome: [0, 0, 0, 0, 0],
  complementary: [0, 0, 180, 180, 0],
  split: [0, 0, 150, 210, 0],
  triadic: [0, 0, 120, 240, 0],
};
export function paletteFrom({
  hue,
  harmony = "analogous",
  c = 0.7,
  l = 0,
  locks = {},
}: {
  hue: number;
  harmony?: Harmony;
  c?: number;
  l?: number;
  locks?: Record<number, string>;
}) {
  return LADDER.map((step, i) => {
    if (locks[i]) return locks[i];
    const h = (hue + HARMONY[harmony][i] + 360) % 360;
    // الإزاحة تصغر عند الطرفين حتى يبقى التباين
    const lift = hueDistance(h, 95) <= 20 ? YELLOW_LIFT[i] : 0;
    const L = Math.min(0.96, step.L + lift + l * (i === 0 || i === 4 ? 0.3 : 1));
    return hex(L, MAX_C * c * step.k, h);
  });
}

export function buildPalettes({ traits, activity = "other", price = "mid", variant = 0 }: Input) {
  if (
    !Array.isArray(traits) ||
    traits.length < 1 ||
    traits.length > 3 ||
    new Set(traits).size !== traits.length ||
    traits.some((t) => !Object.hasOwn(TRAITS, t))
  )
    throw new Error("INVALID_TRAITS");
  if (
    !Object.hasOwn(ACTIVITY, activity) ||
    !Object.hasOwn(PRICE, price) ||
    !Number.isSafeInteger(variant) ||
    variant < 0
  )
    throw new Error("INVALID_INPUT");
  const s = score({ traits, activity }),
    p = profile(traits, price);
  const ranked = (Object.keys(HUES) as Hue[])
    .filter((k) => s[k] > 0)
    .sort((a, b) => s[b] - s[a] || HUES[a] - HUES[b]);
  const first = ranked[variant % ranked.length];
  const second = [...ranked, ...(Object.keys(HUES) as Hue[])].find(
    (k) => hueDistance(HUES[k], HUES[first]) >= 60,
  )!;
  const make = (id: Palette["id"], bucket: Hue, harmony: Harmony): Palette => ({
    id,
    bucket,
    harmony,
    hue: HUES[bucket],
    chroma: p.c,
    lightness: p.l,
    colors: paletteFrom({ hue: HUES[bucket], harmony, c: p.c, l: p.l }),
  });
  return [
    make("closest", first, "analogous"),
    make("accent", first, "accent"),
    make("second", second, "analogous"),
  ];
}

export function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function randomPalettes(seed: number) {
  const rnd = mulberry32(seed),
    hue = rnd() * 360,
    c = 0.55 + rnd() * 0.35;
  const make = (id: Palette["id"], h: number, harmony: Harmony): Palette => ({
    id,
    harmony,
    hue: h,
    chroma: c,
    lightness: 0,
    bucket: nearestBucket(h),
    colors: paletteFrom({ hue: h, harmony, c }),
  });
  return [
    make("closest", hue, "analogous"),
    make("accent", hue, "accent"),
    make("second", (hue + 90 + rnd() * 180) % 360, "analogous"),
  ];
}

// ---------- الدرجات ----------
export const SHADE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const SHADE_L = [0.97, 0.93, 0.87, 0.79, 0.69, 0.6, 0.52, 0.44, 0.36, 0.28, 0.2];
export function shades(color: string) {
  const base = toOklch(color);
  const near = SHADE_L.reduce((b, L, i) => (Math.abs(L - base.L) < Math.abs(SHADE_L[b] - base.L) ? i : b), 0);
  return SHADE_L.map((L, i) => ({
    step: SHADE_STEPS[i],
    hex:
      i === near
        ? color.toUpperCase()
        : hex(L, base.C * (1 - ((0.75 * Math.abs(L - 0.6)) / 0.4) * 0.8), base.h),
    isBase: i === near,
  }));
}

// ---------- التصدير ----------
export const MIN_COLORS = 2;
export const MAX_COLORS = 10;

// Follow the shorter arc around the OKLCH hue circle. Neutral colors
// borrow the other endpoint's hue, since their own hue is undefined.
function mixColors(left: string, right: string, t: number) {
  const a = toOklch(left),
    b = toOklch(right);
  const start = a.C < 0.001 ? b.h : a.h;
  const end = b.C < 0.001 ? start : b.h;
  const arc = ((end - start + 540) % 360) - 180;
  return hex(a.L + (b.L - a.L) * t, a.C + (b.C - a.C) * t, start + arc * t);
}

export function insertedColor(colors: string[], index: number) {
  const left = colors[index - 1],
    right = colors[index];
  if (left && right) {
    const middle = mixColors(left, right, 0.5);
    if (!colors.includes(middle)) return middle;
  }
  // Keep repeated additions distinct even between identical swatches.
  const base = toOklch(left ?? right);
  for (let i = 1; i <= MAX_COLORS; i++) {
    const candidate = hex(0.6, 0.14, base.h + i * 137.508);
    if (!colors.includes(candidate)) return candidate;
  }
  return hex(0.75, 0.12, base.h);
}

// Resample the generator's five stops without moving locked colors.
export function fitPalette(stops: string[], fixed: string[]) {
  if (!fixed.length) return stops;
  return fixed.map((color, i) => {
    if (color) return color;
    const pos = (i * (stops.length - 1)) / (fixed.length - 1);
    const left = Math.floor(pos);
    return pos === left ? stops[left] : mixColors(stops[left], stops[left + 1], pos - left);
  });
}

export const COLOR_FORMATS = ["hex", "rgb", "hsl", "oklch"] as const;
export type ColorFormat = (typeof COLOR_FORMATS)[number];

// Keep canonical hex for editing and rendering. Only serialize at the UI/export boundary.
export function formatColor(color: string, format: ColorFormat): string {
  if (format === "hex") return color;
  if (format === "oklch") {
    const { L, C, h } = toOklch(color);
    const chroma = +C.toFixed(4);
    return `oklch(${+(L * 100).toFixed(2)}% ${chroma} ${chroma ? +(h % 360).toFixed(2) : 0})`;
  }
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  if (format === "rgb") return `rgb(${r} ${g} ${b})`;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 510;
  const saturation = delta === 0 ? 0 : delta / (255 - Math.abs(max + min - 255));
  const sector =
    delta === 0 ? 0 : max === r ? (g - b) / delta : max === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  const hue = (sector * 60 + 360) % 360;
  return `hsl(${+hue.toFixed(2)} ${+(saturation * 100).toFixed(2)}% ${+(lightness * 100).toFixed(2)}%)`;
}

export function toCss(colors: string[], format: ColorFormat = "hex") {
  return (
    ":root {\n" +
    colors
      .map(
        (c, i) =>
          shades(c)
            .map((s) => `  --color-${i + 1}-${s.step}: ${formatColor(s.hex, format)};`)
            .join("\n") + `\n  --color-${i + 1}: ${formatColor(c, format)};`,
      )
      .join("\n") +
    "\n}\n"
  );
}
export const toList = (colors: string[]) => colors.join(", ");
