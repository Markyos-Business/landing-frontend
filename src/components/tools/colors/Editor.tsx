import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { Icon } from "@/components/ui/primitives/Icon";
import { Button } from "@/components/ui/buttons/Button";
import {
  bucketOf,
  COLOR_FORMATS,
  formatColor,
  fitPalette,
  insertedColor,
  MAX_COLORS,
  MIN_COLORS,
  type ColorFormat,
  luminance,
  contrastPairs,
  HARMONY,
  hex,
  paletteFrom,
  parseHex,
  shades,
  toOklch,
  type Palette,
  type Harmony,
} from "@/lib/tools/colors/engine";
import { DESCRIPTIONS } from "@/lib/tools/colors/content";
import { generate, nextRecipe, type Recipe } from "./recipe";
import { Export } from "./Export";
import { usePaletteDrag } from "./usePaletteDrag";
import { track } from "./events";

type Channel = ReturnType<typeof toOklch>;
export type Snapshot = {
  choice: number;
  auto: boolean;
  palette: Palette;
  locked: boolean[];
  recipe: Recipe;
  channels: Channel[];
};
type Copy = (value: string, kind: ColorFormat | "css" | "shade") => Promise<void>;
function ink(c: string) {
  return 1.05 / (luminance(c) + 0.05) >= 4.5 ? "white" : "black";
}

type Panel = "move" | "edit" | "contrast" | "export";
const modes = Object.keys(HARMONY) as Harmony[];
type Mode = Harmony | "auto";
const modeOptions: Mode[] = ["auto", ...modes];

function harmonize(base: Palette, recipe: Recipe, mode: Mode, fixed: string[]) {
  const harmony = mode === "auto" ? modes[(recipe.seed ?? recipe.variant) % modes.length] : mode;
  const stops = paletteFrom({ hue: base.hue, c: base.chroma, l: base.lightness, harmony });
  return { ...base, harmony, colors: fitPalette(stops, fixed) };
}

function sampleStyle(colors: string[], ar: boolean) {
  const stops = colors.map(
    (c, i) => `${c} ${(100 * i) / colors.length}% ${(100 * (i + 1)) / colors.length}%`,
  );
  return {
    "--ct-sample": `linear-gradient(to ${ar ? "left" : "right"}, ${stops.join(",")})`,
  } as CSSProperties;
}

function colorName(color: string, locale: Locale) {
  const bucket = bucketOf(color);
  const basic = DESCRIPTIONS[bucket][locale].split(".")[0];
  if (bucket === "black" || bucket === "white") return basic;
  const { L } = toOklch(color);
  return locale === "ar"
    ? basic + (L < 0.45 ? " داكن" : L > 0.75 ? " فاتح" : "")
    : (L < 0.45 ? "Dark " : L > 0.75 ? "Light " : "") + basic.toLowerCase();
}

