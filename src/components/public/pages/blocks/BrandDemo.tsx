"use client";

import { localize, type Translate } from "@/content/pages/localize";
import type { Locale } from "@/lib/i18n/locales";
import { zarookColors, zarookExample } from "@/content/zarook";
import { ZarookLogo } from "@/components/ui/brand/ZarookLogo";
import { useId, useState, type CSSProperties } from "react";
import { Icon, NabeehFace } from "@/components/ui";
import type { FeatureDemo, FeatureOverview } from "@/content/pages/types";
import s from "./BrandDemo.module.css";
import { SolutionDemo } from "./SolutionDemo";
import { choiceKeys, Cup, Swatches } from "./IdentityControls";

type Sample = FeatureOverview["example"];

function Identity({
  t,
  kind,
  locale,
}: {
  t: Translate;
  locale: Locale;
  kind: "identity" | "mockup" | "sync";
}) {
  const [choice, setChoice] = useState(1);
  const [view, setView] = useState(0);
  const color = zarookColors[choice];
  const mark = <ZarookLogo className={s.mark} locale={locale} ground={color.ground} />;
  const sync = kind === "sync";
  const mock = kind === "mockup";
  const id = useId();
  return (
    <div className={s.lab} data-ink={choice} data-kind={kind}
      style={{ "--paint": color.hex } as CSSProperties}>
      {sync ? (
        <div className={s.network} id={id}>
          <div className={s.source}>
            <div>
              <Icon name="palette" size={20} />
              {t("الهوية البصرية", "Visual identity")}
            </div>
            <strong aria-live="polite">
              <span>{color[locale]}</span>{" "}
              <bdi dir="ltr">{color.hex}</bdi>
            </strong>
          </div>
          <div className={s.branch} key={choice} aria-hidden="true">
            <i />
            <i />
          </div>
          <div className={s.targets}>
            <div>
              <span>{t("موقع الدليل", "Guideline site")}</span>
              <span className={s.logoPlate}>{mark}</span>
            </div>
            <div>
              <span>{t("صفحة الفريق", "Team page")}</span>
              <div className={s.files} aria-hidden="true">
                <Icon name="folderOpen" size={23} />{" "}
                <bdi dir="ltr">RGB · CMYK</bdi>
              </div>
              <b>{t("ملفات البراند", "Brand files")}</b>
            </div>
          </div>
        </div>
      ) : (
        <div
          id={id}
          className={s.table}
          data-view={mock ? view : "both"}
          role="img"
          aria-label={`${mock ? [t("كوب", "Cup"), t("بطاقة عمل", "Business card"), t("لافتة", "Sign")][view] : t("هوية زاروك", "Zarook identity")} ${t("بلون", "in")} ${color[locale]}`}
        >
          <div className={s.card}>
            {mark}
            <i />
          </div>
          <Cup>{mark}</Cup>
          {mock && (
            <div className={s.sign}>
              {mark}
            </div>
          )}
        </div>
      )}
      <div className={s.tools}>
        {mock ? (
          <div
            role="group"
            aria-label={t("نموذج العرض", "Mockup")}
            className={s.options}
          >
            {[t("كوب", "Cup"), t("بطاقة", "Card"), t("لافتة", "Sign")].map(
              (name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-controls={id}
                  aria-pressed={view === i}
                  onClick={() => setView(i)}
                >
                  {name}
                </button>
              ),
            )}
          </div>
        ) : (
          <span>
            {sync
              ? t("غيّر اللون في المصدر", "Change the source color")
              : t("جرّب ألوان الهوية", "Try the brand colors")}
          </span>
        )}
        <small className={s.example}>{zarookExample[locale]}</small>
        <Swatches
          label={t("أثر تغيير اللون", "Preview a color")}
          id={id}
          choice={choice}
          setChoice={setChoice}
          locale={locale}
        />
      </div>
    </div>
  );
}

