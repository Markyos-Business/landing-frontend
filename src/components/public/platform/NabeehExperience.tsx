import Link from "next/link";
import { Button, CaptureFrame } from "@/components/ui";
import { HairlineBentoBlock } from "@/components/public/pages/blocks/HairlineBlocks";
import type { PageBlock } from "@/content/pages/types";
import type { SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import { NabeehHeroChat } from "./NabeehHeroChat";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Section 19 (/platform/nabeeh), v7 + ElevenLabs AI Agent narrative arc:
 * 1. Split Editorial Hero with animated NabeehHeroChat beside the headline
 * 2. Gantryline 2x2 Hairline Bento for Capabilities & Guardrails
 * 3. Feedbarn 01 / 02 / 03 numbered hairline workflow steps (S01, S09, S16)
 * 4. Closing CTA band
 */

type BentoData = Extract<PageBlock, { kind: "hairlineBento" }>;

type StepSplit = {
  title: string;
  body: string;
  captureId: string;
  cta: { label: string; href: string };
};

type NabeehPageCopy = {
  eyebrow: string;
  headline: string;
  highlight: string;
  sub: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  note: string;
  bento: BentoData;
  stepsTitle: string;
  stepsLeadStrong: string;
  stepsLead: string;
  sections: StepSplit[];
  closing: {
    title: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
};

const COPY: Record<Locale, NabeehPageCopy> = {
  ar: {
    eyebrow: "المساعد نبيه · خبير البراند",
    headline: "نبيه، مساعدك الشخصي وخبير البراند",
    highlight: "مساعدك الشخصي",
    sub: "يقرأ استراتيجية البراند وهويته وإجابات عميلك، ثم يجيبك منها ويذكر المصدر. يكتب مسودات واضحة لا تدخل براندك إلا بموافقتك.",
    primaryCta: { label: "جرّب تحليل الموجز", href: "/start?type=studio" },
    secondaryCta: { label: "لفرق الشركات", href: "/start?type=company" },
    note: "تجربة 14 يوماً مجاناً دون بطاقة",
    bento: {
      kind: "hairlineBento",
      title: "مبني على براندك، لا على إجابات عامة",
      leadStrong: "كل إجابة تستند إلى مشروعك الحالي مباشرة.",
      lead: "يقرأ المساعد نبيه ما اعتمده فريقك، ويذكر مصدر كل نقطة، ويبقي القرار النهائي بيدك دائماً.",
      primary: { label: "ربط أدوات الذكاء عبر MCP", href: "/platform/mcp" },
      secondary: { label: "قارن الباقات", href: "/pricing" },
      cells: [
        {
          title: "يقرأ مشروعك من الداخل",
          body: "يعرف إجابات العميل وملاحظات المكالمات والاستراتيجية وقاموس المصطلحات والألوان تلقائياً في كل صفحة.",
          visual: "filter",
          meta: ["الاستراتيجية: حيّة", "الاكتشاف: مرتبط", "مركز البراند"],
        },
        {
          title: "كل اقتراح يذكر مصدره",
          body: "افتح إجابة العميل أو قاعدة النبرة التي بُني عليها الاقتراح، وعدّل الصياغة قبل أن تعتمد كلمة واحدة.",
          visual: "bars",
          meta: ["النبرة", "المصطلحات", "المصدر"],
        },
        {
          title: "ضوابط واضحة والقرار بيدك",
          body: "لا يغيّر شيئاً في البراند من تلقاء نفسه، ولا ينشر، ومحادثاتك الخاصة معه لا تظهر لعميلك أبداً.",
          visual: "toggles",
          meta: ["مسودات فقط حتى الموافقة", "قراءة المرجع عبر MCP"],
        },
        {
          title: "للاستوديو وفريق الشركة",
          body: "يكشف فجوات الموجز قبل التصميم، ويجيب فريق الشركة يومياً من المركز المعتمد بعد الإطلاق.",
          visual: "team",
          meta: ["المساعد نبيه", "استوديوهات وشركات", "مرتبط بالدليل المعتمد"],
        },
      ],
    },
    stepsTitle: "كيف يعمل المساعد نبيه معك خطوة بخطوة",
    stepsLeadStrong: "من أول سؤال للعميل حتى مراجعة النصوص اليومية.",
    stepsLead: "كل اقتراح يعرض مصدره، والقرار النهائي لك دائماً.",
    sections: [
      {
        title: "يلتقط التناقض قبل أن تبدأ التصميم",
        body: "أنت تسأل «كيف نقدّم قهوة فاخرة لطلاب الجامعة؟» والمساعد نبيه يقترح سؤالاً للعميل «كم يتوقع الطالب يدفع مقابل كوب يشتريه كل صباح؟» ابدأ بالسؤال قبل اختيار التصميم.",
        captureId: "S01",
        cta: { label: "جرّب تحليل الموجز", href: "/start?type=studio" },
      },
      {
        title: "شوف من أين جاء الاقتراح",
        body: "افتح إجابة العميل التي استندت إليها المسودة. إذا كان فهم المساعد نبيه ناقصاً، أضف السياق وعدّل الصياغة قبل اعتمادها.",
        captureId: "S09",
        cta: { label: "راجع مسوداتك", href: "/platform/strategy-hub" },
      },
      {
        title: "من قبل التصميم إلى ما بعد التسليم",
        body: "للمستقل والاستوديو، يساعدك نبيه في فهم الموجز وكتابة الدليل. ولفريق الشركة، يجيب من مركز البراند ويساعد في مراجعة النصوص.",
        captureId: "S16",
        cta: { label: "جرّب المساعد نبيه مع براندك", href: "/start" },
      },
    ],
    closing: {
      title: "ابدأ بسؤال ما لقيت له جواب",
      lead: "جرّب المساعد نبيه على مشروع حقيقي لمدة 14 يوماً دون بطاقة.",
      primary: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondary: { label: "أدير براند شركتي", href: "/start?type=company" },
    },
  },
  en: {
    eyebrow: "Nabeeh · AI Brand Assistant",
    headline: "Meet Nabeeh, your AI brand assistant",
    highlight: "AI brand assistant",
    sub: "Reads your brand strategy, visual identity, and client brief, cites every source, and drafts suggestions that never enter your brand without your approval.",
    primaryCta: { label: "Analyze a brief", href: "/start?type=studio" },
    secondaryCta: { label: "For company teams", href: "/start?type=company" },
    note: "14-day free trial, no card required",
    bento: {
      kind: "hairlineBento",
      title: "Built on your brand, never generic guesses",
      leadStrong: "Every answer stays grounded in your live workspace.",
      lead: "Nabeeh reads what your team approved, cites where each point came from, and leaves every decision in your hands.",
      primary: { label: "Connect external AI via MCP", href: "/platform/mcp" },
      secondary: { label: "Compare plans", href: "/pricing" },
      cells: [
        {
          title: "Reads your live workspace",
          body: "Knows your discovery answers, call notes, strategy, glossary, and visual rules automatically on every page.",
          visual: "filter",
          meta: ["strategy: live", "brief: linked", "brand-hub"],
        },
        {
          title: "Every suggestion cites its source",
          body: "Trace any draft back to the exact client answer or brand rule and revise the wording before approving a word.",
          visual: "bars",
          meta: ["Voice", "Glossary", "Source"],
        },
        {
          title: "Strict human-in-the-loop guardrails",
          body: "Never edits your brand automatically, never publishes, and keeps private studio conversations invisible to clients.",
          visual: "toggles",
          meta: ["Drafts only until approved", "Reads your brand via MCP"],
        },
        {
          title: "Built for studios and company teams",
          body: "Flags brief contradictions before design and answers everyday team questions from the approved hub after launch.",
          visual: "team",
          meta: ["Nabeeh", "Studios & Companies", "Linked to live guidelines"],
        },
      ],
    },
    stepsTitle: "How Nabeeh works beside you",
    stepsLeadStrong: "From the first client brief to everyday brand copy.",
    stepsLead: "Every suggestion shows its source, and every decision stays yours.",
    sections: [
      {
        title: "Catch brief contradictions before design",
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
    closing: {
      title: "Start with a question your brief hasn't answered yet",
      lead: "Try Nabeeh on a real brand for 14 days with no card required.",
      primary: { label: "I design for clients", href: "/start?type=studio" },
      secondary: { label: "I manage a company brand", href: "/start?type=company" },
    },
  },
};

function HighlightedHeadline({ text, highlight }: { text: string; highlight: string }) {
  const idx = text.indexOf(highlight);
  if (idx < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="mk-sh-accent">{highlight}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
}

export function NabeehExperience({
  locale,
  chips,
}: {
  locale: Locale;
  chips: SiteCopy["chips"];
}) {
  const copy = COPY[locale];

  return (
    <div className="mk-pricing-v52">
      {/* 1. Split Editorial Hero + Interactive Animated Nabeeh Chat */}
      <section aria-labelledby="nabeeh-hero-title" className="mk-sh-hero">
        <div className="mk-container">
          <NabeehHeroChat locale={locale}>
            <div className="mk-sh-copy mk-seq-load">
              <span className="mk-hl-pill mk-bidi">{copy.eyebrow}</span>
              <h1 id="nabeeh-hero-title" className="mk-sh-title mk-bidi">
                <HighlightedHeadline text={copy.headline} highlight={copy.highlight} />
              </h1>
              <p className="mk-sh-lead mk-page-dir">{copy.sub}</p>
              <div className="mk-sh-actions">
                <Button cta={copy.primaryCta} locale={locale} variant="solid" />
                <Button cta={copy.secondaryCta} locale={locale} variant="outline" />
                <p className="mk-sh-note mk-bidi">{copy.note}</p>
              </div>
            </div>
          </NabeehHeroChat>
        </div>
      </section>

      {/* 2. Capabilities & Guardrails 2x2 Hairline Bento */}
      <HairlineBentoBlock
        block={copy.bento}
        ctx={{ locale, chips }}
        headingId="nabeeh-guardrails-title"
      />

      {/* 3. Feedbarn Numbered 01 / 02 / 03 Hairline Steps */}
      <section aria-labelledby="nabeeh-steps-title" className="mk-hl-section">
        <div className="mk-container">
          <div className="mk-hl-head-center" data-reveal>
            <h2 id="nabeeh-steps-title" className="mk-h2 text-[var(--text)] mk-bidi">
              {copy.stepsTitle}
            </h2>
            <p className="mk-hl-lead mk-page-dir">
              <strong>{copy.stepsLeadStrong}</strong> {copy.stepsLead}
            </p>
          </div>

          <div className="mk-hl-steps">
            {copy.sections.map((section, idx) => {
              const flip = idx % 2 === 1;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={section.captureId}
                  className="mk-hl-step"
                  data-flip={flip || undefined}
                  data-reveal
                >
                  <div className="mk-hl-step-copy">
                    <span className="mk-hl-step-num" dir="ltr" aria-hidden="true">
                      {num}
                    </span>
                    <h3 className="mk-h3 text-[var(--text)] mk-bidi">{section.title}</h3>
                    <p className="mk-page-dir mt-4 text-[length:var(--fs-body)] leading-[1.75] text-[var(--text-muted)]">
                      {section.body}
                    </p>
                    <div className="mk-cta-row mk-cta-row-sm">
                      <Link
                        href={localeHref(locale, section.cta.href)}
                        prefetch={false}
                        className="mk-hs-text-link"
                      >
                        <span className="mk-bidi">{section.cta.label}</span>
                      </Link>
                    </div>
                  </div>
                  <div className="mk-hl-step-media">
                    <CaptureFrame captureId={section.captureId} label={section.title} locale={locale} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Closing CTA Band */}
      <section aria-labelledby="nabeeh-closing-title" className="mk-section mk-cta-band">
        <div className="mk-container">
          <div className="mk-seq flex flex-col items-center text-center" data-reveal>
            <h2 id="nabeeh-closing-title" className="mk-h2 mk-bidi text-[var(--text)]">
              {copy.closing.title}
            </h2>
            <p className="mk-lead mk-page-dir mt-4 max-w-[38rem] text-[var(--text-muted)]">
              {copy.closing.lead}
            </p>
            <div className="mk-cta-row justify-center">
              <Button cta={copy.closing.primary} locale={locale} variant="solid" />
              <Button cta={copy.closing.secondary} locale={locale} variant="outline" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
