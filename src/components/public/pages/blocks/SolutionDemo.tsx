import type { Translate } from "@/content/pages/localize";

import { useId, useState } from "react";
import type { SolutionDemo as Kind } from "@/content/pages/types";
import { Icon } from "@/components/ui";
import { Cup } from "./IdentityControls";
import s from "./SolutionDemo.module.css";

function Name({ english = false }: { english?: boolean }) {
  return (
    <div className={s.mark}>
      <strong>{english ? "Najd" : "مقهى نجد"}</strong>
      <small dir="ltr">NAJD ROASTERY</small>
    </div>
  );
}

function Asset({ index }: { index: number }) {
  const file = ["najd-logo.svg", "najd-print.pdf", "najd-icon.png"][index];
  return (
    <>
      <div className={s.asset} key={file}>
        {index === 0 ? (
          <div className={s.display}>
            <div className={s.screen}>
              <Name />
            </div>
          </div>
        ) : index === 1 ? (
          <div className={s.stationery}>
            <div>
              <Name />
            </div>
          </div>
        ) : (
          <div className={s.appIcon}>{"ن"}</div>
        )}
      </div>
      <div className={s.filename}>
        <Icon name="check" size={16} />
        <bdi dir="ltr">{file}</bdi>
      </div>
    </>
  );
}

function Folder({ t, index }: { t: Translate; index: number }) {
  const files = [
    t("دليل الهوية", "Brand guidelines"),
    t("ملفات الشعار", "Logo files"),
    t("استراتيجية البراند", "Brand strategy"),
  ];
  return (
    <div className={s.folder}>
      <div className={s.sheet} key={index}>
        <small>{files[index]}</small>
        {index === 0 ? (
          <Name />
        ) : index === 1 ? (
          <div className={s.variants}>
            <strong>{"ن"}</strong>
            <strong>{"ن"}</strong>
            <strong>{"ن"}</strong>
          </div>
        ) : (
          <strong>
            {t(
              "قهوة مختصة تواكب إيقاع الرياض.",
              "Specialty coffee at the pace of Riyadh.",
            )}
          </strong>
        )}
      </div>
      <div className={s.pocket}>
        <Icon name="folder" size={22} />
        {t("مقهى نجد", "Najd Roastery")}
      </div>
    </div>
  );
}

function Department({ t, index }: { t: Translate; index: number }) {
  return (
    <div className={s.department} key={index}>
      {index === 0 ? (
        <div className={s.deck}>
          <span>{t("مقهى نجد", "Najd Roastery")}</span>
          <strong>
            {t("ضيافة سعودية", "Saudi hospitality")}
            <br />
            {t("لمكاتبكم.", "for your office.")}
          </strong>
          <small>{t("عرض خدمات الشركات", "Corporate services deck")}</small>
        </div>
      ) : index === 1 ? (
        <div className={s.badge}>
          <strong>{t("انضم لفريق نجد", "Join the Najd team")}</strong>
          <span>{t("باريستا", "Barista")}</span>
          <small>{t("الرياض · دوام كامل", "Riyadh · Full time")}</small>
        </div>
      ) : (
        <div className={s.chat}>
          <small>{t("خدمة العملاء", "Customer service")}</small>
          <p>{t("متى يجهز طلبي؟", "When will my order be ready?")}</p>
          <p>
            {t(
              "قهوتك جاهزة، حيّاك في الفرع!",
              "Your coffee’s ready. See you at the café!",
            )}
          </p>
        </div>
      )}
    </div>
  );
}

function Audience({ t, index }: { t: Translate; index: number }) {
  return (
    <div className={s.ad}>
      <div key={index} className={s.headline}>
        <small>
          {index
            ? t("بعد العمل", "After work")
            : t("قبل الدوام", "Before work")}
        </small>
        <strong>
          {index
            ? t("خذ وقتك، قهوتك معنا.", "Take your time. We’ve got the coffee.")
            : t(
                "قهوتك جاهزة في دقيقتين.",
                "Your coffee’s ready in two minutes.",
              )}
        </strong>
      </div>
      <Cup>
        <Name />
      </Cup>
    </div>
  );
}

