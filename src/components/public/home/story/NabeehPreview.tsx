"use client";

import { useId, useState, type ReactNode } from "react";
import { Button, Icon, NabeehDome } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import css from "./NabeehPreview.module.css";
import { usePreviewMotion } from "./usePreviewMotion";

type Copy = HomeCopy["nabeeh"];
type Exchange = [question: string, answer: string, detail: string];

function conversations(ar: boolean, voice: Copy["voiceCard"]) {
  const examples: Record<string, [Exchange, Exchange]> = {
    "/solutions/discovery": ar ? [
      ["وش ناقص في موجز نخلة؟", "السعر المتوقع للكوب.", "العميل يبغى قهوة فاخرة يشتريها الطالب كل صباح. نعرف الجمهور، لكن ما نعرف كم يقدر يدفع يوميًا."],
      ["وش أسأل العميل؟", "خلّ السؤال عن تجربة حقيقية.", "«آخر مرة اشترى فيها طالب قهوة قبل محاضرته، كم دفع؟ وش اللي خلّاه يختارها؟»"],
    ] : [
      ["What’s missing from Nakhla’s brief?", "The price of a daily cup.", "The client wants premium coffee that students buy every morning. We know who it’s for, but not what they can spend each day."],
      ["What should I ask the client?", "Ask about a real purchase.", "“Think of the last time a student bought coffee before class. What did they pay, and why did they choose it?”"],
    ],
    "/platform/strategy-hub": ar ? [
      ["اشرح الغرض من هذه الصفحة وما لدى هذه العلامة فيها حتى الآن.", "صفحة الاستراتيجية", "هنا توثّق تموضع العلامة ورسائلها وتوجّهها. نخلة ما زالت في مرحلة الاكتشاف، وما اعتُمدت لها استراتيجية حتى الآن."],
      ["اقترح تموضعًا بناءً على الموجز.", "مسودة للمراجعة", "نخلة قهوة مختصّة لطلاب الجامعة، تجمع بين جودة المقهى وسرعة الطلب قبل المحاضرة."],
    ] : [
      ["What’s this page for, and what’s here so far?", "The strategy page", "This is where positioning, messaging and direction live. Nakhla is still in discovery and has no approved strategy yet."],
      ["Draft a positioning statement from the brief.", "Draft for review", "Nakhla brings specialty coffee to university students who want café quality in the few minutes before class."],
    ],
    "/solutions/guideline-sites": ar ? [
      ["أي شعار أحط على الكوب الأخضر؟", "استخدم الشعار الأبيض.", "الدليل يوصي بالنسخة المعكوسة على الخلفيات الداكنة عشان يظل الاسم واضح."],
      ["وش أرسل للمطبعة؟", "شارك قسم الشعارات من الدليل.", "وجّه المطبعة إلى النسخة المعكوسة واطلب عيّنة على لون الكوب قبل اعتماد الكمية."],
    ] : [
      ["Which logo goes on the dark green cup?", "Use the white logo.", "The guide recommends the reversed version on dark backgrounds so the name stays legible."],
      ["What should I send the printer?", "Share the logo section of the guide.", "Point them to the reversed artwork and ask for a proof on the actual cup colour before the full run."],
    ],
    "/platform/mcp": ar ? [
      ["وش تقدر أداة الكتابة تقرأ عن نخلة؟", "المصطلحات والنبرة المعتمدة.", "مثلًا، لما تكتب وصفًا بالإنجليزية، تقدر الأداة ترجع للدليل وتستخدم اسم Nakhla."],
      ["هل تقدر تعدّل الاسم في الدليل؟", "الربط للقراءة فقط.", "تقدر الأداة تقترح تعديلًا في المحادثة. تغيير الاسم المعتمد يتم داخل ماركيوس."],
    ] : [
      ["What can my writing assistant read?", "Approved terms and voice guidelines.", "For example, it can look up the approved English spelling, Nakhla, while drafting a product description."],
      ["Can it change the name in the guide?", "The connection is read-only.", "Your assistant can suggest a change in chat. You update the approved name inside Markyos."],
    ],
    "/solutions/tone-checker": ar ? [
      [voice.title + " " + voice.beforeText, "«قريب» ما تحدد موعد.", "دليل نخلة يوصي باعتذار مباشر وموعد واضح. إذا تأكد التوصيل بكرة، اذكر اليوم في الرد."],
      ["عدّل الرد، التوصيل تأكّد بكرة.", voice.afterText, "بدأنا بالاعتذار وحدّدنا موعد التوصيل. الحين العميل يعرف متى ينتظر طلبه."],
    ] : [
      [voice.title + " " + voice.beforeText, "The delivery date is missing.", "Nakhla’s guide asks for a direct apology and a clear date. If delivery is confirmed for tomorrow, say so."],
      ["Rewrite it. Delivery is confirmed for tomorrow.", voice.afterText, "A short apology acknowledges the delay and the customer knows when to expect the order."],
    ],
    "/solutions/brand-hub": ar ? [
      ["كيف أوصف نخلة لزميل جديد؟", "قهوة مختصّة تناسب يوم الطالب.", "نخاطب طلاب الجامعة بلغة قريبة، ونركّز على جودة القهوة وسهولة طلبها بين المحاضرات."],
      ["عطني مثال لمنشور صباحي.", "محاضرتك بعد شوي؟", "اطلب قهوتك من نخلة وأنت في الطريق، وخذها قبل أول محاضرة."],
    ] : [
      ["How should I describe Nakhla to a new teammate?", "Specialty coffee for student life.", "Speak to university students in everyday language. Focus on good coffee that’s easy to pick up between classes."],
      ["Give me an example morning post.", "Class starts soon?", "Order your Nakhla coffee on the way and pick it up before your first lecture."],
    ],
  };
  return examples;
}

