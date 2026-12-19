import { Button, CaptureFrame, Words } from "@/components/ui";
import { NabeehHeroChat } from "./NabeehHeroChat";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Section 19 (/platform/nabeeh), v7 copy.
 * Keeps the interactive animated Nabeeh hero chat at the top, followed by the
 * three capture-paired sections (S01, S09, S16).
 */

type CaptureSplit = {
  title: string;
  body: string;
  captureId: string;
  cta: { label: string; href: string };
};

type NabeehPageCopy = {
  headline: string;
  sub: string;
  primaryCta: { label: string; href: string };
  sections: CaptureSplit[];
};

const COPY: Record<Locale, NabeehPageCopy> = {
  ar: {
    headline: "نبيه يلاحظ ما يفوتك",
    sub: "أنت تسأل «كيف نقدّم قهوة فاخرة لطلاب الجامعة؟» ونبيه يقترح سؤالاً للعميل «كم يتوقع الطالب يدفع مقابل كوب يشتريه كل صباح؟» ابدأ بالسؤال قبل اختيار التصميم.",
    primaryCta: { label: "جرّب تحليل الموجز", href: "/start?type=studio" },
    sections: [
      {
        title: "نبيه يلاحظ ما يفوتك",
        body: "أنت تسأل «كيف نقدّم قهوة فاخرة لطلاب الجامعة؟» ونبيه يقترح سؤالاً للعميل «كم يتوقع الطالب يدفع مقابل كوب يشتريه كل صباح؟» ابدأ بالسؤال قبل اختيار التصميم.",
        captureId: "S01",
        cta: { label: "جرّب تحليل الموجز", href: "/start?type=studio" },
      },
      {
        title: "شوف من أين جاء الاقتراح",
        body: "افتح إجابة العميل التي استندت إليها المسودة. إذا كان فهم نبيه ناقصاً، أضف السياق وعدّل الصياغة قبل اعتمادها.",
        captureId: "S09",
        cta: { label: "راجع مسوداتك", href: "/platform/strategy-hub" },
      },
      {
        title: "من قبل التصميم إلى ما بعد التسليم",
        body: "للمستقل والاستوديو، يساعد نبيه في فهم الموجز وكتابة الدليل. ولفريق الشركة، يجيب من مركز العلامة ويساعد في مراجعة النصوص.",
        captureId: "S16",
        cta: { label: "جرّب نبيه مع علامتك", href: "/start" },
      },
    ],
  },
  en: {
    headline: "Meet Nabeeh, your AI brand assistant",
    sub: "A client wants premium coffee for students. Before you choose a look, Nabeeh suggests asking what a student would spend on a cup every morning. That answer could change the brief.",
    primaryCta: { label: "Analyze a brief", href: "/start?type=studio" },
    sections: [
      {
        title: "Meet Nabeeh, your AI brand assistant",
        body: "A client wants premium coffee for students. Before you choose a look, Nabeeh suggests asking what a student would spend on a cup every morning. That answer could change the brief.",
        captureId: "S01",
        cta: { label: "Analyze a brief", href: "/start?type=studio" },
      },
      {
        title: "Follow the reasoning back to the brief",
        body: "Open the answer behind a suggestion. If the draft misses something you learned on a call, add that context and revise it before approval.",
        captureId: "S09",
        cta: { label: "Review drafts", href: "/platform/strategy-hub" },
      },
      {
        title: "Keep using the strategy after launch",
        body: "Creative teams use Nabeeh to question a brief and draft guidelines. Company teams use the approved hub to answer everyday questions and review copy.",
        captureId: "S16",
        cta: { label: "Try Nabeeh with your brand", href: "/start" },
      },
    ],
  },
};

export function NabeehExperience({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <div className="mk-pricing-v52">
      <section className="mk-p52-hero">
        <div className="mk-aurora mk-aurora-live" aria-hidden="true" />
        <div className="mk-container relative z-[1]">
          <div className="mk-seq-load mx-auto flex max-w-[46rem] flex-col items-center text-center">
            <h1 className="mk-display text-[var(--text)] mk-bidi">
              <Words load>{copy.headline}</Words>
            </h1>
            <p className="mt-5 max-w-[58ch] text-[length:var(--fs-lead)] leading-[1.75] text-[var(--text-muted)] mk-page-dir">
              {copy.sub}
            </p>
            <div className="mk-cta-row justify-center">
              <Button cta={copy.primaryCta} locale={locale} variant="solid" />
            </div>
          </div>

          <div className="mk-load">
            <NabeehHeroChat locale={locale} />
          </div>
        </div>
      </section>

      {copy.sections.map((section, idx) => (
        <section key={section.captureId} className="mk-v7-band" data-reveal>
          <div className="mk-container">
            <div className={`mk-v7-split${idx % 2 === 1 ? " mk-v7-split-flip" : ""}`}>
              <div className="mk-v7-copy">
                <h2 className="mk-h2 text-[var(--text)] mk-bidi">{section.title}</h2>
                <p className="mk-v7-body mk-page-dir">{section.body}</p>
                <div className="mk-cta-row">
                  <Button cta={section.cta} locale={locale} variant="solid" />
                </div>
              </div>
              <div className="mk-v7-media">
                <CaptureFrame captureId={section.captureId} label={section.title} locale={locale} />
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
