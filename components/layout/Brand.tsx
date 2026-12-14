/* eslint-disable @next/next/no-img-element -- small static SVG logos; next/image adds nothing here */

// RCN North America logo, rebuilt as vectors from the ministry's file
// (brand/source/rcn-na-logo-original.jpg → brand/scripts/build_logo.py → public/brand/*.svg).
// Two lockups: "stacked" (the original: four lines) and "horizontal" (same mark and type on two
// lines, for the site header where four lines would be too small to read).

const LOGO = {
  horizontal: { w: 5635, h: 994.2 },
  stacked: { w: 1638.2, h: 994.2 },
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
        <span style={{ color: accent }} className="font-bold">
          {word}
        </span>
      </span>
    </span>
  );
}
