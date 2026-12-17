/* eslint-disable @next/next/no-img-element -- small static SVG logos; next/image adds nothing here */

// RCN North America logo, rebuilt as vectors from the ministry's files
// (brand/source/ → brand/scripts/build_logo.py → public/brand/*.svg).
// Two lockups: "stacked" (the original: mark | four lines; used in the header, menu and footer)
// and "horizontal" (same mark and type on two lines, for very wide, short spaces).

const LOGO = {
  horizontal: { w: 5703.1, h: 994.2 },
  stacked: { w: 2137.1, h: 993.9 },
};

export function RcnLogo({
  variant = "horizontal",
  tone = "ink",
  className = "h-10",
  priority,
}: {
  variant?: "horizontal" | "stacked";
  /** ink = full colour for light backgrounds; night = reversed (white) for dark ones. */
  tone?: "ink" | "night";
  className?: string;
  priority?: boolean;
}) {
  const { w, h } = LOGO[variant];
  return (
    <img
      src={`/brand/rcn-na-${variant}-${tone === "night" ? "reversed" : "color"}.svg`}
      alt="Remnant Christian Network North America"
      width={w}
      height={h}
      fetchPriority={priority ? "high" : undefined}
      className={`w-auto ${className}`}
    />
  );
}

/** The flame-and-people mark on its own (full colour, or reversed for dark backgrounds). */
export function RcnMark({ tone = "ink", className = "h-12 w-auto" }: { tone?: "ink" | "night"; className?: string }) {
  return <img src={`/brand/rcn-na-mark-${tone === "night" ? "reversed" : "color"}.svg`} alt="" aria-hidden width={379} height={978} className={className} />;
}

/**
 * Branch lockup in the style the branches already use on their own graphics: the RCN mark,
 * then "Remnant / Christian / Network / <Branch>" stacked, branch word in its accent.
 * When a branch sends its own logo file, swap this for that file.
 */
export function BranchLockup({
  word,
  accent,
  tone = "night",
  className = "",
}: {
  word: string;
  accent?: string;
  tone?: "ink" | "night";
  className?: string;
}) {
  const ink = tone === "night" ? "text-on-night" : "text-ink";
  return (
    <span role="img" className={`inline-flex items-center gap-2.5 ${className}`} aria-label={`Remnant Christian Network ${word}`}>
      <RcnMark tone={tone} className="h-[58px] w-auto" />
      <span aria-hidden className={`border-l pl-2.5 text-[12.5px] font-semibold leading-[1.12] ${tone === "night" ? "border-on-night/40" : "border-ink/30"} ${ink}`}>
        Remnant
        <br />
        Christian
        <br />
        Network
        <br />
        <span style={{ color: accent && tone === "night" ? `color-mix(in srgb, ${accent} 55%, white)` : accent }} className="font-bold">
          {word}
        </span>
      </span>
    </span>
  );
}
