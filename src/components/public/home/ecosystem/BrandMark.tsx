import { NabeehCharacter } from "@/components/ui";

/* Nabeeh at the centre of the ecosystem, lit. */
export function BrandMark({ label }: { label: string }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 2,
      }}
    >
      <NabeehCharacter size={120} mood="attentive" interactive />
      <span className="mk-bidi" style={{ marginBlockStart: 18, fontSize: 22, fontWeight: 500 }}>
        {label}
      </span>
    </div>
  );
}
