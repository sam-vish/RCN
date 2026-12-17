"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { useProgress } from "./useProgress";

export type Instrument = {
  label: string;
  title: string;
  body: string;
  /** Looping footage in /public/video (name without extension). */
  video: string;
  href: string;
  cta: string;
};

/**
 * The three instruments as one pinned spread. Left: the three words; the current one comes
 * forward and a hairline under it fills as you read. Right: one framed window where each
 * clip slides up over the last (the outgoing one is pushed up and dims), drifting in slowly
 * while it holds; a counter rolls 01 → 03 and the copy below swaps with a short stagger.
 * Scroll position drives the frame continuously through --p (transforms only); the copy
 * switches on the active index.
 */
export function Instruments({ items }: { items: Instrument[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = items.length;
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  useProgress(ref, (p) => setActive(Math.min(n - 1, Math.floor(p * n))));

  if (still) return <InstrumentsStill items={items} />;

  return (
    <section ref={ref} aria-labelledby="ins-h" className="relative" style={{ height: `${n * 100 + 40}svh`, ["--n" as string]: n }}>
      <div className="sticky top-0 flex h-[100svh] flex-col pt-[var(--header-h)]">
        <div className="wrap grid flex-1 content-center gap-6 pb-[max(20px,4svh)] md:grid-cols-12 md:items-center md:gap-10">
          {/* Words */}
          <div className="md:col-span-5">
            <h2 id="ins-h" className="mono paren text-accent-ink">
              our instruments
            </h2>
            <ol className="mt-8 hidden space-y-6 md:block lg:mt-10">
              {items.map((it, i) => (
                <li key={it.label} data-on={i === active} className="ins-word group" style={{ ["--i" as string]: i }}>
                  <div className="flex items-start gap-4 lg:gap-5">
                    <span className="mono mt-[0.6em] w-6 shrink-0 text-ink/30 transition-colors duration-500 group-data-[on=true]:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="ins-label display max-w-[11ch] text-[clamp(40px,5vw,88px)] leading-[0.88]">
                      {it.label}
                      <span className="text-accent">.</span>
                    </span>
                  </div>
                  <div className="ml-10 mt-4 h-px overflow-hidden bg-ink/10 lg:ml-11">
                    <div className="ins-fill h-full origin-left bg-accent" />
                  </div>
                </li>
              ))}
            </ol>
            {/* Phones: compact tabs */}
            <ol className="mt-5 grid grid-cols-[auto_auto_auto] justify-between gap-3 md:hidden">
              {items.map((it, i) => (
                <li key={it.label} data-on={i === active} className="group" style={{ ["--i" as string]: i }}>
                  <p className="mono whitespace-nowrap !text-[11px] !tracking-normal text-ink/35 transition-colors duration-500 group-data-[on=true]:text-ink">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {it.label}
                  </p>
                  <div className="mt-2 h-px overflow-hidden bg-ink/10">
                    <div className="ins-fill h-full origin-left bg-accent" />
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Frame + copy */}
          <div className="md:col-span-7">
            <div className="relative h-[36svh] w-full overflow-hidden rounded-[6px] bg-night md:h-[54svh]">
              {items.map((it, i) => (
                <div key={it.video} className="ins-layer absolute inset-0 overflow-hidden" style={{ ["--i" as string]: i, zIndex: i }}>
                  <div className="ins-zoom absolute inset-0">
                    <LoopVideo name={it.video} className="absolute inset-0 bw-media" paused={Math.abs(i - active) > 1} />
                  </div>
                  <div aria-hidden className="ins-dim pointer-events-none absolute inset-0 bg-night" />
                </div>
              ))}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-night/70 to-transparent" />
              {/* Rolling counter */}
              <p aria-hidden className="mono absolute bottom-4 left-4 z-20 flex items-center gap-3 text-white md:bottom-6 md:left-6">
                <Roll index={active} values={items.map((_, i) => String(i + 1).padStart(2, "0"))} className="text-accent" />
                <span className="h-px w-8 bg-white/50" />
                <Roll index={active} values={items.map((it) => it.label)} />
              </p>
              <p aria-hidden className="mono absolute bottom-4 right-4 z-20 text-white/60 md:bottom-6 md:right-6">
                / {String(n).padStart(2, "0")}
              </p>
            </div>

            <div className="mt-5 grid md:mt-7">
              {items.map((it, i) => (
                <div key={it.label} data-on={i === active} inert={i !== active} className="ins-text [grid-area:1/1]">
                  <p className="display text-[clamp(36px,9vw,44px)] leading-[0.9] md:hidden">
                    {it.label}
                    <span className="text-accent">.</span>
                  </p>
                  <p className="display-soft mt-2 text-[clamp(20px,2vw,30px)] leading-[1.05] md:mt-0">{it.title}</p>
                  <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
                    <p className="max-w-lg text-[16px] text-ink/75 md:text-[17px]">{it.body}</p>
                    <Link href={it.href} className="mono-link shrink-0">
                      {it.cta}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A one-line slot that rolls vertically to show values[index]. */
function Roll({ index, values, className = "" }: { index: number; values: string[]; className?: string }) {
  return (
    <span className={`inline-block h-[1.25em] overflow-hidden leading-[1.25em] ${className}`}>
      <span className="block transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]" style={{ transform: `translateY(${-index * 1.25}em)` }}>
        {values.map((v) => (
          <span key={v} className="block whitespace-nowrap">
            {v}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Reduced motion: the same content as three quiet rows, nothing pinned or moving. */
function InstrumentsStill({ items }: { items: Instrument[] }) {
  return (
    <section aria-labelledby="ins-h" className="wrap py-24 md:py-32">
      <h2 id="ins-h" className="mono paren text-accent-ink">
        our instruments
      </h2>
      <ol className="mt-10 divide-y divide-line border-y border-line">
        {items.map((it, i) => (
          <li key={it.label} className="grid gap-6 py-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="mono text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="display mt-2 text-[clamp(40px,5vw,80px)] leading-[0.9]">
                {it.label}
                <span className="text-accent">.</span>
              </p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] md:col-span-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/video/${it.video}-poster-sm.jpg`} alt="" className="bw absolute inset-0 h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="md:col-span-4">
              <p className="display-soft text-[24px] leading-[1.05]">{it.title}</p>
              <p className="mt-3 text-ink/75">{it.body}</p>
              <Link href={it.href} className="mono-link mt-4 inline-block">
                {it.cta}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