export function Editor({
  locale,
  url,
  title,
  initial,
  back,
}: {
  locale: Locale;
  url: string;
  title: string;
  initial: Snapshot;
  back: (current: Snapshot) => void;
}) {
  const ar = locale === "ar";
  const [format, setFormat] = useState<ColorFormat>("hex");
  const [panel, setPanel] = useState<Panel | null>(null);
  const [state, setState] = useState(initial);
  const [future, setFuture] = useState<Snapshot[]>([]);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [selectedIndex, setActive] = useState(2);
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const sliding = useRef(false);
  const workspace = useRef<HTMLDivElement>(null);
  const { palette, locked, channels } = state;
  const { colors } = palette;
  const active = Math.min(selectedIndex, colors.length - 1);
  const addLabel = ar ? "إضافة لون" : "Add color";
  const removeLabel = ar ? "حذف اللون" : "Remove color";
  const canAdd = colors.length < MAX_COLORS;
  function insert(index: number) {
    if (!canAdd) return;
    const color = insertedColor(colors, index);
    function add<T>(values: T[], value: T) {
      return [...values.slice(0, index), value, ...values.slice(index)];
    }
    change({
      ...state,
      palette: { ...palette, colors: add(colors, color) },
      locked: add(locked, false),
      channels: add(channels, toOklch(color)),
    });
    setActive(index);
  }
  function remove(index: number) {
    if (colors.length <= MIN_COLORS) return;
    function without<T>(list: T[]) {
      return list.filter((_, i) => i !== index);
    }
    change({
      ...state,
      palette: { ...palette, colors: without(colors) },
      locked: without(locked),
      channels: without(channels),
    });
    setPanel(null);
    setActive(Math.max(0, index - 1));
  }
  const harmony = state.auto ? "auto" : palette.harmony;
  const allLocked = locked.every(Boolean);
  const fixed = useMemo(() => colors.map((color, i) => (locked[i] ? color : "")), [colors, locked]);
  const previews = useMemo(
    () =>
      modeOptions.map((mode) =>
        sampleStyle(
          mode === harmony ? palette.colors : harmonize(palette, state.recipe, mode, fixed).colors,
          ar,
        ),
      ),
    [ar, palette, harmony, state.recipe, fixed],
  );
  const drag = usePaletteDrag(move);
  function move(from: number, to: number) {
    if (from === to) return;
    function reorder<T>(list: T[]) {
      const next = [...list];
      next.splice(from, 1);
      next.splice(to, 0, list[from]);
      return next;
    }
    change({
      ...state,
      palette: { ...palette, colors: reorder(colors) },
      locked: reorder(locked),
      channels: reorder(channels),
    });
    setActive(to);
  }
  const current = colors[active];
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && !parseHex(draft);
  function change(next: Snapshot, record = true) {
    if (record) {
      setHistory((old) => [...old.slice(-49), state]);
      setFuture([]);
    }
    setState(next);
    setDraft(null);
  }
  function undo() {
    if (!history.length) return;
    setFuture([...future, state]);
    setState(history[history.length - 1]);
    setHistory(history.slice(0, -1));
    setDraft(null);
  }
  function redo() {
    if (!future.length) return;
    setHistory([...history, state]);
    setState(future[future.length - 1]);
    setFuture(future.slice(0, -1));
    setDraft(null);
  }
  function lock(index: number) {
    change({ ...state, locked: locked.map((on, i) => (i === index ? !on : on)) });
  }
  function regenerate(mode: Mode, advance: boolean) {
    if (locked.every(Boolean)) return;
    const next = advance ? nextRecipe(state.recipe) : state.recipe;
    const base = advance ? generate(next)[state.choice] : palette;
    const result = harmonize(base, next, mode, fixed);
    change({
      recipe: next,
      choice: state.choice,
      auto: mode === "auto",
      locked,
      palette: result,
      channels: result.colors.map((v, i) => (locked[i] ? channels[i] : toOklch(v))),
    });
    track("result_shown");
  }
  function edit(value: string, o: Channel = toOklch(value), record = true) {
    change(
      {
        ...state,
        palette: { ...palette, colors: colors.map((v, i) => (i === active ? value : v)) },
        channels: channels.map((v, i) => (i === active ? o : v)),
      },
      record,
    );
  }
  function commit() {
    const value = parseHex(draft);
    if (value && value !== current) edit(value);
    else if (value) setDraft(null);
  }
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );
  function notify(text: string) {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(""), 2800);
  }
  const copy: Copy = async (text, kind) => {
    try {
      await navigator.clipboard.writeText(text);
      track("result_copied", kind);
      notify(ar ? "تم النسخ" : "Copied");
    } catch {
      notify(ar ? "تعذّر النسخ. اسمح بالوصول للحافظة." : "Clipboard unavailable. Check browser permissions.");
    }
  };
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (drag.dragging || e.defaultPrevented || e.altKey || (panel && panel !== "edit")) return;
      const bounds = workspace.current?.getBoundingClientRect();
      if (!bounds || bounds.bottom < 100 || bounds.top >= innerHeight) return;
      if (e.target instanceof Element && e.target !== document.body && !workspace.current?.contains(e.target))
        return;
      const field =
        e.target instanceof Element && e.target.closest("input,select,textarea,[contenteditable]");
      if (e.ctrlKey || e.metaKey) {
        if (field) return;
        if (e.code === "KeyZ") {
          e.preventDefault();
          if (e.shiftKey) redo();
          else undo();
        }
        return;
      }
      if (field || panel) return;
      if (!e.repeat && e.code === "KeyL") {
        e.preventDefault();
        const tiles = workspace.current?.querySelectorAll(".ct-tile");
        const focused = tiles
          ? Array.from(tiles).findIndex((tile) => tile.matches(":focus-within, :hover"))
          : -1;
        lock(focused < 0 ? active : focused);
      }
      if (e.code === "Space" && !(e.target instanceof Element && e.target.closest("a,summary,button"))) {
        e.preventDefault();
        if (!e.repeat) regenerate(harmony, true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  });
  const labels = ar
    ? ["تلقائي", "متجاور", "بلون بارز", "لون واحد", "متكامل", "متكامل منقسم", "ثلاثي"]
    : ["Auto", "Analogous", "Accent", "Monochrome", "Complementary", "Split complementary", "Triadic"];
  const values = channels[active];

  const titles = {
    move: ar ? "تغيير ترتيب اللون" : "Move color",
    brand: ar ? "اللوحات المقترحة" : "Suggested palettes",
    contrast: ar ? "فحص التباين" : "Contrast checker",
    export: ar ? "تصدير اللوحة" : "Export palette",
    edit: ar ? "تعديل اللون" : "Edit color",
  };
  const undoLabel = ar ? "تراجع" : "Undo";
  const redoLabel = ar ? "إعادة" : "Redo";
  const formatPicker = (
    <label className="ct-format">
      <select
        dir="ltr"
        value={format}
        aria-label={ar ? "صيغة كود اللون" : "Color format"}
        onChange={(event) => setFormat(event.target.value as ColorFormat)}
      >
        {COLOR_FORMATS.map((f) => (
          <option value={f} key={f}>
            {f.toUpperCase()}
          </option>
        ))}
      </select>
      <Icon name="chevron" size={16} />
    </label>
  );
  const toast = (
    <div role="status" className="ct-toast">
      {message}
    </div>
  );
  return (
    <>
      <div
        className="ct-workspace"
        ref={workspace}
        tabIndex={-1}
        onClickCapture={(event) => {
          // Pointer clicks leave Space available to generate. Keep native keyboard button activation.
          if (!panel && event.detail && event.target instanceof Element && event.target.closest("button"))
            event.currentTarget.focus({ preventScroll: true });
        }}
      >
        <span className="mk-sr-only" aria-live="polite">
          {ar ? `عدد الألوان ${colors.length}` : `${colors.length} colors`}
        </span>
        <div className="ct-top">
          <h1>{title}</h1>
          {formatPicker}
          <button
            className="ct-add"
            title={canAdd ? addLabel : ar ? "الحد الأقصى 10 ألوان" : "Maximum of 10 colors"}
            aria-label={addLabel}
            disabled={!canAdd}
            onClick={() => insert(colors.length)}
          >
            <Icon name="plus" />
            <span>{addLabel}</span>
          </button>
          <button
            className="ct-brand"
            title={titles.brand}
            aria-label={titles.brand}
            onClick={() => back(state)}
            disabled={allLocked}
          >
            <Icon name="layers" />
            {titles.brand}
          </button>
          <button
            className="ct-check"
            title={titles.contrast}
            aria-label={titles.contrast}
            onClick={() => setPanel("contrast")}
          >
            <span className="ct-disc" aria-hidden="true" />
            <span className="ct-label">{ar ? "التباين" : "Contrast"}</span>
          </button>
          <button className="ct-openExport" onClick={() => setPanel("export")}>
            {ar ? "تصدير" : "Export"}
          </button>
        </div>
        <div
          className="ct-swatches"
          data-format={format}
          data-dragging={drag.dragging}
          style={{ backgroundColor: drag.source === undefined ? undefined : colors[drag.source] + "88" }}
        >
          {colors.map((color, i) => {
            const { transform, handlers } = drag.bind(i);
            const code = formatColor(color, format);
            const lockLabel = locked[i] ? (ar ? "إلغاء التثبيت" : "Unlock") : ar ? "تثبيت" : "Lock";
            const copyLabel = ar ? "نسخ" : "Copy";
            function openEditor() {
              setActive(i);
              setDraft(null);
              setPanel("edit");
            }
            return (
              <div
                key={i}
                className="ct-tile"
                {...handlers}
                style={{ transform, backgroundColor: color, color: ink(color) }}
              >
                <span className="ct-grip" aria-hidden="true" />
                {canAdd && i < colors.length - 1 && (
                  <button
                    className="ct-insert"
                    title={addLabel}
                    aria-label={ar ? `إضافة لون بعد ${code}` : `Add color after ${code}`}
                    onClick={() => insert(i + 1)}
                  >
                    <Icon name="plus" size={20} />
                  </button>
                )}
                <div className="ct-controls">
                  {colors.length > MIN_COLORS && (
                    <button
                      className="ct-remove"
                      title={removeLabel}
                      aria-label={removeLabel + " " + code}
                      onClick={() => remove(i)}
                    >
                      <Icon name="close" size={22} />
                    </button>
                  )}
                  <button
                    className="ct-move"
                    title={ar ? "اسحب أو اضغط لنقل اللون" : "Drag or click to move"}
                    aria-label={titles.move + " " + code}
                    onClick={() => {
                      setActive(i);
                      setPanel("move");
                    }}
                  >
                    <Icon name="grip" size={23} />
                  </button>
                  <button title={titles.edit} aria-label={titles.edit + " " + code} onClick={openEditor}>
                    <Icon name="sliders" size={24} />
                  </button>
                  <button
                    className="ct-copy"
                    title={copyLabel}
                    aria-label={copyLabel + " " + code}
                    onClick={() => copy(code, format)}
                  >
                    <Icon name="copy" size={24} />
                  </button>
                  <button
                    className="ct-lock"
                    title={lockLabel + " (L)"}
                    aria-label={lockLabel + " " + code}
                    aria-pressed={locked[i]}
                    onClick={() => {
                      setActive(i);
                      lock(i);
                    }}
                  >
                    <Icon name={locked[i] ? "lock" : "unlock"} size={24} />
                  </button>
                </div>
                <button
                  className="ct-choose"
                  title={titles.edit}
                  aria-label={titles.edit + " " + code}
                  onClick={openEditor}
                >
                  <bdi dir="ltr">{code}</bdi>
                  <span>{colorName(color, locale)}</span>
                </button>
              </div>
            );
          })}
        </div>
        <div className="ct-dock">
          <div className="ct-history">
            <button title={undoLabel} aria-label={undoLabel} disabled={!history.length} onClick={undo}>
              {undoLabel}
            </button>
            <button title={redoLabel} aria-label={redoLabel} disabled={!future.length} onClick={redo}>
              {redoLabel}
            </button>
          </div>
          <button
            className="ct-primary ct-generate"
            disabled={allLocked}
            onClick={() => regenerate(harmony, true)}
          >
            {ar ? "لوحة جديدة" : "Generate"}
            <kbd>{ar ? "مسافة" : "Space"}</kbd>
          </button>
          <label className="ct-harmony" title={ar ? "تناسق الألوان" : "Color harmony"}>
            <span aria-hidden="true" style={previews[modeOptions.indexOf(harmony)]} />
            <select
              aria-label={ar ? "تناسق الألوان" : "Harmony"}
              disabled={allLocked}
              value={harmony}
              onChange={(e) => regenerate(e.target.value as Mode, false)}
            >
              {modeOptions.map((k, i) => (
                <option key={k} value={k} style={previews[i]}>
                  {labels[i]}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={16} />
          </label>
        </div>
        {allLocked && (
          <p className="ct-note" role="status">
            {ar
              ? "ألغِ تثبيت لون واحد على الأقل لتوليد لوحة جديدة."
              : "Unlock a color to generate a new palette."}
          </p>
        )}
        {panel && (
          <PanelDialog
            ar={ar}
            key={panel}
            panel={panel}
            title={titles[panel]}
            close={() => {
              setPanel(null);
              setDraft(null);
            }}
          >
            {panel === "move" && (
              <>
                <p>
                  {ar ? "اختر مكان اللون الجديد" : "Choose a new position for"} <bdi dir="ltr">{current}</bdi>
                </p>
                <div className="ct-order">
                  {colors.map((c, i) => (
                    <button
                      key={i}
                      style={{ background: c, color: ink(c) }}
                      aria-pressed={active === i}
                      onClick={() => {
                        move(active, i);
                        setPanel(null);
                      }}
                    >
                      {i + 1} {i === active && <Icon name="check" />}
                    </button>
                  ))}
                </div>
              </>
            )}
            {panel === "contrast" && <Contrast format={format} colors={colors} ar={ar} />}
            {panel === "export" && (
              <>
                <div className="ct-strip">
                  {colors.map((c, i) => (
                    <span key={i} style={{ background: c }} />
                  ))}
                </div>
                <div className="ct-formatRow">
                  {ar ? "صيغة الأكواد" : "Color format"}
                  {formatPicker}
                </div>
                <Export
                  format={format}
                  colors={colors}
                  locale={locale}
                  copy={copy}
                  url={url}
                  notify={notify}
                />
              </>
            )}
            {panel === "edit" && (
              <>
                <div className="ct-preview" style={{ background: current, color: ink(current) }}>
                  {colorName(current, locale)}
                </div>
                {colors.length > MIN_COLORS && (
                  <button className="ct-delete" onClick={() => remove(active)}>
                    {removeLabel}
                  </button>
                )}
                <div className="ct-custom">
                  <div className="ct-edit">
                    <label>
                      <span className="ct-current">
                        <i style={{ background: current }} />
                        HEX
                      </span>
                      <input
                        dir="ltr"
                        aria-label="HEX"
                        spellCheck={false}
                        value={draft ?? current}
                        maxLength={7}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => setDraft(e.target.value)}
                        onBlur={commit}
                        aria-invalid={invalid}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            commit();
                          }
                          if (e.key === "Escape") setDraft(null);
                        }}
                      />
                    </label>
                    {invalid && (
                      <p role="alert" className="ct-error">
                        {ar ? "اكتب 3 أو 6 خانات بنظام HEX." : "Enter 3 or 6 HEX digits."}
                      </p>
                    )}
                  </div>
                  {(["h", "C", "L"] as const).map((k, i) => {
                    const max = [360, 0.4, 1][i],
                      step = [1, 0.001, 0.001][i];
                    const stops = Array.from({ length: 13 }, (_, j) => {
                      const o = { ...values, [k]: (max * j) / 12 };
                      return hex(o.L, o.C, o.h);
                    });
                    return (
                      <label key={k}>
                        {(ar ? ["الدرجة", "التشبّع", "الإضاءة"] : ["Hue", "Chroma", "Lightness"])[i]}{" "}
                        <bdi dir="ltr">
                          {i === 0
                            ? Math.round(values.h) + "°"
                            : i === 1
                              ? values.C.toFixed(3)
                              : Math.round(values.L * 100) + "%"}
                        </bdi>
                        <input
                          type="range"
                          dir="ltr"
                          min={0}
                          max={max}
                          step={step}
                          value={values[k]}
                          style={{ backgroundImage: "linear-gradient(to right," + stops.join(",") + ")" }}
                          onPointerDown={() => {
                            sliding.current = false;
                          }}
                          onLostPointerCapture={() => {
                            sliding.current = false;
                          }}
                          onPointerUp={() => {
                            sliding.current = false;
                          }}
                          onBlur={() => {
                            sliding.current = false;
                          }}
                          onKeyDown={() => {
                            sliding.current = false;
                          }}
                          onChange={(e) => {
                            const o = { ...values, [k]: e.target.valueAsNumber };
                            edit(hex(o.L, o.C, o.h), o, !sliding.current);
                            sliding.current = true;
                          }}
                        />
                      </label>
                    );
                  })}
                </div>
                <div className="ct-codes">
                  {COLOR_FORMATS.map((f) => {
                    const value = formatColor(current, f);
                    const label = (ar ? "نسخ " : "Copy ") + value;
                    return (
                      <button key={f} aria-label={label} title={label} onClick={() => copy(value, f)}>
                        <bdi dir="ltr">{value}</bdi>
                        <Icon name="copy" size={18} />
                      </button>
                    );
                  })}
                </div>
                <Shades format={format} color={current} ar={ar} copy={copy} />

                <p>{DESCRIPTIONS[bucketOf(current)][locale]}</p>
                <div className="ct-actions">
                  <button onClick={undo} disabled={!history.length}>
                    {undoLabel}
                  </button>
                  <button
                    className="ct-primary"
                    disabled={invalid}
                    onClick={() => {
                      commit();
                      setPanel(null);
                    }}
                  >
                    {ar ? "تم" : "Done"}
                  </button>
                </div>
              </>
            )}
            {toast}
          </PanelDialog>
        )}
        {!panel && toast}
      </div>
      <div className="ct-end">
        <Button
          locale={locale}
          cta={{
            href: "/start",
            label: ar ? "ابنِ براندك كاملاً في ماركيوس" : "Build your brand in Markyos",
          }}
        />
      </div>
    </>
  );
}