function Guidelines({ index }: { index: number }) {
  return (
    <div className={s.browser}>
      <div dir="ltr">
        <Icon name="lock" size={16} />
        najd.coffee
      </div>
      <div key={index} lang={index ? "en" : "ar"} dir={index ? "ltr" : "rtl"}>
        <strong>{index ? "Brand guidelines" : "دليل الهوية"}</strong>
        <Name english={!!index} />
        <small>{index ? "Brand colors" : "ألوان الهوية"}</small>
        <span className={s.palette}>
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

function Alignment({ t, index }: { t: Translate; index: number }) {
  const responses = [
    [
      t("من نخاطب أولًا؟", "Who comes first?"),
      t("الموظفين", "Employees"),
      t("الموظفين", "Employees"),
      t("الموظفين", "Employees"),
    ],
    [
      t("كيف نتكلم؟", "How do we speak?"),
      t("بنبرة رسمية", "Formally"),
      t("بنبرة ودودة", "Warmly"),
      t("بنبرة ودودة", "Warmly"),
    ],
    [
      t("أين نضع أسعارنا؟", "Where do we price our products?"),
      t("فوق المتوسط", "Above average"),
      t("متوسطة", "Average"),
      t("فوق المتوسط", "Above average"),
    ],
  ];

  const [question, ...answers] = responses[index];
  return (
    <div className={s.responses}>
      <strong>{question}</strong>
      {answers.map((answer, i) => (
        <div key={i}>
          <span>
            {
              [
                t("الإدارة", "Leadership"),
                t("التسويق", "Marketing"),
                t("المبيعات", "Sales"),
              ][i]
            }
          </span>
          <b data-different={answers.filter((a) => a === answer).length === 1}>
            {answer}
          </b>
        </div>
      ))}
      <small>
        {index
          ? t("نقطة تحتاج إلى نقاش", "Needs discussion")
          : t("اتفق المسؤولون الثلاثة", "All three leaders agree")}
      </small>
    </div>
  );
}

const illustrations = {
  assets: Asset,
  handoff: Folder,
  departments: Department,
  audience: Audience,
  guidelines: Guidelines,
  alignment: Alignment,
};

export function SolutionDemo({
  kind,
  t,
  locale,
}: {
  kind: Kind;
  t: Translate;
  locale: "ar" | "en";
}) {
  const choices = {
    assets: {
      label: t("وين بتستخدم الشعار؟", "Where will the logo go?"),
      options: [
        t("الموقع", "Website"),
        t("الطباعة", "Print"),
        t("التطبيق", "App"),
      ],
    },
    handoff: {
      label: t("افتح ملف العميل", "Open a client file"),
      options: [
        t("الدليل", "Guide"),
        t("الشعارات", "Logos"),
        t("الاستراتيجية", "Strategy"),
      ],
    },
    departments: {
      label: t("اختر القسم", "Choose a department"),
      options: [
        t("المبيعات", "Sales"),
        t("التوظيف", "Hiring"),
        t("الدعم", "Support"),
      ],
    },
    audience: {
      label: t("لمن تكتب؟", "Who are you writing for?"),
      options: [
        t("سارة صباحًا", "Sarah, morning"),
        t("فيصل مساءً", "Faisal, evening"),
      ],
    },
    guidelines: {
      label: t("لغة الدليل", "Guide language"),
      options: [t("العربية", "Arabic"), "English"],
    },
    alignment: {
      label: t("قارن الإجابات", "Compare answers"),
      options: [
        t("الجمهور", "Audience"),
        t("النبرة", "Tone"),
        t("السعر", "Price"),
      ],
    },
  };

  const [index, setIndex] = useState(
    kind === "guidelines" && locale === "en" ? 1 : 0,
  );
  const id = useId();
  const { label, options } = choices[kind];
  const Illustration = illustrations[kind];
  return (
    <div className={s.demo} data-kind={kind} data-option={index}>
      <div className={s.scene} id={id} aria-live="polite" aria-atomic="true">
        <Illustration t={t} index={index} />
      </div>
      <div className={s.tools}>
        <span>{label}</span>
        <div role="group" aria-label={label}>
          {options.map((title, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === index}
              aria-controls={id}
              onClick={() => setIndex(i)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
