import { localize } from "@/content/pages/localize";
import type { Locale } from "@/lib/i18n/locales";
import { Tiles, type Panel } from "./PreviewSurface";
import css from "./ProductScene.module.css";

function projects(locale: Locale): [string, string, string][] {
  const t = localize(locale);
  return [
    [
      t("زاروك", "Zarook"),
      t("مراجعة الموجز", "Review brief"),
      t("الاكتشاف", "Discovery"),
    ],
    [
      t("متجر أثاث", "Furniture shop"),
      t("اختيار الخطوط", "Choose fonts"),
      t("الهوية", "Identity"),
    ],
    [
      t("تطبيق مواعيد", "Scheduling app"),
      t("اعتماد الدليل", "Approve guide"),
      t("التسليم", "Handoff"),
    ],
  ];
}

export function ProjectBoard({ locale }: { locale: Locale }) {
  return (
    <figure className={css.projectBoard}>
      <figcaption>{locale === "ar" ? "لوحة المشاريع" : "Project board"}</figcaption>
      {projects(locale).map(([name, task, stage]) => (
        <div key={name}>
          <div><small>{stage}</small><strong>{name}</strong></div>
          <span>{task}</span>
        </div>
      ))}
    </figure>
  );
}

export function capturePanel(id: string, locale: Locale): Panel | undefined {
  const t = localize(locale);
  switch (id) {
    case "S04":
      return {
        title: t("لوحة المشاريع", "Project board"),
        icon: "grid",
        view: <Tiles items={projects(locale)} />,
      };
    case "S05":
      return {
        title: t("مركز البراند", "Brand hub"),
        icon: "book",
        rows: [
          [
            t("الهوية البصرية", "Visual identity"),
            t("ملفات البراند", "Brand files"),
            t("معتمد", "Approved"),
          ],
          [
            t("نبرة البراند", "Brand voice"),
            t("المصطلحات والأمثلة", "Glossary and examples"),
            t("معتمد", "Approved"),
          ],
          [
            t("دليل الهوية", "Brand guidelines"),
            "zarook.markyos.com",
            t("منشور", "Published"),
          ],
        ],
      };
    case "S06":
      return {
        title: t("فحص النبرة", "Tone checker"),
        icon: "scan",
        view: (
          <Tiles
            items={[
              [
                t("قبل التعديل", "Before"),
                t("طلبك بيوصل قريب.", "Your order will arrive soon."),
                t("موعد غير واضح", "Unclear date"),
              ],
              [
                t("بصوت البراند", "In our voice"),
                t(
                  "نعتذر عن التأخير. طلبك يوصلك بكرة.",
                  "Sorry for the delay. Your order will arrive tomorrow.",
                ),
                t("موعد محدد", "Clear date"),
              ],
            ]}
          />
        ),
      };
    case "S16":
      return {
        title: t("اسأل براندك", "Ask your brand"),
        icon: "comments",
        rows: [
          [
            t("السؤال", "Question"),
            t("كيف ننادي العميل؟", "What do we call our customers?"),
          ],
          [t("الإجابة", "Answer"), t("طلاب", "Students")],
          [t("المصدر", "Source"), t("قاموس البراند", "Brand glossary")],
        ],
      };
    case "S18":
      return {
        title: t("الأعضاء والأدوار", "Members and roles"),
        icon: "users",
        rows: [
          [t("نورة السبيعي", "Noura Alsubaie"), t("مالك", "Owner")],
          [t("سعد القحطاني", "Saad Alqahtani"), t("محرّر", "Editor")],
          [t("ريم الشهري", "Reem Alshehri"), t("مشاهد", "Viewer")],
        ],
      };
  }
}
