"use client";

import { useState } from "react";
import type { RoadmapItem } from "@/content/pages/roadmap";
import type { PageBlock } from "@/content/pages/types";
import { Button, Icon } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./RoadmapBlock.module.css";

const categories = ["new", "improved", "fixed"] as const;
const icons = { new: "magic", improved: "bolt", fixed: "wrench" } as const;
type Category = RoadmapItem["category"];

export function RoadmapBlock({
  block,
  locale,
}: {
  block: Extract<PageBlock, { kind: "roadmap" }>;
  locale: Locale;
}) {
  const ar = locale === "ar";
  const [filter, setFilter] = useState<Category | null>(null);
  const labels = ar
    ? { new: "جديد", improved: "تحسين", fixed: "إصلاح" }
    : { new: "New", improved: "Improved", fixed: "Fixes" };
  const groups = ar
    ? { done: "متاح الآن", current: "نعمل عليه", planned: "لاحقاً" }
    : { done: "Available now", current: "In progress", planned: "Planned" };
  const status = ar
    ? { current: "قيد التطوير", done: "مكتمل", planned: "مخطط له" }
    : { current: "In progress", done: "Completed", planned: "Planned" };
  const disclosure = ar
    ? { current: "تفاصيل التطوير", done: "ما الذي تغيّر؟", planned: "تفاصيل الخطة" }
    : { current: "View details", done: "What changed", planned: "View plan" };
  const items = filter ? block.items.filter((item) => item.category === filter) : block.items;
  const current = items.filter((item) => item.status !== "planned");
  const planned = items.filter((item) => item.status === "planned");
  const total = block.items.length;
  const count = filter
    ? ar
      ? `عرض ${items.length} من ${total}`
      : `Showing ${items.length} of ${total}`
    : ar
      ? `كل التحديثات (${total})`
      : `All ${total} updates`;

  function entry(item: RoadmapItem) {
    return (
      <li className={styles.row} key={item.id}>
        <div className={styles.meta}>
          <span className={styles.group}>{groups[item.status]}</span>
          <div className={styles.tags}>
            <span className={styles.tag}>
              <Icon name={icons[item.category]} size={15} />
              {labels[item.category]}
            </span>
            {groups[item.status] !== status[item.status] && (
              <span className={styles.status} data-status={item.status}>
                {status[item.status]}
              </span>
            )}
          </div>
        </div>
        <div className={styles.body}>
          <h2 className="mk-page-dir">{item.title}</h2>
          <p className="mk-page-dir">{item.summary}</p>
          {item.details.length > 0 && (
            <details>
              <summary>
                {disclosure[item.status]}
                <span className="sr-only"> {item.title}</span>
                <Icon name="plus" size={14} />
              </summary>
              <ul className={styles.details}>
                {item.details.map((text) => (
                  <li key={text} className="mk-page-dir">
                    {text}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </li>
    );
  }

  return (
    <div className={`mk-container ${styles.roadmap}`}>
      <div className={styles.header}>
        <div>
          <h1>{block.title}</h1>
          <p>{block.lead}</p>
        </div>
        <div className={styles.filters}>
          <div className={styles.buttons} role="group" aria-label={ar ? "تصفية حسب النوع" : "Filter by type"}>
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(filter === category ? null : category)}
              >
                <Icon name={icons[category]} size={17} />
                {labels[category]}
                <span>{block.items.filter((item) => item.category === category).length}</span>
              </button>
            ))}
          </div>
          <div className={styles.count}>
            <span role="status">{count}</span>
            {filter && (
              <button type="button" onClick={() => setFilter(null)}>
                {ar ? "عرض الكل" : "Show all"}
              </button>
            )}
          </div>
        </div>
      </div>
      {current.length > 0 && <ul className={styles.list}>{current.map(entry)}</ul>}
      {planned.length > 0 && (
        <>
          <div className={styles.next}>
            <h2>{ar ? "الخطط القادمة" : "Up next"}</h2>
            <p>{block.plannedNote}</p>
          </div>
          <ul className={styles.list}>{planned.map(entry)}</ul>
        </>
      )}
      <div className={styles.feedback}>
        <h2>{ar ? "عندك فكرة تفيد فريقك؟" : "Have an idea for your team?"}</h2>
        <Button locale={locale} cta={block.cta} variant="outline" size="sm" />
      </div>
    </div>
  );
}
