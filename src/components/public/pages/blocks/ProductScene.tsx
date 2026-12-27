import type { screens } from "@/content/pages/ar/feature-guides/screens";
import { Icon } from "@/components/ui";
import {
  PreviewSurface,
  Tiles,
  type Panel,
} from "@/components/ui/brand/PreviewSurface";
import s from "@/components/ui/brand/ProductScene.module.css";

function Logos({
  kit = false,
  identity = false,
}: {
  kit?: boolean;
  identity?: boolean;
}) {
  const files = identity
    ? ["الشعار العربي", "الشعار اللاتيني", "الرمز المشترك"]
    : kit
      ? ["الشعار الرئيسي", "الشعار المعكوس", "الرمز"]
      : ["01_najd-logo-ar.svg", "02_najd-logo-dark.svg", "03_najd-icon.png"];
  return (
    <span className={s.logos}>
      {files.map((name, i) => (
        <span key={name}>
          <span className={s.brand}>
            {identity && i === 1 ? (
              <bdi>NAJD ROASTERY</bdi>
            ) : (
              <strong>{i === 2 ? "ن" : "مقهى نجد"}</strong>
            )}
          </span>
          <span className={s.filename}>
            <bdi>{name}</bdi>
            <Icon name={kit ? "package" : "check"} size={15} />
          </span>
          {kit && <bdi>SVG　 PNG　 PDF</bdi>}
        </span>
      ))}
    </span>
  );
}

