"use client";

import { useRef } from "react";
import { useProgress } from "./useProgress";

/**
 * A paragraph that lights up word by word as it scrolls through the viewport (reading pace,
 * scroll-scrubbed, runs backwards). One CSS variable per frame drives every word.
 * Words in `accent` turn RCN orange once lit.
 */
export function ScrubText({ text, accent = [], className = "" }: { text: string; accent?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useProgress(ref, undefined, "pass");
  const words = text.split(" ");
  const n = words.length;
  const hot = new Set(accent.map((w) => w.toLowerCase()));
  return (
    <p ref={ref} className={className} style={{ ["--n" as string]: n }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span
            key={i}
            className={`scrub-word ${hot.has(w.replace(/[^\w’']/g, "").toLowerCase()) ? "text-accent" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            {w}{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
