"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/content/photos";
import { useProgress } from "./useProgress";

/**
 * Pinned "statement" moment (the 2819 scroll beat, in RCN's words): the screen holds on a
 * black-and-white photo mosaic while one huge line slides past, and each phrase gets an orange
 * line drawn through it as it crosses the centre. Scroll drives everything (it runs backwards
 * too); per frame it's one CSS variable and one transform, no React re-render.
 */
export function HorizontalStatement({
  phrases,
  captions,
  mosaic,
  height = 340,
}: {
  phrases: string[];
  captions?: string[];
  mosaic: Photo[];
  /** Section height in vh: more = slower. */
  height?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const n = phrases.length;
  const starts = phrases.map((_, i) => (i + 0.35) / (n + 0.6));
  useProgress(ref, (v) => {
    // --sp: section progress for the strike lines (their own --p is derived from it).
    ref.current?.style.setProperty("--sp", v.toFixed(4));
    const t = track.current;
    if (t) t.style.transform = `translate3d(${window.innerWidth - v * (t.scrollWidth + window.innerWidth * 0.2)}px,0,0)`;
    const a = starts.filter((s) => v > s).length - 1;
    setActive((prev) => (prev === a ? prev : a));
  });
  return (
    <section ref={ref} aria-label={phrases.join(" ")} className="on-night relative bg-night text-on-night" style={{ height: `${height}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-2 md:grid-cols-4">
          {/* Exactly fills the grid: 3×3 on phones (7 tiles, two tall), 4×3 on desktop (10 tiles). */}
          {mosaic.slice(0, 10).map((ph, i) => (
            <div
              key={ph.src + i}
              className={`relative overflow-hidden ${i % 5 === 1 ? "row-span-2" : ""} ${i > 6 ? "hidden md:block" : ""}`}
              style={{ transform: `translate3d(0, calc(var(--p, 0) * ${(i % 3) * -24}px), 0) scale(calc(1.04 + var(--p, 0) * 0.05))` }}
            >
              <Image src={ph.src} alt="" fill sizes="(min-width: 768px) 25vw, 33vw" className="bw object-cover opacity-55" quality={60} />
            </div>
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/40 to-night/85" />

        <div aria-hidden className="absolute inset-0 flex items-center">
          <div ref={track} className="flex whitespace-nowrap will-change-transform" style={{ transform: "translate3d(100vw,0,0)" }}>
            {phrases.map((ph, i) => (
              <span key={ph} className="display mr-[0.45em] text-[clamp(72px,15vw,240px)]">
                <span className="strike" style={{ ["--p" as string]: `clamp(0, calc((var(--sp) - ${starts[i]}) / 0.12), 1)` }}>
                  {ph}
                </span>
              </span>
            ))}
          </div>
        </div>

        {captions && (
          <ol className="absolute inset-x-0 bottom-0 grid grid-cols-3 border-t border-on-night/15 text-on-night/75">
            {captions.map((c, i) => (
              <li key={c} className={`mono px-[var(--gutter)] py-5 transition-colors duration-500 md:py-6 ${i <= active ? "text-accent" : ""}`}>
                <span className="mr-2 opacity-60">0{i + 1}</span>
                {c}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
