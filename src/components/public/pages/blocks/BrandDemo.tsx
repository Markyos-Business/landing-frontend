"use client";

import { useId, useState } from "react";
import { Icon, NabeehDome } from "@/components/ui";
import type { FeatureDemo, FeatureOverview } from "@/content/pages/types";
import s from "./BrandDemo.module.css";
import { SolutionDemo } from "./SolutionDemo";
import { Cup, Swatches } from "./IdentityControls";

type Sample = FeatureOverview["example"];
const colors = [
  ["حبر نجد", "111318"],
  ["تيراكوتا نجد", "8C4A27"],
  ["رمادي السطح", "EFEFF1"],
];
const questions = [
  [
    "الشعار",
    "أي شعار أرسل للمطبعة؟",
    "استخدم نسخة الشعار المخصّصة للطباعة بصيغة PDF.",
    "مكتبة الأصول",
  ],
  [
    "الألوان",
    "وش لوننا الأساسي؟",
    "حبر نجد هو اللون الأساسي. تيراكوتا نجد هو اللون المساند.",
    "الهوية البصرية",
  ],
  [
    "النبرة",
    "كيف أبلّغ العميل إن طلبه جاهز؟",
    "قل له «طلبك جاهز، نشوفك بعد شوي». نخاطب العميل بكلمات بسيطة وقريبة.",
    "نبرة البراند",
  ],
];

function Mark() {
  return (
    <div className={s.mark}>
      <strong>مقهى نجد</strong>
      <small dir="ltr">NAJD ROASTERY</small>
    </div>
  );
}

function Identity({ kind }: { kind: "identity" | "mockup" | "sync" }) {
  const [choice, setChoice] = useState(1);
  const [view, setView] = useState(0);
  const sync = kind === "sync";
  const mock = kind === "mockup";
  const id = useId();
  return (
    <div className={s.lab} data-ink={choice} data-kind={kind}>
      {sync ? (
        <div className={s.network} id={id}>
          <div className={s.source}>
            <div>
              <Icon name="palette" size={20} />
              الهوية البصرية
            </div>
            <strong aria-live="polite">
              <span>{colors[choice][0]}</span> <bdi dir="ltr">#{colors[choice][1]}</bdi>
            </strong>
          </div>
          <div className={s.branch} key={choice} aria-hidden="true">
            <i />
            <i />
          </div>
          <div className={s.targets}>
            <div>
              <span>موقع الدليل</span>
              <Mark />
            </div>
            <div>
              <span>صفحة الفريق</span>
              <div className={s.files} aria-hidden="true">
                <Icon name="folderOpen" size={23} />{" "}
                <bdi dir="ltr">RGB · CMYK</bdi>
              </div>
              <b>ملفات البراند</b>
            </div>
          </div>
        </div>
      ) : (
        <div
          id={id}
          className={s.table}
          data-view={mock ? view : "both"}
          role="img"
          aria-label={`${mock ? ["كوب", "بطاقة عمل", "لافتة"][view] : "هوية مقهى نجد"} بلون ${colors[choice][0]}`}
        >
          <div className={s.card}>
            <small dir="ltr">RIYADH</small>
            <Mark />
            <i />
          </div>
          <Cup>
            <Mark />
          </Cup>
          {mock && (
            <div className={s.sign}>
              <Mark />
            </div>
          )}
        </div>
      )}
      <div className={s.tools}>
        {mock ? (
          <div role="group" aria-label="نموذج العرض" className={s.options}>
            {["كوب", "بطاقة", "لافتة"].map((name, i) => (
              <button
                key={name}
                type="button"
                aria-controls={id}
                aria-pressed={view === i}
                onClick={() => setView(i)}
              >
                {name}
              </button>
            ))}
          </div>
        ) : (
          <span>{sync ? "غيّر اللون في المصدر" : "جرّب ألوان الهوية"}</span>
        )}
        <Swatches
          label="أثر تغيير اللون"
          id={id}
          choice={choice}
          setChoice={setChoice}
          colors={colors.map(([name]) => name)}
        />
      </div>
    </div>
  );
}