function Board() {
  const phases = [
    { label: "الاكتشاف", project: "نخلة للتمور", detail: "مسودة", progress: 0 },
    {
      label: "الاستراتيجية",
      project: "مقهى نجد",
      detail: "٢ من ٥",
      progress: 40,
    },
    { label: "التصميم", project: "بيت السدو", detail: "٣ من ٥", progress: 60 },
    {
      label: "المراجعة",
      project: "مناحل سدر",
      detail: "بانتظار العميل",
      progress: 80,
    },
    { label: "التسليم", project: "", detail: "", progress: 0 },
    {
      label: "منشور",
      project: "مدار اللوجستية",
      detail: "٥ من ٥",
      progress: 100,
    },
  ];
  return (
    <span className={s.board}>
      {phases.map(({ label, project, detail, progress }) => (
        <span key={label}>
          <span>{label}</span>
          {project ? (
            <span>
              <b>{project}</b>
              <span className={s.meter}>
                <span style={{ width: progress + "%" }} />
              </span>
              <span className={s.owner}>{detail}</span>
            </span>
          ) : (
            <span className={s.empty}>
              <Icon name="plus" size={18} />
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

function Swatches() {
  return (
    <span className={s.swatches}>
      {["111318", "8C4A27", "EFEFF1", "FFFFFF"].map((value) => (
        <span key={value}>
          <span style={{ backgroundColor: "#" + value }} />
          <bdi>#{value}</bdi>
        </span>
      ))}
    </span>
  );
}

function Report() {
  return (
    <span className={s.report}>
      <span className={s.score}>
        <bdi>78%</bdi>
      </span>
      <span>
        <strong>توافق القيادة</strong>
        {["نقاط اتفاق", "نقاط خلاف", "أسئلة بلا إجابة"].map((name, i) => (
          <span key={name}>
            {name} ({[7, 3, 2][i]})
            <span className={s.meter}>
              <span style={{ width: [70, 30, 20][i] + "%" }} />
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

function DocumentPage({ cover = false }: { cover?: boolean }) {
  return (
    <span className={s.document}>
      {cover ? (
        <span className={s.cover}>
          <strong>مقهى نجد</strong>
          <bdi>NAJD ROASTERY</bdi>
        </span>
      ) : (
        <strong>قهوة سعودية مختصة تجمع بين وضوح النكهة وسرعة الخدمة.</strong>
      )}
      <Swatches />
    </span>
  );
}

function Editor({ text, action }: { text: string; action: string }) {
  return (
    <span className={s.editor}>
      <span>{text}</span>
      <span>
        <Icon name="penSquare" size={18} />
        <span className={s.action}>{action}</span>
      </span>
    </span>
  );
}

function Access({ invite = false }: { invite?: boolean }) {
  return (
    <span className={s.access}>
      <Icon name={invite ? "users" : "lock"} size={24} />
      <strong>{invite ? "دعوة عضو للفريق" : "دليل هوية مقهى نجد محمي"}</strong>
      <span className={s.field}>
        {invite ? (
          <bdi>team@example.com</bdi>
        ) : (
          <span className={s.password}>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
        )}
      </span>
      <span className={s.action}>{invite ? "إرسال الدعوة" : "فتح الدليل"}</span>
    </span>
  );
}

function Steps() {
  return (
    <span className={s.steps}>
      {[
        "الاكتشاف",
        "التحليل",
        "الاستراتيجية",
        "الدليل",
        "الهوية",
        "المراجعة",
        "النشر",
        "التسليم",
      ].map((name, i) => (
        <span key={name}>
          <span>{i < 2 ? <Icon name="check" size={15} /> : i + 1}</span>
          {name}
        </span>
      ))}
    </span>
  );
}

const panels: Record<string, Panel> = {
  "assets-logo-files": {
    title: "ملفات الشعار",
    icon: "folderOpen",
    view: <Logos />,
  },
  "identity-logo-slots": {
    title: "نسخ الشعار المعتمدة",
    icon: "shapes",
    view: <Logos identity />,
  },
  "kit-logos": {
    title: "تحميل الشعارات",
    icon: "package",
    view: <Logos kit />,
  },
  "assets-list": {
    title: "كل الملفات",
    icon: "folder",
    rows: [
      ["01_najd-logo-ar.svg", "42 KB", "معتمد"],
      ["02_najd-logo-dark.svg", "38 KB", "معتمد"],
      ["IBM Plex Sans Arabic", "1.8 MB", "معتمد"],
      ["Najd Brand Guidelines", "4.2 MB", "معتمد"],
    ],
  },
  "kit-fonts-tokens": {
    title: "حزمة البراند",
    icon: "package",
    rows: [
      ["IBM Plex Sans Arabic", "OTF", "تنزيل"],
      ["IBM Plex Mono", "OTF", "تنزيل"],
      ["رموز الألوان", "CSS · JSON", "تنزيل"],
      ["دليل الهوية", "PDF", "تنزيل"],
    ],
  },
  "team-members": {
    title: "أعضاء البراند",
    icon: "users",
    rows: [
      ["نورة السبيعي", "مالك"],
      ["سعد القحطاني", "محرر"],
      ["ريم الشهري", "عميل"],
      ["طارق الماجد", "مشاهد"],
    ],
  },
  "team-invite": {
    title: "أعضاء الفريق",
    icon: "users",
    view: <Access invite />,
  },
  "team-approvals": {
    title: "قائمة الاعتماد",
    icon: "check",
    rows: [
      ["نظام المساحات والوضوح", "نسخة جديدة", "بانتظار الاعتماد"],
      ["التموضع والشخصية", "النسخة الأخيرة", "معتمد"],
    ],
  },
  "departments-cards": {
    title: "صفحات الأقسام",
    icon: "building",
    view: (
      <Tiles
        items={[
          ["التسويق والمحتوى", "النبرة والقوالب والألوان", "٦ أقسام"],
          ["الموارد البشرية", "بطاقة العمل وقوالب التوظيف", "٤ أقسام"],
          ["خدمة العملاء", "الردود المعتمدة وفاحص النصوص", "٣ أقسام"],
        ]}
      />
    ),
  },
  "project-board": { title: "لوحة المشاريع", icon: "grid", view: <Board /> },
  "project-eight-steps": {
    title: "مراحل المشروع",
    icon: "layers",
    view: <Steps />,
  },
  "project-brand-summary": {
    title: "ملامح البراند",
    icon: "layers",
    view: <DocumentPage />,
  },
  "discovery-templates": {
    title: "قوالب الاستبيان",
    icon: "form",
    view: (
      <Tiles
        items={[
          ["براند جديد", "٣٣ سؤالاً", "٢٥ دقيقة"],
          ["إعادة بناء هوية", "٢٣ سؤالاً", "٢٠ دقيقة"],
          ["براند فرعي", "١٣ سؤالاً", "١٢ دقيقة"],
        ]}
      />
    ),
  },
  "discovery-status-table": {
    title: "الاستبيانات",
    icon: "form",
    rows: [
      ["مقهى نجد", "33 / 33", "مكتمل"],
      ["إعادة بناء الهوية", "14 / 23", "قيد الإجابة"],
      ["خط إنتاج", "0 / 13", "أُرسل"],
    ],
  },
  "discovery-question-editor": {
    title: "أساسيات المشروع",
    icon: "form",
    rows: [
      ["ما قصة تأسيس مقهى نجد؟", "What is the story behind Najd Roastery?"],
      ["ما المشكلة التي يحلها المقهى؟", "What problem does the café solve?"],
      ["ما القيم التي تؤمن بها؟", "What values do you believe in?"],
    ],
  },
  "discovery-call-notes": {
    title: "ملاحظات المكالمات",
    icon: "phone",
    rows: [
      ["مكالمة تأسيس المشروع", "خدمة سريعة قبل الدوام", "١٤٢٠ كلمة"],
      [
        "مراجعة تجربة الضيافة والتغليف",
        "أكواب ورقية بدرجات التراب والرمل",
        "٢٤٢٠ كلمة",
      ],
    ],
  },
  "discovery-analysis-results": {
    title: "نتائج التحليل",
    icon: "magic",
    view: (
      <Tiles
        items={[
          [
            "السرعة مقابل الجلوس",
            "إجابتان مختلفتان عن وقت الزيارة",
            "تعارض محتمل",
          ],
          [
            "تسعير المنتجات الجانبية",
            "لم يُحدّد سعر الحلويات والمخبوزات",
            "فجوة بيانات",
          ],
          ["الضيافة النجدية", "تجربة سعودية معاصرة", "توجه مقترح"],
        ]}
      />
    ),
  },
  "analysis-contradiction": {
    title: "السرعة مقابل الجلوس الطويل",
    icon: "scan",
    view: (
      <Tiles
        items={[
          ["الاستبيان", "خدمة سريعة قبل الدوام."],
          ["المكالمة", "جلسات مسائية هادئة."],
        ]}
      />
    ),
  },
  "strategy-purpose": {
    title: "غرض البراند",
    icon: "bullseye",
    view: (
      <Editor
        text="تقديم قهوة مختصة محمّصة محلياً بضيافة نجدية سريعة ودافئة تواكب إيقاع الرياض اليومي."
        action="معتمد"
      />
    ),
  },
  "strategy-personas": {
    title: "شخصيات الجمهور",
    icon: "users",
    view: (
      <Tiles
        items={[
          ["سارة، ٢٩ سنة", "قهوة سريعة في طريقها إلى العمل.", "شريحة صباحية"],
          ["فيصل، ٣٤ سنة", "جلسة هادئة للعمل في المساء.", "شريحة مسائية"],
        ]}
      />
    ),
  },
  "strategy-options": {
    title: "خيارات التموضع",
    icon: "bullseye",
    view: (
      <Tiles
        items={[
          ["مقهى الحي السريع", "قهوة مختصة وخدمة سريعة قبل الدوام.", "معتمد"],
          ["محمصة نجدية معاصرة", "تجربة هادئة لمحبي القهوة.", "بديل"],
        ]}
      />
    ),
  },
  "strategy-read-mode": {
    title: "استراتيجية مقهى نجد",
    icon: "book",
    rows: [
      ["الغرض", "قهوة محلية تواكب إيقاع الرياض."],
      ["التموضع", "مقهى الحي السريع."],
      ["الجمهور", "الموظفون في طريقهم للعمل."],
    ],
  },
  "guide-password": { title: "حماية الدليل", icon: "lock", view: <Access /> },
  "guide-visitor-view": {
    title: "دليل هوية مقهى نجد",
    icon: "book",
    view: <DocumentPage cover />,
  },
  "guide-editor-canvas": {
    title: "محرر الدليل",
    icon: "penSquare",
    view: <DocumentPage cover />,
  },
  "guide-style-cards": {
    title: "الشعار والألوان",
    icon: "layers",
    view: <DocumentPage cover />,
  },
  "identity-colors": {
    title: "لوحة الألوان",
    icon: "palette",
    view: <Swatches />,
  },
  "identity-type-lab": {
    title: "مختبر الخطوط",
    icon: "font",
    view: (
      <span className={s.typeLab}>
        <bdi>IBM Plex Sans Arabic</bdi>
        <strong>قهوتك جاهزة في دقيقتين.</strong>
        <bdi>Freshly roasted in Riyadh.</bdi>
      </span>
    ),
  },
  "identity-color-check": {
    title: "فحص ألوان التصميم",
    icon: "scan",
    view: (
      <span className={s.rows}>
        {["111318", "F7F7F8", "A67C52"].map((value, i) => (
          <span key={value}>
            <span className={s.checkColor}>
              <span style={{ backgroundColor: "#" + value }} />
              <bdi>#{value}</bdi>
            </span>
            <span
              className={s.status}
              data-state={i === 2 ? "review" : "approved"}
            >
              {i === 2 ? "خارج اللوحة" : "مطابق"}
            </span>
          </span>
        ))}
      </span>
    ),
  },
  "handoff-client-notes": {
    title: "ملاحظات العميل",
    icon: "comments",
    rows: [
      ["ريم الشهري", "هل نجرّب درجة أدفأ قليلاً لخلفية لوحة المتجر؟"],
      ["ريم الشهري", "صياغة القيم الأساسية واضحة جداً وتعبّر عن هويتنا."],
    ],
  },
  "handoff-version-history": {
    title: "سجل الإصدارات",
    icon: "history",
    rows: [
      ["النسخة النهائية", "v2.4", "منشور"],
      ["تعديل لوحة الألوان", "v2.3", "محفوظ"],
      ["مراجعة الشعار", "v2.0", "محفوظ"],
    ],
  },
  "leadership-report": {
    title: "تقرير التوافق",
    icon: "chartLine",
    view: <Report />,
  },
  "leadership-links": {
    title: "روابط القيادة",
    icon: "users",
    rows: [
      ["المدير التنفيذي", "13 / 13", "مكتمل"],
      ["مدير التسويق", "13 / 13", "مكتمل"],
      ["مدير العمليات", "7 / 13", "قيد الإجابة"],
    ],
  },
  "mcp-connect": {
    title: "ربط أدوات الذكاء الاصطناعي",
    icon: "bolt",
    rows: [
      ["ChatGPT", "MCP", "متصل"],
      ["Claude Desktop", "MCP", "متصل"],
    ],
  },
  "nabeeh-draft-review": {
    title: "مراجعة مسودة التموضع",
    icon: "magic",
    view: (
      <Tiles
        items={[
          ["النص الحالي", "مقهى محلي يقدم القهوة المختصة."],
          ["مقترح المساعد نبيه", "قهوة محمصة محلياً بضيافة نجدية سريعة."],
        ]}
      />
    ),
  },
  "nabeeh-panel": {
    title: "المساعد نبيه",
    icon: "magic",
    view: (
      <Editor
        text="ما الذي تغيّر بين إجابات العميل والمكالمة الأخيرة؟"
        action="اسأل"
      />
    ),
  },
  "tone-check-input": {
    title: "فحص النبرة",
    icon: "penSquare",
    view: (
      <Editor
        text="أهلاً بضيوفنا الكرام، لا تفوّتوا عروضنا النارية اليوم!"
        action="راجع"
      />
    ),
  },
  "tone-check-result": {
    title: "نتيجة الفحص",
    icon: "scan",
    rows: [
      ["نبرة مبالغ فيها", "عروضنا النارية", "74 / 100"],
      ["الصياغة البديلة", "مخبوزاتنا الطازجة بانتظاركم."],
    ],
  },
  "voice-glossary": {
    title: "قاموس البراند",
    icon: "book",
    rows: [
      ["ضيوفنا", "Our guests"],
      ["محمّص في الرياض", "Riyadh roasted"],
      ["مقهى نجد", "Najd Café"],
    ],
  },
  "voice-scale-examples": {
    title: "نبرة الصوت",
    icon: "sliders",
    view: (
      <Tiles
        items={[
          ["نقول", "قهوتك جاهزة، نشوفك بعد شوي.", "ودّية"],
          ["نتجنّب", "طلبكم جاهز للاستلام الآن.", "رسمية"],
        ]}
      />
    ),
  },
  "arabic-text-check": {
    title: "تدقيق النص",
    icon: "scan",
    rows: [
      ["كلمات تضخيم متكررة", "استخدم وصفاً أبسط."],
      ["تطويل أو أرقام غير موحّدة", "وحّد الأرقام في النص."],
    ],
  },
  "arabic-bilingual-question": {
    title: "سؤال باللغتين",
    icon: "languages",
    rows: [
      ["العربية", "ما قصة تأسيس مقهى نجد؟"],
      ["English", "What is the story behind Najd Roastery?"],
    ],
  },
  "mockup-business-card": {
    title: "بطاقة عمل",
    icon: "creditCard",
    view: (
      <span className={s.business}>
        <strong>مقهى نجد</strong>
        <bdi>NAJD ROASTERY</bdi>
        <bdi>najd.coffee</bdi>
      </span>
    ),
  },
  "mockup-gallery": {
    title: "نماذج الهوية",
    icon: "image",
    view: (
      <span className={s.samples}>
        {[
          "بطاقة عمل",
          "منشور إنستقرام",
          "كوب قهوة",
          "لوحة متجر",
          "ورق مراسلات",
          "قصة هاتف",
        ].map((name) => (
          <span key={name}>
            <strong>نجد</strong>
            {name}
          </span>
        ))}
      </span>
    ),
  },
} satisfies Record<keyof typeof screens, Panel>;

const sections = [
  ["project", "layers", "نظرة عامة"],
  ["discovery", "form", "الاكتشاف"],
  ["strategy", "bullseye", "الاستراتيجية"],
  ["identity", "shapes", "الهوية البصرية"],
  ["assets", "folderOpen", "مكتبة الأصول"],
  ["guide", "book", "دليل البراند"],
  ["team", "users", "الفريق"],
] as const;

function Sidebar({ name }: { name: string }) {
  const area = name.split("-")[0];
  return (
    <span className={s.sidebar}>
      <span className={s.project}>
        <span>ن</span>مقهى نجد
      </span>
      {sections.map(([id, icon, label]) => (
        <span
          key={id}
          data-active={
            area === id ||
            (area === "kit" && id === "assets") ||
            (area === "handoff" && id === "guide") ||
            (area === "departments" && id === "team")
          }
        >
          <Icon name={icon} size={16} />
          {label}
        </span>
      ))}
    </span>
  );
}

export function ProductScene({ name }: { name: string }) {
  return (
    <PreviewSurface
      name={name}
      panel={panels[name]}
      sidebar={<Sidebar name={name} />}
    />
  );
}
