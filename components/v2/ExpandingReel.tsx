"use client";

import { useRef, type ReactNode } from "react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { useProgress } from "./useProgress";

/**
 * A pinned moment: the footage starts as a framed window in the middle of the page and opens to
 * full bleed as you scroll, then the words arrive over it. One CSS variable (--p) does it all.
 */
export function ExpandingReel({ video, mobileVideo, label, children }: { video: string; mobileVideo?: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useProgress(ref);
  return (
    <section ref={ref} aria-label={label} className="relative h-[230vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="reel-frame absolute inset-0 bg-night">
          <div className="reel-zoom bw-media absolute inset-0">
            <LoopVideo name={video} mobileName={mobileVideo} className="absolute inset-0" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-night/10" />
        </div>
        <div className="reel-words wrap relative flex h-full flex-col justify-end pb-[12svh] text-white">{children}</div>
      </div>
    </section>
  );
}
