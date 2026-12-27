import { PreviewSurface, Tiles, type Panel } from "./PreviewSurface";
import s from "./ProductScene.module.css";

function Marks() {
  return (
    <span className={s.logos}>
      {["Primary", "Monochrome", "Reversed"].map((name) => (
        <span key={name}>
          <span className={s.brand}>
            <strong>Nakhla</strong>
          </span>
          <span className={s.filename}>{name}</span>
        </span>
      ))}
    </span>
  );
}

function Palette() {
  return (
    <span className={s.swatches}>
      {["Palm green", "Terracotta", "Sand"].map((name, i) => (
        <span key={name}>
          <span
            style={{
              backgroundColor: [
                "rgb(34 75 59)",
                "rgb(172 88 46)",
                "rgb(235 225 202)",
              ][i],
            }}
          />
          <bdi>{name}</bdi>
        </span>
      ))}
    </span>
  );
}

function Note({ text, tag }: { text: string; tag: string }) {
  return (
    <span className={s.editor}>
      <span>{text}</span>
      <span>
        <span className={s.status}>{tag}</span>
      </span>
    </span>
  );
}

const scenes: Record<string, Panel> = {
  G1: {
    title: "Brand workspace",
    icon: "layers",
    view: (
      <Tiles
        items={[
          ["Strategy", "Positioning and audience"],
          ["Identity", "Logos and colors"],
          ["Voice", "Tone and glossary"],
        ]}
      />
    ),
  },
  S01: {
    title: "Brief analysis",
    icon: "scan",
    view: (
      <Tiles
        items={[
          ["A quick stop", "Fast coffee on the way to work.", "Form"],
          ["A place to stay", "A quiet table for the evening.", "Call notes"],
        ]}
      />
    ),
  },
  S02: {
    title: "Nakhla",
    icon: "layers",
    view: (
      <span className={s.document}>
        <strong>Coffee that knows its origin.</strong>
        <Palette />
      </span>
    ),
  },
  S03: {
    title: "Reviews and replies",
    icon: "comments",
    view: (
      <Note
        text="Thanks for sharing your experience with us."
        tag="Suggested reply"
      />
    ),
  },
  S04: {
    title: "Brand spaces",
    icon: "grid",
    view: (
      <Tiles
        items={[
          ["Nakhla", "Brand strategy", "In progress"],
          ["Identity", "Logo files", "Approved"],
          ["Guidelines", "Review copy", "Draft"],
        ]}
      />
    ),
  },
  S05: {
    title: "Brand hub",
    icon: "book",
    view: (
      <Tiles
        items={[
          ["Identity", "Official brand files"],
          ["Voice", "Tone and examples"],
          ["Guidelines", "The published guide"],
        ]}
      />
    ),
  },
  S06: {
    title: "Voice check",
    icon: "scan",
    view: (
      <Note
        text="Our latest roast is ready. Stop by for a cup."
        tag="Review tone"
      />
    ),
  },
  S07: { title: "Assets", icon: "folderOpen", view: <Marks /> },
  S08: { title: "The logo", icon: "shapes", view: <Marks /> },
  S09: {
    title: "Positioning",
    icon: "bullseye",
    view: (
      <Note
        text="Specialty coffee rooted in local hospitality."
        tag="Strategy draft"
      />
    ),
  },
  S10: {
    title: "Brief analysis report",
    icon: "magic",
    view: (
      <Note
        text="Which matters more to your first customer, a quick order or a quiet place to sit?"
        tag="Follow up"
      />
    ),
  },
  S11: { title: "Guide editor", icon: "penSquare", view: <Palette /> },
  S12: {
    title: "Brand guidelines",
    icon: "book",
    view: (
      <span className={s.document}>
        <strong>Nakhla</strong>
        <Palette />
      </span>
    ),
  },
  S13: {
    title: "Leadership alignment",
    icon: "users",
    rows: [
      ["Audience", "Agreed"],
      ["Tone of voice", "Review"],
      ["Positioning", "Open question"],
    ],
  },
  S14: {
    title: "Discovery form",
    icon: "form",
    rows: [
      ["01", "What sparked the idea?"],
      ["02", "Who is it for?"],
      ["03", "Why choose you?"],
    ],
  },
  S15: {
    title: "The logo",
    icon: "shapes",
    view: (
      <span className={s.business}>
        <strong>Nakhla</strong>
        <span>Primary logo</span>
      </span>
    ),
  },
  S16: {
    title: "Ask the brand",
    icon: "comments",
    view: (
      <Note
        text="How should we introduce Nakhla to a new partner?"
        tag="Brand strategy"
      />
    ),
  },
  S17: {
    title: "Rewrite",
    icon: "penSquare",
    view: (
      <Tiles
        items={[
          ["Original", "Don’t miss our incredible new coffee!"],
          ["Suggested", "Our new roast is ready to try."],
        ]}
      />
    ),
  },
  S18: {
    title: "Guide visitors",
    icon: "users",
    rows: [
      ["Marketing", "Viewer"],
      ["Sales", "Viewer"],
      ["Support", "Viewer"],
    ],
  },
  S19: {
    title: "Introducing Nakhla",
    icon: "building",
    view: (
      <Note
        text="Brand files, approved phrases and examples for the team."
        tag="Department page"
      />
    ),
  },
  S20: {
    title: "Leadership questions",
    icon: "form",
    view: <Note text="Who should the brand serve first?" tag="Your response" />,
  },
  S21: {
    title: "Brand voice",
    icon: "sliders",
    view: (
      <Tiles
        items={[
          ["We are", "Warm and direct."],
          ["We avoid", "Exaggerated promises."],
        ]}
      />
    ),
  },
  S22: {
    title: "Glossary",
    icon: "book",
    rows: [
      ["Our guests", "ضيوفنا"],
      ["House blend", "خلطة الدار"],
      ["Nakhla", "نخلة"],
    ],
  },
  S23: {
    title: "Strategy overview",
    icon: "layers",
    rows: [
      ["Purpose", "Our reason to exist"],
      ["Audience", "Who we serve"],
      ["Positioning", "What sets us apart"],
    ],
  },
  S24: { title: "Logo library", icon: "folder", view: <Marks /> },
  S25: { title: "Colors", icon: "palette", view: <Palette /> },
  S26: {
    title: "Type lab",
    icon: "font",
    view: (
      <span className={s.typeLab}>
        <strong>قهوة تعرف أصلها</strong>
        <span>Coffee that knows its origin</span>
      </span>
    ),
  },
  S27: {
    title: "Mockup builder",
    icon: "image",
    view: (
      <span className={s.cup}>
        <span>Nakhla</span>
      </span>
    ),
  },
  S28: {
    title: "AI connections",
    icon: "bolt",
    rows: [
      ["MCP", "Read only"],
      ["Brand voice", "Approved"],
      ["Glossary", "Approved"],
    ],
  },
  S29: {
    title: "Nakhla",
    icon: "commentDots",
    view: (
      <Note text="What’s our approved English brand name?" tag="Glossary" />
    ),
  },
};

export function CaptureScene({ captureId }: { captureId: string }) {
  const panel = scenes[captureId];
  return panel ? <PreviewSurface name={captureId} panel={panel} /> : null;
}
