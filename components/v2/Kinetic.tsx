import type { CSSProperties } from "react";

/**
 * Headline whose letters rise into place one by one (CSS only, server-rendered, never hidden).
 * Words stay unbroken; "\n" starts a new line; screen readers get the plain text once.
 */
export function Kinetic({
  text,
  className = "",
  delay = 0,
  accent,
}: {
  text: string;
  className?: string;
  delay?: number;
  accent?: string[];
}) {
  let i = 0;
  return (
    <span className={`kinetic ${className}`}>
      <span className="sr-only">{text.replaceAll("\n", " ")}</span>
      <span aria-hidden>
        {text.split("\n").map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((w, wi, words) => (
              <span key={wi} className={`inline-block whitespace-nowrap ${accent?.includes(w.replace(/[.,]/g, "")) ? "text-accent" : ""}`}>
                {[...w].map((c) => (
                  <span key={i} className="ch" style={{ ["--i" as string]: i++, ["--d" as string]: `${delay}ms` } as CSSProperties}>
                    {c}
                  </span>
                ))}
                {wi < words.length - 1 && <span className="ch">&nbsp;</span>}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
