import type { Locale } from "@/lib/i18n/locales";
import type { ReactNode } from "react";
import { Icon, type IconName } from "../primitives";
import s from "./ProductScene.module.css";

// Non-interactive product illustrations shared by the two locales.
type Row = [name: string, detail: string, status?: string];
export type Panel = {
  title: string;
  icon: IconName;
  view?: ReactNode;
  rows?: Row[];
};

function statusTone(label: string) {
  if (
    [
      "معتمد",
      "مكتمل",
      "منشور",
      "متصل",
      "تنزيل",
      "مطابق",
      "Approved",
      "Complete",
      "Published",
      "Connected",
      "Download",
      "Match",
    ].includes(label)
  )
    return "approved";
  if (
    [
      "قيد الإجابة",
      "بانتظار الاعتماد",
      "خارج اللوحة",
      "In progress",
      "Pending approval",
      "Outside palette",
    ].includes(label)
  )
    return "review";
  return "pending";
}

function Rows({ items }: { items: Row[] }) {
  return (
    <span className={s.rows}>
      {items.map(([name, detail, status]) => (
        <span key={name + detail}>
          <span className={s.cell}>
            <bdi>{name}</bdi>
            <bdi>{detail}</bdi>
          </span>
          {status && (
            <span className={s.status} data-state={statusTone(status)}>
              {status}
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

export function Tiles({ items }: { items: Row[] }) {
  return (
    <span className={s.tiles}>
      {items.map(([title, body, tag], i) => (
        <span key={title}>
          {tag && (
            <span className={s.status} data-tone={i}>
              {tag}
            </span>
          )}
          <strong>{title}</strong>
          <span>{body}</span>
        </span>
      ))}
    </span>
  );
}

export function PreviewSurface({
  name,
  locale = "en",
  panel,
  sidebar,
}: {
  name: string;
  locale?: Locale;
  panel: Panel;
  sidebar?: ReactNode;
}) {
  const library = name === "assets-logo-files";
  return (
    <span className={s.scene} data-scene={name} aria-hidden="true">
      <span className={s.window}>
        {sidebar}
        <span className={s.workspace}>
          <span className={s.toolbar}>
            <Icon name={panel.icon} size={19} />
            {panel.title}
            <span className={s.tools}>
              <Icon name="sliders" size={17} />
              <Icon name="grid" size={16} />
            </span>
          </span>
          <span className={s.content}>
            {panel.rows ? <Rows items={panel.rows} /> : panel.view}
          </span>
        </span>
      </span>
      {library && (
        <span className={s.menu}>
          <span>
            <Icon name="copy" size={17} />
            {locale === "ar" ? "نسخ الرابط" : "Copy link"}
          </span>
          <span>
            <Icon name="package" size={17} />
            {locale === "ar" ? "تنزيل الملف" : "Download file"}
          </span>
        </span>
      )}
    </span>
  );
}
