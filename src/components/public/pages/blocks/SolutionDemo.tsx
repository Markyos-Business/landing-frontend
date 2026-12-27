"use client";

import { useId, useState } from "react";
import type { SolutionDemo as Kind } from "@/content/pages/types";
import { Icon } from "@/components/ui";
import { Cup } from "./IdentityControls";
import s from "./SolutionDemo.module.css";

const choices = {
  assets: {
    label: "وين بتستخدم الشعار؟",
    options: ["الموقع", "الطباعة", "التطبيق"],
  },
  handoff: {
    label: "افتح ملف العميل",
    options: ["الدليل", "الشعارات", "الاستراتيجية"],
  },
  departments: {
    label: "اختر القسم",
    options: ["المبيعات", "التوظيف", "الدعم"],
  },
  audience: { label: "لمن تكتب؟", options: ["سارة صباحًا", "فيصل مساءً"] },
  guidelines: { label: "لغة الدليل", options: ["العربية", "English"] },
  alignment: {
    label: "قارن الإجابات",
    options: ["الجمهور", "النبرة", "السعر"],
  },
};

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
          <div className={s.appIcon}>ن</div>
        )}
      </div>
      <div className={s.filename}>
        <Icon name="check" size={16} />
        <bdi dir="ltr">{file}</bdi>
      </div>
    </>
  );
}

function Folder({ index }: { index: number }) {
  const files = ["دليل الهوية", "ملفات الشعار", "استراتيجية البراند"];
  return (
    <div className={s.folder}>
      <div className={s.sheet} key={index}>
        <small>{files[index]}</small>
        {index === 0 ? (
          <Name />
        ) : index === 1 ? (
          <div className={s.variants}>
            <strong>ن</strong>
            <strong>ن</strong>
            <strong>ن</strong>
          </div>
        ) : (
          <strong>قهوة مختصة تواكب إيقاع الرياض.</strong>
        )}
      </div>
      <div className={s.pocket}>
        <Icon name="folder" size={22} />
        مقهى نجد
      </div>
    </div>
  );
}

function Department({ index }: { index: number }) {
  return (
    <div className={s.department} key={index}>
      {index === 0 ? (
        <div className={s.deck}>
          <span>مقهى نجد</span>
          <strong>
            ضيافة سعودية
            <br />
            لمكاتبكم.
          </strong>
          <small>عرض خدمات الشركات</small>
        </div>
      ) : index === 1 ? (
        <div className={s.badge}>
          <strong>انضم لفريق نجد</strong>
          <span>باريستا</span>
          <small>الرياض · دوام كامل</small>
        </div>
      ) : (
        <div className={s.chat}>
          <small>خدمة العملاء</small>
          <p>متى يجهز طلبي؟</p>
          <p>قهوتك جاهزة، حيّاك في الفرع!</p>
        </div>
      )}
    </div>
  );
}

function Audience({ index }: { index: number }) {
  return (
    <div className={s.ad}>
      <div key={index} className={s.headline}>
        <small>{index ? "بعد العمل" : "قبل الدوام"}</small>
        <strong>
          {index ? "خذ وقتك، قهوتك معنا." : "قهوتك جاهزة في دقيقتين."}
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

const responses = [
  ["من نخاطب أولًا؟", "الموظفين", "الموظفين", "الموظفين"],
  ["كيف نتكلم؟", "بنبرة رسمية", "بنبرة ودودة", "بنبرة ودودة"],
  ["أين نضع أسعارنا؟", "فوق المتوسط", "متوسطة", "فوق المتوسط"],
];

function Alignment({ index }: { index: number }) {
  const [question, ...answers] = responses[index];
  return (
    <div className={s.responses}>
      <strong>{question}</strong>
      {answers.map((answer, i) => (
        <div key={i}>
          <span>{["الإدارة", "التسويق", "المبيعات"][i]}</span>
          <b data-different={answers.filter((a) => a === answer).length === 1}>
            {answer}
          </b>
        </div>
      ))}
      <small>{index ? "نقطة تحتاج إلى نقاش" : "اتفق المسؤولون الثلاثة"}</small>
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

export function SolutionDemo({ kind }: { kind: Kind }) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const { label, options } = choices[kind];
  const Illustration = illustrations[kind];
  return (
    <div className={s.demo} data-kind={kind} data-option={index}>
      <div className={s.scene} id={id} aria-live="polite" aria-atomic="true">
        <Illustration index={index} />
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
