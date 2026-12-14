import type { CSSProperties } from "react";

/**
 * Headline whose letters rise into place one by one (CSS only, server-rendered, never hidden).
 * Words stay unbroken; screen readers get the plain text once.
 */
export function Kinetic({
  text,
  className = "",
  delay = 0,
  accent,
  blend,
}: {
  text: string;
  className?: string;
  delay?: number;
  accent?: string[];
  /** Non-accent words invert over photos (see .blend). */
  blend?: boolean;
}) {
  let i = 0;
  const words = text.split(" ");
  return (
    <span className={`kinetic ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, wi) => (
          <span key={wi} className={`inline-block whitespace-nowrap ${accent?.includes(w.replace(/[.,]/g, "")) ? "text-accent" : blend ? "blend" : ""}`}>
            {[...w].map((c) => (
              <span key={i} className="ch" style={{ ["--i" as string]: i++, ["--d" as string]: `${delay}ms` } as CSSProperties}>
                {c}
              </span>
            ))}
            {wi < words.length - 1 && <span className="ch">&nbsp;</span>}
          </span>
        ))}
      </span>
    </span>
  );
}