function PanelDialog({
  title,
  panel,
  close,
  children,
  ar,
}: {
  ar: boolean;
  title: string;
  panel: Panel;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className={"ct-dialog ct-" + panel + "Dialog"}
      ref={ref}
      aria-labelledby="ct-panel-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div>
        <header>
          <h2 id="ct-panel-title">{title}</h2>
          <button aria-label={ar ? "إغلاق" : "Close"} onClick={close}>
            <Icon name="close" size={22} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

function Shades({
  color,
  copy,
  ar,
  format,
}: {
  format: ColorFormat;
  color: string;
  copy: Copy;
  ar: boolean;
}) {
  return (
    <div className="ct-shades">
      <h3>
        {ar ? "درجات اللون" : "Color shades"} <bdi dir="ltr">{formatColor(color, format)}</bdi>
      </h3>
      <p>
        {ar
          ? "اضغط على أي درجة لنسخها. علامة الصح تحدد اللون الأصلي."
          : "Select a shade to copy it. The check marks your original."}
      </p>
      <div>
        {shades(color).map((s) => (
          <button
            key={s.step}
            style={{ backgroundColor: s.hex, color: ink(s.hex) }}
            title={formatColor(s.hex, format)}
            aria-label={(ar ? "نسخ " : "Copy ") + s.step + " " + formatColor(s.hex, format)}
            onClick={() => copy(formatColor(s.hex, format), "shade")}
          >
            {s.isBase && <Icon name="check" />}
            {s.step}
          </button>
        ))}
      </div>
    </div>
  );
}

function Contrast({ colors, ar, format }: { format: ColorFormat; colors: string[]; ar: boolean }) {
  const labels = ar
    ? { AAA: "ممتاز لأي نص", AA: "يصلح للنص", LARGE: "للعناوين الكبيرة فقط", FAIL: "لا تكتب به" }
    : {
        AAA: "Excellent for any text",
        AA: "Suitable for text",
        LARGE: "Large text only",
        FAIL: "Avoid for text",
      };
  const pairs = contrastPairs(colors);
  return (
    <section className="ct-contrast">
      <p>
        {ar
          ? "كل أزواج اللوحة مرتّبة من الأعلى تبايناً حسب WCAG. نعرض النتيجة دون تغيير ألوانك."
          : "All color pairs, ranked by WCAG contrast. Checking leaves your colors unchanged."}
      </p>
      <div className="ct-pairs">
        {pairs.map(({ a, b, ratio, grade }, i) => (
          <article key={i}>
            <div className="ct-sample" style={{ color: a, background: b }}>
              <span lang="ar" dir="rtl">
                لكل براند قصّة.
              </span>
              <span lang="en" dir="ltr">
                Every brand has a story.
              </span>
            </div>
            <div>
              <bdi dir="ltr">{ratio.toFixed(2)}:1</bdi>
              <strong>{labels[grade]}</strong>
            </div>
            <div dir="ltr">
              <span>{formatColor(a, format)}</span>
              <span>{formatColor(b, format)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
