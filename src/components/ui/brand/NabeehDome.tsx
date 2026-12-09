/*
 * Nabeeh's face: Dome, on the Markyos blue tile (Site Copy v5.1 §1.3, §2.5,
 * Part C Page 2).
 *
 * One version only: a white dome silhouette rising from the bottom edge of the
 * Markyos blue tile, never shown whole. Lives under src/components/ui/brand/
 * alongside Logo.tsx as brand artwork rather than an interface icon.
 */

export function NabeehDome({
  size = 40,
  className = "",
  title,
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`inline-flex shrink-0 items-end justify-center overflow-hidden ${className}`}
      style={{
        inlineSize: size,
        blockSize: size,
        borderRadius: Math.round(size * 0.28),
        background: "var(--accent)",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        {/* Dome silhouette rising from the bottom edge, never shown whole */}
        <path
          d="M6 40V26C6 18.268 12.268 12 20 12C27.732 12 34 18.268 34 26V40H6Z"
          fill="#FFFFFF"
        />
        {/* Two calm, attentive eyes */}
        <circle cx="15.5" cy="25.5" r="2.1" fill="#146EF5" />
        <circle cx="24.5" cy="25.5" r="2.1" fill="#146EF5" />
      </svg>
    </span>
  );
}
