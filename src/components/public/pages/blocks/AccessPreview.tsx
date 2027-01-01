"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import s from "./AccessPreview.module.css";

const example = {
  ar: {
    title: "فريق زاروك",
    hint: "اختر عضواً لاستعراض صلاحياته",
    members: [
      ["سارة", "مالكة", "تعتمد سارة قرارات البراند وتراجع أدوار الفريق."],
      [
        "فيصل",
        "محرّر",
        "يعدّل فيصل محتوى البراند ويقترح التغييرات على الفريق.",
      ],
      ["ريم", "مشاهدة", "تطّلع ريم على المواد التي شاركتها معها دون تعديلها."],
    ],
    label: "مثال على صلاحيات الفريق",
  },
  en: {
    title: "Zarook team",
    hint: "Choose a member to see their access",
    members: [
      [
        "Sarah",
        "Owner",
        "Sarah approves brand decisions and reviews team roles.",
      ],
      [
        "Faisal",
        "Editor",
        "Faisal edits brand content and proposes changes to the team.",
      ],
      [
        "Reem",
        "Viewer",
        "Reem can view the materials you share with her without editing them.",
      ],
    ],
    label: "Example team permissions",
  },
};

export function AccessPreview({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(2);
  const id = useId();
  const copy = example[locale];
  return (
    <div className={s.stage}>
      <div className={s.panel}>
        <div className={s.heading}>
          <Icon name="users" size={20} />
          {copy.title}
        </div>
        <p>{copy.hint}</p>
        <div role="group" aria-label={copy.label}>
          {copy.members.map(([name, role], index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === active}
              aria-controls={id}
              onClick={() => setActive(index)}
            >
              <span aria-hidden="true">{name[0]}</span>
              <strong>{name}</strong>
              <span>{role}</span>
              <Icon name="check" size={17} />
            </button>
          ))}
        </div>
        <div className={s.access} id={id} aria-live="polite" aria-atomic="true">
          <Icon name="lock" size={17} />
          <span>{copy.members[active][2]}</span>
        </div>
      </div>
    </div>
  );
}