export function NabeehPreview({ copy, locale, children }: { copy: Copy; locale: Locale; children: ReactNode }) {
  const ar = locale === "ar";
  const panel = useId();
  const chat = usePreviewMotion(true);
  const [selected, setSelected] = useState(copy.voiceCard.link.href);
  const [followUp, setFollowUp] = useState(false);
  const active = copy.rows.find(row => row.href === selected) ?? copy.rows[0];
  const thread = conversations(ar, copy.voiceCard)[active.href];
  const [question, answer, detail] = thread[followUp ? 1 : 0];
  function select(href: string) {
    if (href === selected) return;
    setSelected(href);
    setFollowUp(false);
  }

  return (
    <div className={css.layout} data-preview>
      <div>
        {children}
        <div className={css.options} role="group" aria-label={copy.listLabel}>
          {copy.rows.map((row, i) => (
            <button key={row.href} type="button" aria-controls={panel}
              tabIndex={active.href === row.href ? 0 : -1}
              aria-pressed={active.href === row.href}
              onKeyDown={event => {
                const count = copy.rows.length;
                const positions: Record<string, number> = {
                  ArrowDown: i + 1, ArrowUp: i - 1,
                  ArrowRight: i + (ar ? -1 : 1), ArrowLeft: i + (ar ? 1 : -1),
                  Home: 0, End: count - 1,
                };
                const target = positions[event.key];
                if (target === undefined) return;
                event.preventDefault();
                const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
                buttons?.[(target + count) % count].focus();
              }}
              onPointerEnter={event => { if (event.pointerType === "mouse") select(row.href); }}
              onFocus={() => select(row.href)} onClick={() => select(row.href)}>
              <span>{row.name}</span>
              {row.companies && <small>{copy.companiesTag}</small>}
              <Icon name="chevron" size={15} />
            </button>
          ))}
        </div>
      </div>
      <div data-preview-panel className={css.chat} id={panel}>
        <div className={css.header}>
          <NabeehDome size={36} />
          <strong>{ar ? "نبيه" : "Nabeeh"}</strong>
          <span>{ar ? "معاينة تفاعلية" : "Interactive preview"}</span>
          <button type="button" aria-label={ar ? "إعادة المعاينة" : "Reset preview"}
            onClick={() => { setSelected(copy.voiceCard.link.href); setFollowUp(false); }}>
            <Icon name="redo" size={18} />
          </button>
        </div>
        <div ref={chat} className={css.messages} aria-live="polite" aria-atomic="true">
          <div key={question}>
            <p className={css.question}>{question}</p>
            <div className={css.response}>
              <strong>{answer}</strong>
              <p>{detail}</p>
              <small><Icon name="book" size={15} />{active.name}</small>
            </div>
          </div>
        </div>
        <button className={css.prompt} type="button" onClick={() => setFollowUp(!followUp)}>
          <span>{followUp ? (ar ? "ارجع للسؤال الأول" : "Back to the first question") : thread[1][0]}</span>
          <span><Icon name={followUp ? "history" : "arrowUp"} size={18} /></span>
        </button>
        <div className={css.footer}>
          <span>{active.does}</span>
          <Button cta={{ label: ar ? "استكشف الميزة" : "Explore feature", href: active.href }}
            locale={locale} variant="outline" size="sm" />
        </div>
      </div>
    </div>
  );
}