function Message({
  t,
  sample,
  kind,
}: {
  t: Translate;
  sample: Sample;
  kind: "reply" | "language" | "prompt";
}) {
  const [selected, select] = useState(1);
  const id = useId();
  const bilingual = kind === "language";
  return (
    <div className={s.message} data-kind={kind}>
      <div className={s.subject}>
        <Icon
          name={
            bilingual
              ? "languages"
              : kind === "prompt"
                ? "magic"
                : "commentDots"
          }
          size={23}
        />
        <bdi>{sample.title}</bdi>
      </div>
      <div className={s.output} id={id} aria-live="polite">
        {sample.items.map(({ body, title }, i) => (
          <div key={title} aria-hidden={i !== selected} className="mk-page-dir">
            {body}
          </div>
        ))}
      </div>
      <div
        className={s.options}
        role="group"
        aria-label={t("قارن الصياغة", "Compare wording")}
      >
        {sample.items.map(({ title }, i) => (
          <button
            key={title}
            type="button"
            aria-controls={id}
            aria-pressed={selected === i}
            {...choiceKeys(selected === i)}
            onClick={() => select(i)}
          >
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}

function Projects({ t, studio }: { t: Translate; studio: boolean }) {
  const stages = [
    t("الاكتشاف", "Discovery"),
    t("الاستراتيجية", "Strategy"),
    t("التصميم", "Design"),
    t("المراجعة", "Review"),
    t("مسلّم", "Delivered"),
    t("منشور", "Published"),
  ];
  const projects = [
    {
      name: t("متجر تمور", "Date shop"),
      stage: 0,
      task: t(
        "أرسل استبيان الاكتشاف للعميل.",
        "Send the client the discovery questionnaire.",
      ),
    },
    {
      name: t("زاروك", "Zarook"),
      stage: 1,
      task: t(
        "راجع التموضع مع الفريق قبل بدء التصميم.",
        "Review positioning with the team before design starts.",
      ),
    },
    {
      name: t("متجر عسل", "Honey shop"),
      stage: 3,
      task: t(
        "تابع اعتماد العميل للهوية قبل التسليم.",
        "Follow up on client approval before handoff.",
      ),
    },
  ];

  const [index, select] = useState(1);
  const id = useId();
  const current = projects[index];
  return (
    <div className={s.projects} data-studio={studio}>
      <div
        role="group"
        aria-label={t("اختر مشروعاً", "Choose a project")}
        className={s.clients}
      >
        {projects.map(({ name, stage }, i) => (
          <button
            type="button"
            key={name}
            aria-controls={id}
            aria-pressed={index === i}
            {...choiceKeys(index === i)}
            onClick={() => select(i)}
          >
            <span aria-hidden="true">{name[0]}</span>
            <strong>{name}</strong>
            <small>{stages[stage]}</small>
          </button>
        ))}
      </div>
      <div className={s.progress} id={id} aria-live="polite">
        <ol aria-label={t("مراحل المشروع", "Project stages")}>
          {stages.map((label, i) => (
            <li
              key={label}
              data-complete={i < current.stage}
              aria-current={i === current.stage ? "step" : undefined}
            >
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <div key={index}>
          <span>{t("الخطوة التالية", "Next step")}</span>
          <strong>{current.task}</strong>
        </div>
      </div>
    </div>
  );
}

function Ask({ t, locale }: { t: Translate; locale: Locale }) {
  const questions = [
    [
      t("الشعار", "Logo"),
      t("أي شعار أرسل للمطبعة؟", "Which logo do I send to the printer?"),
      t(
        "استخدم نسخة الشعار المخصّصة للطباعة بصيغة PDF.",
        "Use the PDF version prepared for print.",
      ),
      t("مكتبة الأصول", "Asset library"),
    ],
    [
      t("الألوان", "Colors"),
      t("وش لوننا الأساسي؟", "What’s our primary color?"),
      t(
        `«صباح» (${zarookColors[1].hex}) هو اللون الأساسي للعبوات، و«بن» (${zarookColors[0].hex}) للنصوص.`,
        `Morning (${zarookColors[1].hex}) leads on packaging. Coffee (${zarookColors[0].hex}) is for text.`,
      ),
      t("الهوية البصرية", "Visual identity"),
    ],
    [
      t("النبرة", "Tone"),
      t(
        "كيف أبلّغ العميل إن طلبه جاهز؟",
        "How do I tell a customer their order is ready?",
      ),
      t(
        "قل له «طلبك جاهز. خذه من الشباك الثاني.»",
        "Say “Your order is ready. Second window.”",
      ),
      t("نبرة البراند", "Brand voice"),
    ],
  ];

  const [selected, select] = useState(0);
  const id = useId();
  return (
    <div className={s.ask}>
      <div className={s.subject}>
        <Icon name="book" size={21} />
        {t("اسأل براندك", "Ask your brand")}{" "}
        <small>{zarookExample[locale]}</small>
      </div>
      <div className={s.thread} id={id} aria-live="polite">
        {questions.map(([label, q, a, source], i) => (
          <div key={label} aria-hidden={i !== selected}>
            <p>{q}</p>
            <div><NabeehFace locale={locale} size={36} state="listening" label="" />{a}</div>
            <small>
              {t("المصدر ·", "Source ·")} {source}
            </small>
          </div>
        ))}
      </div>
      <div
        className={s.options}
        role="group"
        aria-label={t("جرّب سؤالاً", "Try a question")}
      >
        {questions.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-controls={id}
            aria-pressed={selected === i}
            {...choiceKeys(selected === i)}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Voice({ t }: { t: Translate }) {
  const tones = [
    [
      t("رسمية", "Formal"),
      t(
        "نفيدكم بأن طلبكم أصبح جاهزاً للاستلام.",
        "We are pleased to inform you that your order is ready for pickup.",
      ),
    ],
    [
      t("مباشرة", "Direct"),
      t(
        "طلبك جاهز للاستلام من المقهى.",
        "Your order is ready for pickup at the café.",
      ),
    ],
    [
      t("ودودة", "Friendly"),
      t("قهوتك جاهزة، حيّاك!", "Your coffee’s ready. Come on in!"),
    ],
  ];

  const [level, setLevel] = useState(2);
  const id = useId();
  return (
    <div className={s.voice} data-level={level}>
      <div className={s.orb} aria-hidden="true" />
      <p key={level} id={id} aria-live="polite">
        «{tones[level][1]}»
      </p>
      <div className={s.tuning}>
        <input
          type="range"
          min="0"
          max="2"
          step="1"
          value={level}
          aria-label={t("جرّب نبرة الرسالة", "Try a message tone")}
          aria-valuetext={tones[level][0]}
          aria-controls={id}
          onChange={(event) => setLevel(Number(event.target.value))}
        />
        <div role="group" aria-label={t("نبرة الرسالة", "Message tone")}>
          {tones.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-controls={id}
              aria-pressed={level === i}
              onClick={() => setLevel(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Brief({ t, interview, locale }: { t: Translate; interview: boolean; locale: Locale }) {
  const clues = [
    [
      t("التجربة", "Experience"),
      t(
        "نبي العميل يأخذ قهوته بسرعة.",
        "We want customers to get coffee quickly.",
      ),
      t(
        "نبي جلسات هادئة يطوّل فيها.",
        "We want quiet seating where people linger.",
      ),
      t(
        "إذا نجحت تجربة واحدة أولاً، أيّهما تختار؟",
        "If only one experience worked, which would you choose?",
      ),
    ],
    [
      t("الجمهور", "Audience"),
      t("نستهدف طلاب الجامعة.", "We’re targeting university students."),
      t("نسعّر القهوة كمنتج فاخر.", "We price coffee as a luxury product."),
      t(
        "كم يدفع الطالب عادةً مقابل كوب قهوة قبل المحاضرة؟",
        "What would a student typically pay for coffee before class?",
      ),
    ],
  ];

  const [topic, setTopic] = useState(0);
  const [, written, call, question] = clues[topic];
  const id = useId();
  return (
    <div className={s.brief} data-interview={interview}>
      <div
        className={s.options}
        role="group"
        aria-label={t("موضوع التحليل", "Analysis topic")}
      >
        {clues.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-controls={id}
            aria-pressed={i === topic}
            {...choiceKeys(topic === i)}
            onClick={() => setTopic(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={id} aria-live="polite">
        <div className={s.evidence} key={topic}>
          <div>
            <small>{t("من الاستبيان", "Questionnaire")}</small>
            <p>{written}</p>
          </div>
          <div>
            <small>{t("من المكالمة", "Call notes")}</small>
            <p>{call}</p>
          </div>
          <div>
            <small>
              <NabeehFace locale={locale} state="asking" size={32} label="" />
              {interview
                ? t("سؤالك في المكالمة", "Your question on the call")
                : t("سؤال يقترحه المساعد نبيه", "Nabeeh suggests asking")}
            </small>
            <p>{question}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandDemo({
  locale,
  kind,
  sample,
}: {
  kind: FeatureDemo;
  locale: Locale;
  sample?: Sample;
}) {
  const t = localize(locale);
  if (kind === "ask") return <Ask t={t} locale={locale} />;
  if (kind === "voice") return <Voice t={t} />;
  if (kind === "brief" || kind === "interview")
    return <Brief locale={locale} t={t} interview={kind === "interview"} />;
  if (kind === "projects" || kind === "studio")
    return <Projects t={t} studio={kind === "studio"} />;
  if (kind === "identity" || kind === "sync" || kind === "mockup")
    return <Identity t={t} locale={locale} kind={kind} />;
  if (kind === "reply" || kind === "language" || kind === "prompt")
    return sample ? <Message t={t} sample={sample} kind={kind} /> : null;
  return <SolutionDemo locale={locale} t={t} kind={kind} />;
}
