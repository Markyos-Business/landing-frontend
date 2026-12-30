import type { makeScreens } from "@/content/pages/feature-guides/screens";
import type { Locale } from "@/lib/i18n/locales";
import { localize, type Translate } from "@/content/pages/localize";
import { Icon } from "@/components/ui";
import {
  PreviewSurface,
  Tiles,
  type Panel,
} from "@/components/ui/brand/PreviewSurface";
import s from "@/components/ui/brand/ProductScene.module.css";

function Logos({
  t,
  kit = false,
  identity = false,
}: {
  t: Translate;
  kit?: boolean;
  identity?: boolean;
}) {
  const files = identity
    ? [
        t("الشعار العربي", "Arabic logo"),
        t("الشعار اللاتيني", "Latin logo"),
        t("الرمز المشترك", "Shared symbol"),
      ]
    : kit
      ? [
          t("الشعار الرئيسي", "Primary logo"),
          t("الشعار المعكوس", "Reversed logo"),
          t("الرمز", "Symbol"),
        ]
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

function projectPhases(t: Translate) {
  return [
    {
      label: t("الاكتشاف", "Discovery"),
      project: t("نخلة للتمور", "Nakhla Dates"),
      detail: t("مسودة", "Draft"),
      progress: 0,
    },
    {
      label: t("الاستراتيجية", "Strategy"),
      project: t("مقهى نجد", "Najd Roastery"),
      detail: t("٢ من ٥", "2 of 5"),
      progress: 40,
    },
    {
      label: t("التصميم", "Design"),
      project: t("بيت السدو", "Sadu House"),
      detail: t("٣ من ٥", "3 of 5"),
      progress: 60,
    },
    {
      label: t("المراجعة", "Review"),
      project: t("مناحل سدر", "Sidr Honey"),
      detail: t("بانتظار العميل", "Awaiting client"),
      progress: 80,
    },
    { label: t("التسليم", "Handoff"), project: "", detail: "", progress: 0 },
    {
      label: t("منشور", "Published"),
      project: t("مدار اللوجستية", "Madar Logistics"),
      detail: t("٥ من ٥", "5 of 5"),
      progress: 100,
    },
  ];
}

function Board({ t }: { t: Translate }) {
  const phases = projectPhases(t);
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

function Report({ t }: { t: Translate }) {
  return (
    <span className={s.report}>
      <span className={s.score}>
        <bdi>78%</bdi>
      </span>
      <span>
        <strong>{t("توافق القيادة", "Leadership alignment")}</strong>
        {[
          t("نقاط اتفاق", "Agreements"),
          t("نقاط خلاف", "Differences"),
          t("أسئلة بلا إجابة", "Unanswered"),
        ].map((name, i) => (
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

function DocumentPage({ t, cover = false }: { t: Translate; cover?: boolean }) {
  return (
    <span className={s.document}>
      {cover ? (
        <span className={s.cover}>
          <strong lang="ar">مقهى نجد</strong>
          <bdi>NAJD ROASTERY</bdi>
        </span>
      ) : (
        <strong>
          {t(
            "قهوة سعودية مختصة تجمع بين وضوح النكهة وسرعة الخدمة.",
            "Saudi specialty coffee with distinct flavor and fast service.",
          )}
        </strong>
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

function Access({ t, invite = false }: { t: Translate; invite?: boolean }) {
  return (
    <span className={s.access}>
      <Icon name={invite ? "users" : "lock"} size={24} />
      <strong>
        {invite
          ? t("دعوة عضو للفريق", "Invite a teammate")
          : t("دليل هوية مقهى نجد محمي", "Najd Roastery’s guide is protected")}
      </strong>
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
      <span className={s.action}>
        {invite
          ? t("إرسال الدعوة", "Send invite")
          : t("فتح الدليل", "Open guide")}
      </span>
    </span>
  );
}

function Steps({ t }: { t: Translate }) {
  return (
    <span className={s.steps}>
      {[
        t("الاكتشاف", "Discovery"),
        t("التحليل", "Analysis"),
        t("الاستراتيجية", "Strategy"),
        t("الدليل", "Guide"),
        t("الهوية", "Identity"),
        t("المراجعة", "Review"),
        t("النشر", "Publish"),
        t("التسليم", "Handoff"),
      ].map((name, i) => (
        <span key={name}>
          <span>{i < 2 ? <Icon name="check" size={15} /> : i + 1}</span>
          {name}
        </span>
      ))}
    </span>
  );
}

function makePanels(t: Translate): Record<string, Panel> {
  return {
    "assets-logo-files": {
      title: t("ملفات الشعار", "Logo files"),
      icon: "folderOpen",
      view: <Logos t={t} />,
    },
    "identity-logo-slots": {
      title: t("نسخ الشعار المعتمدة", "Approved logo versions"),
      icon: "shapes",
      view: <Logos t={t} identity />,
    },
    "kit-logos": {
      title: t("تحميل الشعارات", "Download logos"),
      icon: "package",
      view: <Logos t={t} kit />,
    },
    "assets-list": {
      title: t("كل الملفات", "All files"),
      icon: "folder",
      rows: [
        ["01_najd-logo-ar.svg", "42 KB", t("معتمد", "Approved")],
        ["02_najd-logo-dark.svg", "38 KB", t("معتمد", "Approved")],
        ["IBM Plex Sans Arabic", "1.8 MB", t("معتمد", "Approved")],
        ["Najd Brand Guidelines", "4.2 MB", t("معتمد", "Approved")],
      ],
    },
    "kit-fonts-tokens": {
      title: t("حزمة البراند", "Brand kit"),
      icon: "package",
      rows: [
        ["IBM Plex Sans Arabic", "OTF", t("تنزيل", "Download")],
        ["IBM Plex Mono", "OTF", t("تنزيل", "Download")],
        [
          t("رموز الألوان", "Color tokens"),
          "CSS · JSON",
          t("تنزيل", "Download"),
        ],
        [t("دليل الهوية", "Brand guidelines"), "PDF", t("تنزيل", "Download")],
      ],
    },
    "team-members": {
      title: t("أعضاء البراند", "Brand members"),
      icon: "users",
      rows: [
        [t("نورة السبيعي", "Noura Alsubaie"), t("مالك", "Owner")],
        [t("سعد القحطاني", "Saad Alqahtani"), t("محرر", "Editor")],
        [t("ريم الشهري", "Reem Alshehri"), t("عميل", "Client")],
        [t("طارق الماجد", "Tariq Almajed"), t("مشاهد", "Viewer")],
      ],
    },
    "team-invite": {
      title: t("أعضاء الفريق", "Team members"),
      icon: "users",
      view: <Access t={t} invite />,
    },
    "team-approvals": {
      title: t("قائمة الاعتماد", "Approval queue"),
      icon: "check",
      rows: [
        [
          t("نظام المساحات والوضوح", "Spacing and legibility"),
          t("نسخة جديدة", "New version"),
          t("بانتظار الاعتماد", "Pending approval"),
        ],
        [
          t("التموضع والشخصية", "Positioning and personality"),
          t("النسخة الأخيرة", "Latest version"),
          t("معتمد", "Approved"),
        ],
      ],
    },
    "departments-cards": {
      title: t("صفحات الأقسام", "Department pages"),
      icon: "building",
      view: (
        <Tiles
          items={[
            [
              t("التسويق والمحتوى", "Marketing and content"),
              t("النبرة والقوالب والألوان", "Voice, templates and colors"),
              t("٦ أقسام", "6 sections"),
            ],
            [
              t("الموارد البشرية", "Human resources"),
              t(
                "بطاقة العمل وقوالب التوظيف",
                "Business card and hiring templates",
              ),
              t("٤ أقسام", "4 sections"),
            ],
            [
              t("خدمة العملاء", "Customer service"),
              t(
                "الردود المعتمدة وفاحص النصوص",
                "Approved replies and copy checker",
              ),
              t("٣ أقسام", "3 sections"),
            ],
          ]}
        />
      ),
    },
    "project-board": {
      title: t("لوحة المشاريع", "Project board"),
      icon: "grid",
      view: <Board t={t} />,
    },
    "project-eight-steps": {
      title: t("مراحل المشروع", "Project stages"),
      icon: "layers",
      view: <Steps t={t} />,
    },
    "project-brand-summary": {
      title: t("ملامح البراند", "Brand profile"),
      icon: "layers",
      view: <DocumentPage t={t} />,
    },
    "discovery-templates": {
      title: t("قوالب الاستبيان", "Questionnaire templates"),
      icon: "form",
      view: (
        <Tiles
          items={[
            [
              t("براند جديد", "New brand"),
              t("٣٣ سؤالاً", "33 questions"),
              t("٢٥ دقيقة", "25 min"),
            ],
            [
              t("إعادة بناء هوية", "Rebrand"),
              t("٢٣ سؤالاً", "23 questions"),
              t("٢٠ دقيقة", "20 min"),
            ],
            [
              t("براند فرعي", "Subbrand"),
              t("١٣ سؤالاً", "13 questions"),
              t("١٢ دقيقة", "12 min"),
            ],
          ]}
        />
      ),
    },
    "discovery-status-table": {
      title: t("الاستبيانات", "Questionnaires"),
      icon: "form",
      rows: [
        [t("مقهى نجد", "Najd Roastery"), "33 / 33", t("مكتمل", "Complete")],
        [
          t("إعادة بناء الهوية", "Rebranding"),
          "14 / 23",
          t("قيد الإجابة", "In progress"),
        ],
        [t("خط إنتاج", "Product line"), "0 / 13", t("أُرسل", "Sent")],
      ],
    },
    "discovery-question-editor": {
      title: t("أساسيات المشروع", "Project basics"),
      icon: "form",
      rows: [
        ["ما قصة تأسيس مقهى نجد؟", "What is the story behind Najd Roastery?"],
        ["ما المشكلة التي يحلها المقهى؟", "What problem does the café solve?"],
        ["ما القيم التي تؤمن بها؟", "What values do you believe in?"],
      ],
    },
    "discovery-call-notes": {
      title: t("ملاحظات المكالمات", "Call notes"),
      icon: "phone",
      rows: [
        [
          t("مكالمة تأسيس المشروع", "Project kickoff"),
          t("خدمة سريعة قبل الدوام", "Fast service before work"),
          t("١٤٢٠ كلمة", "1,420 words"),
        ],
        [
          t(
            "مراجعة تجربة الضيافة والتغليف",
            "Hospitality and packaging review",
          ),
          t(
            "أكواب ورقية بدرجات التراب والرمل",
            "Paper cups in earthy sand tones",
          ),
          t("٢٤٢٠ كلمة", "2,420 words"),
        ],
      ],
    },
    "discovery-analysis-results": {
      title: t("نتائج التحليل", "Analysis results"),
      icon: "magic",
      view: (
        <Tiles
          items={[
            [
              t("السرعة مقابل الجلوس", "Speed or seating"),
              t(
                "إجابتان مختلفتان عن وقت الزيارة",
                "Two different answers about visit times",
              ),
              t("تعارض محتمل", "Possible conflict"),
            ],
            [
              t("تسعير المنتجات الجانبية", "Side item pricing"),
              t(
                "لم يُحدّد سعر الحلويات والمخبوزات",
                "No prices for desserts or pastries",
              ),
              t("فجوة بيانات", "Data gap"),
            ],
            [
              t("الضيافة النجدية", "Najdi hospitality"),
              t("تجربة سعودية معاصرة", "Modern Saudi experience"),
              t("توجه مقترح", "Suggested direction"),
            ],
          ]}
        />
      ),
    },
    "analysis-contradiction": {
      title: t("السرعة مقابل الجلوس الطويل", "Fast service or longer visits"),
      icon: "scan",
      view: (
        <Tiles
          items={[
            [
              t("الاستبيان", "Questionnaire"),
              t("خدمة سريعة قبل الدوام.", "Fast service before work."),
            ],
            [
              t("المكالمة", "Call"),
              t("جلسات مسائية هادئة.", "Quiet evening seating."),
            ],
          ]}
        />
      ),
    },
    "strategy-purpose": {
      title: t("غرض البراند", "Brand purpose"),
      icon: "bullseye",
      view: (
        <Editor
          text={t(
            "تقديم قهوة مختصة محمّصة محلياً بضيافة نجدية سريعة ودافئة تواكب إيقاع الرياض اليومي.",
            "Locally roasted specialty coffee with warm, quick Najdi hospitality at the pace of everyday Riyadh.",
          )}
          action={t("معتمد", "Approved")}
        />
      ),
    },
    "strategy-personas": {
      title: t("شخصيات الجمهور", "Audience personas"),
      icon: "users",
      view: (
        <Tiles
          items={[
            [
              t("سارة، ٢٩ سنة", "Sarah, 29"),
              t(
                "قهوة سريعة في طريقها إلى العمل.",
                "Quick coffee on her way to work.",
              ),
              t("شريحة صباحية", "Mornings"),
            ],
            [
              t("فيصل، ٣٤ سنة", "Faisal, 34"),
              t(
                "جلسة هادئة للعمل في المساء.",
                "A quiet place to work in the evening.",
              ),
              t("شريحة مسائية", "Evenings"),
            ],
          ]}
        />
      ),
    },
    "strategy-options": {
      title: t("خيارات التموضع", "Positioning options"),
      icon: "bullseye",
      view: (
        <Tiles
          items={[
            [
              t("مقهى الحي السريع", "Quick neighborhood café"),
              t(
                "قهوة مختصة وخدمة سريعة قبل الدوام.",
                "Specialty coffee and quick service before work.",
              ),
              t("معتمد", "Approved"),
            ],
            [
              t("محمصة نجدية معاصرة", "Modern Najdi roastery"),
              t(
                "تجربة هادئة لمحبي القهوة.",
                "A quiet space for coffee lovers.",
              ),
              t("بديل", "Alternative"),
            ],
          ]}
        />
      ),
    },
    "strategy-read-mode": {
      title: t("استراتيجية مقهى نجد", "Najd Roastery strategy"),
      icon: "book",
      rows: [
        [
          t("الغرض", "Purpose"),
          t(
            "قهوة محلية تواكب إيقاع الرياض.",
            "Local coffee at the pace of Riyadh.",
          ),
        ],
        [
          t("التموضع", "Positioning"),
          t("مقهى الحي السريع.", "A quick neighborhood café."),
        ],
        [
          t("الجمهور", "Audience"),
          t("الموظفون في طريقهم للعمل.", "Commuters on their way to work."),
        ],
      ],
    },
    "guide-password": {
      title: t("حماية الدليل", "Guide protection"),
      icon: "lock",
      view: <Access t={t} />,
    },
    "guide-visitor-view": {
      title: t("دليل هوية مقهى نجد", "Najd Roastery guidelines"),
      icon: "book",
      view: <DocumentPage t={t} cover />,
    },
    "guide-editor-canvas": {
      title: t("محرر الدليل", "Guide editor"),
      icon: "penSquare",
      view: <DocumentPage t={t} cover />,
    },
    "guide-style-cards": {
      title: t("الشعار والألوان", "Logo and colors"),
      icon: "layers",
      view: <DocumentPage t={t} cover />,
    },
    "identity-colors": {
      title: t("لوحة الألوان", "Color palette"),
      icon: "palette",
      view: <Swatches />,
    },
    "identity-type-lab": {
      title: t("مختبر الخطوط", "Type lab"),
      icon: "font",
      view: (
        <span className={s.typeLab}>
          <bdi>IBM Plex Sans Arabic</bdi>
          <strong>{"قهوتك جاهزة في دقيقتين."}</strong>
          <bdi>Freshly roasted in Riyadh.</bdi>
        </span>
      ),
    },
    "identity-color-check": {
      title: t("فحص ألوان التصميم", "Design color check"),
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
                {i === 2
                  ? t("خارج اللوحة", "Outside palette")
                  : t("مطابق", "Match")}
              </span>
            </span>
          ))}
        </span>
      ),
    },
    "handoff-client-notes": {
      title: t("ملاحظات العميل", "Client feedback"),
      icon: "comments",
      rows: [
        [
          t("ريم الشهري", "Reem Alshehri"),
          t(
            "هل نجرّب درجة أدفأ قليلاً لخلفية لوحة المتجر؟",
            "Could we try a warmer background on the storefront sign?",
          ),
        ],
        [
          t("ريم الشهري", "Reem Alshehri"),
          t(
            "صياغة القيم الأساسية واضحة جداً وتعبّر عن هويتنا.",
            "The core values are clear and feel like us.",
          ),
        ],
      ],
    },
    "handoff-version-history": {
      title: t("سجل الإصدارات", "Version history"),
      icon: "history",
      rows: [
        [
          t("النسخة النهائية", "Final version"),
          "v2.4",
          t("منشور", "Published"),
        ],
        [
          t("تعديل لوحة الألوان", "Palette update"),
          "v2.3",
          t("محفوظ", "Saved"),
        ],
        [t("مراجعة الشعار", "Logo review"), "v2.0", t("محفوظ", "Saved")],
      ],
    },
    "leadership-report": {
      title: t("تقرير التوافق", "Alignment report"),
      icon: "chartLine",
      view: <Report t={t} />,
    },
    "leadership-links": {
      title: t("روابط القيادة", "Leadership links"),
      icon: "users",
      rows: [
        [t("المدير التنفيذي", "CEO"), "13 / 13", t("مكتمل", "Complete")],
        [
          t("مدير التسويق", "Marketing director"),
          "13 / 13",
          t("مكتمل", "Complete"),
        ],
        [
          t("مدير العمليات", "Operations director"),
          "7 / 13",
          t("قيد الإجابة", "In progress"),
        ],
      ],
    },
    "mcp-connect": {
      title: t("ربط أدوات الذكاء الاصطناعي", "AI connections"),
      icon: "bolt",
      rows: [
        ["ChatGPT", "MCP", t("متصل", "Connected")],
        ["Claude Desktop", "MCP", t("متصل", "Connected")],
      ],
    },
    "nabeeh-draft-review": {
      title: t("مراجعة مسودة التموضع", "Review positioning draft"),
      icon: "magic",
      view: (
        <Tiles
          items={[
            [
              t("النص الحالي", "Current text"),
              t(
                "مقهى محلي يقدم القهوة المختصة.",
                "A local café serving specialty coffee.",
              ),
            ],
            [
              t("مقترح المساعد نبيه", "Nabeeh’s suggestion"),
              t(
                "قهوة محمصة محلياً بضيافة نجدية سريعة.",
                "Locally roasted coffee with fast Najdi hospitality.",
              ),
            ],
          ]}
        />
      ),
    },
    "nabeeh-panel": {
      title: t("المساعد نبيه", "Nabeeh"),
      icon: "magic",
      view: (
        <Editor
          text={t(
            "ما الذي تغيّر بين إجابات العميل والمكالمة الأخيرة؟",
            "What changed between the questionnaire and the latest call?",
          )}
          action={t("اسأل", "Ask")}
        />
      ),
    },
    "tone-check-input": {
      title: t("فحص النبرة", "Tone checker"),
      icon: "penSquare",
      view: (
        <Editor
          text={t(
            "أهلاً بضيوفنا الكرام، لا تفوّتوا عروضنا النارية اليوم!",
            "Dear guests, don’t miss our incredible deals today!",
          )}
          action={t("راجع", "Review")}
        />
      ),
    },
    "tone-check-result": {
      title: t("نتيجة الفحص", "Check results"),
      icon: "scan",
      rows: [
        [
          t("نبرة مبالغ فيها", "Exaggerated tone"),
          t("عروضنا النارية", "Incredible deals"),
          "74 / 100",
        ],
        [
          t("الصياغة البديلة", "Alternative wording"),
          t(
            "مخبوزاتنا الطازجة بانتظاركم.",
            "Fresh pastries are waiting for you.",
          ),
        ],
      ],
    },
    "voice-glossary": {
      title: t("قاموس البراند", "Brand glossary"),
      icon: "book",
      rows: [
        ["ضيوفنا", "Our guests"],
        ["محمّص في الرياض", "Riyadh roasted"],
        ["مقهى نجد", "Najd Café"],
      ],
    },
    "voice-scale-examples": {
      title: t("نبرة الصوت", "Brand voice"),
      icon: "sliders",
      view: (
        <Tiles
          items={[
            [
              t("نقول", "We say"),
              t(
                "قهوتك جاهزة، نشوفك بعد شوي.",
                "Your coffee’s ready. See you soon.",
              ),
              t("ودّية", "Friendly"),
            ],
            [
              t("نتجنّب", "We avoid"),
              t(
                "طلبكم جاهز للاستلام الآن.",
                "Your order is now ready for pickup.",
              ),
              t("رسمية", "Formal"),
            ],
          ]}
        />
      ),
    },
    "arabic-text-check": {
      title: t("تدقيق النص", "Proofreading"),
      icon: "scan",
      rows: [
        [
          t("كلمات تضخيم متكررة", "Repeated superlatives"),
          t("استخدم وصفاً أبسط.", "Use a simpler description."),
        ],
        [
          t("تطويل أو أرقام غير موحّدة", "Stretched letters or mixed numerals"),
          t("وحّد الأرقام في النص.", "Use one numeral style."),
        ],
      ],
    },
    "arabic-bilingual-question": {
      title: t("سؤال باللغتين", "Bilingual question"),
      icon: "languages",
      rows: [
        [t("العربية", "Arabic"), "ما قصة تأسيس مقهى نجد؟"],
        ["English", "What is the story behind Najd Roastery?"],
      ],
    },
    "mockup-business-card": {
      title: t("بطاقة عمل", "Business card"),
      icon: "creditCard",
      view: (
        <span className={s.business}>
          <strong lang="ar">مقهى نجد</strong>
          <bdi>NAJD ROASTERY</bdi>
          <bdi>najd.coffee</bdi>
        </span>
      ),
    },
    "mockup-gallery": {
      title: t("نماذج الهوية", "Identity mockups"),
      icon: "image",
      view: (
        <span className={s.samples}>
          {[
            t("بطاقة عمل", "Business card"),
            t("منشور إنستقرام", "Instagram post"),
            t("كوب قهوة", "Coffee cup"),
            t("لوحة متجر", "Store sign"),
            t("ورق مراسلات", "Letterhead"),
            t("قصة هاتف", "Mobile story"),
          ].map((name) => (
            <span key={name}>
              <strong>{t("نجد", "Najd")}</strong>
              {name}
            </span>
          ))}
        </span>
      ),
    },
  } satisfies Record<keyof ReturnType<typeof makeScreens>, Panel>;
}
const panels = {
  ar: makePanels(localize("ar")),
  en: makePanels(localize("en")),
};

function projectSections(t: Translate) {
  return [
    ["project", "layers", t("نظرة عامة", "Overview")],
    ["discovery", "form", t("الاكتشاف", "Discovery")],
    ["strategy", "bullseye", t("الاستراتيجية", "Strategy")],
    ["identity", "shapes", t("الهوية البصرية", "Visual identity")],
    ["assets", "folderOpen", t("مكتبة الأصول", "Asset library")],
    ["guide", "book", t("دليل البراند", "Brand guide")],
    ["team", "users", t("الفريق", "Team")],
  ] as const;

}

function Sidebar({ t, name }: { t: Translate; name: string }) {
  const sections = projectSections(t);
  const area = name.split("-")[0];
  return (
    <span className={s.sidebar}>
      <span className={s.project}>
        <span>{"ن"}</span>
        {t("مقهى نجد", "Najd Roastery")}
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

export function ProjectWindow({ name, locale }: { name: string; locale: Locale }) {
  const t = localize(locale);
  const phases = projectPhases(t);
  return (
    <div className={s.projectWindow}>
      <div className={s.projectHeading}>
        <span aria-hidden="true">{t("ن", "N")}</span>{t("مقهى نجد", "Najd Roastery")}
      </div>
      <div className={s.projectBody}>
        <ul>{projectSections(t).map(([id, , label]) => <li key={id}>{label}</li>)}</ul>
        <div>
          <strong>{panels[locale][name].title}</strong>
          {name === "project-board" ? (
            <div className={s.phaseGrid}>
              {phases.filter(phase => phase.project).map(({ label, project, detail, progress }) => (
                <div key={project}>
                  <small>{progress === 100 ? t("التسليم", "Handoff") : label}</small>
                  <div>
                    <strong>{project}</strong>
                    <small>{detail.replace(/[٠-٩]/g, n => String("٠١٢٣٤٥٦٧٨٩".indexOf(n)))}
                      {progress === 100 && (locale === "ar" ? "، " : ", ") + label}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : <DocumentPage t={t} />}
        </div>
      </div>
    </div>
  );
}

export function ProductScene({
  name,
  locale,
}: {
  name: string;
  locale: Locale;
}) {
  const t = localize(locale);
  return (
    <PreviewSurface
      name={name}
      panel={panels[locale][name]}
      locale={locale}
      sidebar={<Sidebar t={t} name={name} />}
    />
  );
}
