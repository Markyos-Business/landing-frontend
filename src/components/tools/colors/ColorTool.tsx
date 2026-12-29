"use client";

import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/primitives/Icon";
import { readConsent, subscribeConsent } from "@/components/public/CookieBanner";
import {
  fitPalette,
  toOklch,
  type Trait,
  type Activity,
  type Price,
  type Palette,
} from "@/lib/tools/colors/engine";
import { TRAIT_LABELS, ACTIVITY_LABELS } from "@/lib/tools/colors/content";
import type { Locale } from "@/lib/i18n/locales";
import { track } from "./events";
import { Editor, type Snapshot } from "./Editor";

import { generate, nextRecipe, type Recipe } from "./recipe";
export function ColorTool({
  locale,
  url,
  title,
  children,
}: {
  locale: Locale;
  url: string;
  title: string;
  children: ReactNode;
}) {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => undefined);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const banner = document.querySelector(".mk-cookie");
    const element = root.current;
    if (consent !== null || !element || !banner) return;
    // Keep the generator controls above the site's fixed consent banner.
    const resize = new ResizeObserver(() => {
      const bounds = banner.getBoundingClientRect();
      element.style.setProperty(
        "--ct-cookie-space",
        Math.min(innerHeight * 0.28, innerHeight - bounds.top) + "px",
      );
    });
    resize.observe(banner);
    return () => resize.disconnect();
  }, [consent]);
  const viewed = useRef(false);
  useEffect(() => {
    if (consent === "all" && !viewed.current) {
      track("tool_viewed");
      viewed.current = true;
    }
  }, [consent]);

  const ar = locale === "ar";
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [answers, setAnswers] = useState<Recipe>();
  const [saved, setSaved] = useState<Snapshot | null>(null);
  const [editing, setEditing] = useState(false);
  const step = editing ? "editor" : recipe ? "palettes" : "form";
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    root.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);

  function start(input: Recipe) {
    setAnswers(input);
    track("tool_started");
    show(input);
  }
  function show(next: Recipe) {
    setRecipe(next);
    track("result_shown");
  }

  useEffect(() => {
    if (!recipe || editing) return;
    function shortcut(event: KeyboardEvent) {
      if (event.code !== "Space" || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented)
        return;
      if (event.target !== document.body && event.target !== root.current) return;
      if ((root.current?.getBoundingClientRect().bottom ?? 0) < 100) return;
      event.preventDefault();
      if (!event.repeat && recipe) show(nextRecipe(recipe));
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [recipe, editing]);

  const palettes =
    recipe && !editing
      ? generate(recipe).map((p, i) => {
          if (saved?.recipe === recipe && saved.choice === i) return saved.palette;
          return {
            ...p,
            colors: fitPalette(
              p.colors,
              saved?.palette.colors.map((c, j) => (saved.locked[j] ? c : "")) ?? [],
            ),
          };
        })
      : [];
  function choose(choice: number) {
    if (!recipe) return;
    const palette = palettes[choice];
    if (saved?.recipe !== recipe || saved.choice !== choice) {
      setSaved({
        choice,
        palette,
        recipe,
        locked: saved?.locked ?? palette.colors.map(() => false),
        channels: palette.colors.map(toOklch),
        auto: recipe.seed !== null,
      });
    }
    setEditing(true);
  }
  return (
    <>
      <div className="ct-tool" ref={root} tabIndex={-1}>
        {editing && saved ? (
          <Editor
            locale={locale}
            title={title}
            url={url}
            initial={saved}
            back={(snapshot) => {
              setSaved(snapshot);
              setRecipe(snapshot.recipe);
              setEditing(false);
            }}
          />
        ) : (
          <div className="ct-wizard" data-choices={!!recipe}>
            <header className="ct-intro">
              <h1>{recipe ? (ar ? "اختر لوحة لتعديلها" : "Choose a palette to edit") : title}</h1>
              {!recipe && (
                <p>
                  {ar
                    ? "اختر نشاطك وصفات براندك لنقترح لك ثلاث لوحات ألوان متناسقة مجانًا، دون تسجيل. أو تخطَّ النموذج لتجربة ألوان عشوائية."
                    : "Get three free palettes based on your brand traits and industry. Skip for random colors. No sign-up needed."}
                </p>
              )}
            </header>
            {!recipe ? (
              <BrandForm locale={locale} previous={answers} submit={start} />
            ) : (
              <>
                {saved?.locked.some(Boolean) && (
                  <p className="ct-fixedNote">
                    {ar
                      ? "الألوان المثبّتة محفوظة في كل اقتراح."
                      : "Locked colors stay in place across all suggestions."}
                  </p>
                )}
                <PaletteCards
                  palettes={palettes}
                  ar={ar}
                  random={recipe.seed !== null}
                  current={saved?.recipe === recipe ? saved.choice : null}
                  choose={choose}
                />
                <div className="ct-actions">
                  <button className="ct-primary" onClick={() => show(nextRecipe(recipe))}>
                    {ar ? "توليد لوحات جديدة" : "Regenerate"}
                  </button>
                  <button onClick={() => setRecipe(null)}>{ar ? "العودة للنموذج" : "Back to form"}</button>
                </div>
              </>
            )}
            {step === "form" && <Examples ar={ar} start={start} />}
          </div>
        )}
      </div>
      {step === "form" && children}
    </>
  );
}
const examples: {
  activity: Activity;
  traits: Trait[];
  price: Price;
  name: [string, string];
  tip: [string, string];
}[] = [
  {
    activity: "cafe",
    traits: ["warm", "friendly"],
    price: "mid",
    name: ["مقهى دافئ وودود", "Warm café"],
    tip: [
      "جرّب أغمق درجة لاسم المقهى وأفتحها لخلفية قائمة المشروبات.",
      "Try the darkest shade for the café name and the lightest for the menu background.",
    ],
  },
  {
    activity: "clinic",
    traits: ["calm", "precise"],
    price: "mid",
    name: ["عيادة هادئة", "Calm clinic"],
    tip: [
      "جرّب الدرجة المتوسطة لرموز الخدمات وافحص تباين نص زر الحجز.",
      "Use the middle shade for service icons and check the text contrast on the booking button.",
    ],
  },
  {
    activity: "tech",
    traits: ["confident", "initiative"],
    price: "premium",
    name: ["شركة تقنية واثقة", "Confident tech brand"],
    tip: [
      "قارن لون العناوين على خلفيتين فاتحتين في صفحة المنتج.",
      "Compare the same headline on the two lightest backgrounds on your product page.",
    ],
  },
];

function Examples({ ar, start }: { ar: boolean; start: (recipe: Recipe) => void }) {
  const lang = ar ? 0 : 1;
  return (
    <section className="ct-examples">
      <h2 className="mk-h3">
        {ar ? "أمثلة على لوحات ألوان للهوية البصرية" : "Brand color palette examples"}
      </h2>
      <p>
        {ar
          ? "اختر مثالًا لتجربة ثلاث لوحات للنشاط نفسه، ثم عدّل الألوان بما يناسب شعارك."
          : "Pick an example to compare three palettes for that industry, then adjust the colors to match your logo."}
      </p>
      <div>
        {examples.map(({ activity, traits, price, name, tip }) => {
          const input = { activity, traits, price, seed: null, variant: 0 };
          const colors = generate(input)[0].colors;
          return (
            <button type="button" key={activity} onClick={() => start(input)}>
              <span className="ct-strip" aria-hidden="true">
                {colors.map((color) => (
                  <span key={color} style={{ backgroundColor: color }} />
                ))}
              </span>
              <strong>{name[lang]}</strong>
              <span>{tip[lang]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
function BrandForm({
  locale,
  previous,
  submit,
}: {
  locale: Locale;
  previous?: Recipe;
  submit: (recipe: Recipe) => void;
}) {
  const ar = locale === "ar",
    language = ar ? 0 : 1;
  const [traits, setTraits] = useState<Trait[]>(previous?.traits ?? []);
  const [activity, setActivity] = useState<Activity>(previous?.activity ?? "other");
  const [price, setPrice] = useState<Price>(previous?.price ?? "mid");
  const [error, setError] = useState("");

  function start(skip: boolean) {
    if (!skip && !traits.length) {
      setError(ar ? "اختر صفة واحدة على الأقل." : "Choose at least one trait.");
      return;
    }
    const input = { traits, activity, price, variant: 0, seed: null };
    submit(skip ? nextRecipe({ ...input, seed: 0 }) : input);
  }
  function toggle(key: Trait) {
    setError("");
    if (traits.includes(key)) setTraits(traits.filter((x) => x !== key));
    else if (traits.length === 3) setError(ar ? "ثلاث صفات تكفي." : "Choose up to three traits.");
    else setTraits([...traits, key]);
  }
  return (
    <form
      className="ct-form"
      onSubmit={(e) => {
        e.preventDefault();
        start(false);
      }}
    >
      <fieldset>
        <legend>{ar ? "ما الانطباع الذي تريد أن يتركه براندك؟" : "How should your brand feel?"}</legend>
        <p>
          {ar
            ? "اختر من صفة إلى ثلاث. الصفة الأولى لها التأثير الأكبر."
            : "Pick up to three traits. Your first choice carries the most weight."}
        </p>
        <div className="ct-traits">
          {(Object.keys(TRAIT_LABELS) as Trait[]).map((key) => {
            const order = traits.indexOf(key);
            return (
              <button key={key} type="button" aria-pressed={order >= 0} onClick={() => toggle(key)}>
                <span aria-hidden="true">{order >= 0 ? order + 1 : <Icon name="plus" size={14} />}</span>
                {TRAIT_LABELS[key][language]}
              </button>
            );
          })}
        </div>
        {error && (
          <p className="ct-error" role="alert">
            {error}
          </p>
        )}
      </fieldset>
      <div className="ct-fields">
        <label>
          {ar ? "مجال النشاط" : "Industry"}
          <span className="ct-industry">
            <select value={activity} onChange={(e) => setActivity(e.target.value as Activity)}>
              {(Object.keys(ACTIVITY_LABELS) as Activity[]).map((k) => (
                <option key={k} value={k}>
                  {ACTIVITY_LABELS[k][language]}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={18} />
          </span>
        </label>
        <fieldset>
          <legend>{ar ? "مستوى السعر" : "Price range"}</legend>
          <div className="ct-price" data-price={price}>
            {(["economy", "mid", "premium"] as const).map((v, i) => (
              <button key={v} type="button" aria-pressed={price === v} onClick={() => setPrice(v)}>
                {(ar ? ["اقتصادي", "متوسط", "فاخر"] : ["Budget", "Mid-range", "Premium"])[i]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="ct-actions">
        <button className="ct-primary" type="submit">
          {ar ? "اعرض اللوحات" : "Show palettes"}
        </button>
        <button className="ct-skip" type="button" onClick={() => start(true)}>
          {ar ? "تخطّي" : "Skip"}
        </button>
      </div>
    </form>
  );
}
function PaletteCards({
  palettes,
  random,
  current,
  ar,
  choose,
}: {
  palettes: Palette[];
  random: boolean;
  current: number | null;
  ar: boolean;
  choose: (i: number) => void;
}) {
  const titles = ar
    ? [random ? "ألوان متجاورة" : "الأقرب لصفاتك", "بلون بارز", "اتجاه ثانٍ"]
    : [random ? "Analogous" : "Closest match", "With an accent", "Another direction"];
  return (
    <div className="ct-choices">
      {palettes.map((p, i) => (
        <button key={p.id} onClick={() => choose(i)}>
          <span className="ct-strip">
            {p.colors.map((c, j) => (
              <span key={j} style={{ backgroundColor: c }} />
            ))}
          </span>
          <span className="ct-cardTitle">
            {current === i ? (ar ? "لوحتك الحالية" : "Current palette") : titles[i]}
          </span>
        </button>
      ))}
    </div>
  );
}