function Message({
  sample,
  kind,
}: {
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
      <div className={s.options} role="group" aria-label="قارن الصياغة">
        {sample.items.map(({ title }, i) => (
          <button
            key={title}
            type="button"
            aria-controls={id}
            aria-pressed={selected === i}
            onClick={() => select(i)}
          >
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}

const stages = [
  "الاكتشاف",
  "الاستراتيجية",
  "التصميم",
  "المراجعة",
  "مسلّم",
  "منشور",
];
const projects = [
  { name: "نخلة للتمور", stage: 0, task: "أرسل استبيان الاكتشاف للعميل." },
  {
    name: "مقهى نجد",
    stage: 1,
    task: "راجع التموضع مع الفريق قبل بدء التصميم.",
  },
  {
    name: "مناحل سدر",
    stage: 3,
    task: "تابع اعتماد العميل للهوية قبل التسليم.",
  },
];

function Projects({ studio }: { studio: boolean }) {
  const [index, select] = useState(1);
  const id = useId();
  const current = projects[index];
  return (
    <div className={s.projects} data-studio={studio}>
      <div role="group" aria-label="اختر مشروعاً" className={s.clients}>
        {projects.map(({ name, stage }, i) => (
          <button
            type="button"
            key={name}
            aria-controls={id}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <span aria-hidden="true">{name[0]}</span>
            <strong>{name}</strong>
            <small>{stages[stage]}</small>
          </button>
        ))}
      </div>
      <div className={s.progress} id={id} aria-live="polite">
        <ol aria-label="مراحل المشروع">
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
          <span>الخطوة التالية</span>
          <strong>{current.task}</strong>
        </div>
      </div>
    </div>
  );
}

function Ask() {
  const [selected, select] = useState(0);
  const id = useId();
  return (
    <div className={s.ask}>
      <div className={s.subject}>
        <Icon name="book" size={21} />
        اسأل براندك <small>مقهى نجد</small>
      </div>
      <div className={s.thread} id={id} aria-live="polite">
        {questions.map(([label, q, a, source], i) => (
          <div key={label} aria-hidden={i !== selected}>
            <p>{q}</p>
            <div>{a}</div>
            <small>المصدر · {source}</small>
          </div>
        ))}
      </div>
      <div className={s.options} role="group" aria-label="جرّب سؤالاً">
        {questions.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-controls={id}
            aria-pressed={selected === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

const tones = [
  ["رسمية", "نفيدكم بأن طلبكم أصبح جاهزاً للاستلام."],
  ["مباشرة", "طلبك جاهز للاستلام من المقهى."],
  ["ودودة", "قهوتك جاهزة، حيّاك!"],
];

function Voice() {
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
          aria-label="جرّب نبرة الرسالة"
          aria-valuetext={tones[level][0]}
          aria-controls={id}
          onChange={(event) => setLevel(Number(event.target.value))}
        />
        <div role="group" aria-label="نبرة الرسالة">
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

const clues = [
  [
    "التجربة",
    "نبي العميل يأخذ قهوته بسرعة.",
    "نبي جلسات هادئة يطوّل فيها.",
    "إذا نجحت تجربة واحدة أولاً، أيّهما تختار؟",
  ],
  [
    "الجمهور",
    "نستهدف طلاب الجامعة.",
    "نسعّر القهوة كمنتج فاخر.",
    "كم يدفع الطالب عادةً مقابل كوب قهوة قبل المحاضرة؟",
  ],
];

function Brief({ interview }: { interview: boolean }) {
  const [topic, setTopic] = useState(0);
  const [, written, call, question] = clues[topic];
  const id = useId();
  return (
    <div className={s.brief} data-interview={interview}>
      <div className={s.options} role="group" aria-label="موضوع التحليل">
        {clues.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-controls={id}
            aria-pressed={i === topic}
            onClick={() => setTopic(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={id} aria-live="polite">
        <div className={s.evidence} key={topic}>
          <div>
            <small>من الاستبيان</small>
            <p>{written}</p>
          </div>
          <div>
            <small>من المكالمة</small>
            <p>{call}</p>
          </div>
          <div>
            <small>
              <NabeehDome size={23} />
              {interview ? "سؤالك في المكالمة" : "سؤال يقترحه المساعد نبيه"}
            </small>
            <p>{question}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandDemo({
  kind,
  sample,
}: {
  kind: FeatureDemo;
  sample?: Sample;
}) {
  if (kind === "ask") return <Ask />;
  if (kind === "voice") return <Voice />;
  if (kind === "brief" || kind === "interview")
    return <Brief interview={kind === "interview"} />;
  if (kind === "projects" || kind === "studio")
    return <Projects studio={kind === "studio"} />;
  if (kind === "identity" || kind === "sync" || kind === "mockup")
    return <Identity kind={kind} />;
  if (kind === "reply" || kind === "language" || kind === "prompt")
    return sample ? <Message sample={sample} kind={kind} /> : null;
  return <SolutionDemo kind={kind} />;
}
