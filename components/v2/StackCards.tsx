"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import type { Photo } from "@/content/photos";
import { useProgress } from "./useProgress";

export type StackCard = {
  label: string;
  title: string;
  body: string;
  /** Looping footage in /public/video (name without extension). */
  video: string;
  /** Three small photos that ride along the card's edge. */
  strip: Photo[];
  href: string;
  cta: string;
};

const TAB = 56; // px of each earlier card left peeking out above the next, like a deck of index cards

/**
 * A deck of full-screen cards. Each one pins under the header and the next slides up over it;
 * the card underneath settles back (scale + dim) so you feel the stack building. The tabs of
 * earlier cards stay visible at the top, so the whole set reads as one deck: 01 · 02 · 03.
 * Progress drives everything through one CSS variable (--p) on the section.
 */
export function StackCards({ kicker, cards }: { kicker: string; cards: StackCard[] }) {
  const ref = useRef<HTMLElement>(null);
  useProgress(ref);
  const n = cards.length;

  return (
    <section ref={ref} aria-label={kicker} className="relative" style={{ ["--n" as string]: n }}>
      {cards.map((c, i) => (
        <article
          key={c.label}
          aria-labelledby={`card-${i}`}
          className="stack-card sticky px-[max(8px,calc(var(--gutter)*0.4))]"
          style={{
            ["--i" as string]: i,
            top: `calc(var(--header-h, 72px) + ${i * TAB}px)`,
            height: `calc(100svh - var(--header-h, 72px) - ${(n - 1) * TAB}px + ${(n - 1 - i) * TAB}px)`,
            marginBottom: i < n - 1 ? "45svh" : 0,
          }}
        >
          <div className="stack-inner relative h-full overflow-hidden rounded-t-[28px] bg-night text-white md:rounded-t-[40px]">
            {/* Tab row: what stays visible once the next card covers this one */}
            <div className="relative z-10 flex h-[56px] items-center justify-between border-b border-white/15 px-5 md:px-10">
              <p className="mono flex items-center gap-4">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{c.label}</span>
              </p>
              <p className="mono text-white/60">
                {kicker} · {i + 1}/{n}
              </p>
            </div>

            {/* Footage */}
            <div className="stack-media absolute inset-0 top-[56px]">
              <LoopVideo name={c.video} className="absolute inset-0 bw-media" objectPosition="50% 40%" />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/10" />
            </div>

            {/* Words: the name at the top (it stays readable longest as the next card slides up
                from below), the detail at the bottom */}
            <div className="relative z-10 flex h-[calc(100%-56px)] flex-col justify-between gap-6 px-5 pb-8 pt-6 md:px-10 md:pb-10 md:pt-8">
              <h3 id={`card-${i}`} className="display max-w-[12ch] text-[clamp(52px,10vw,168px)] leading-[0.84]">
                {c.label}
                <span className="text-accent">.</span>
              </h3>
              <div className="grid items-end gap-8 lg:grid-cols-12">
                <div aria-hidden className="hidden grid-cols-3 gap-3 md:grid lg:col-span-6">
                  {c.strip.slice(0, 3).map((p) => (
                    <div key={p.src} className="relative aspect-[16/10] overflow-hidden rounded-lg">
                      <Image src={p.src} alt="" fill sizes="15vw" className="bw object-cover" quality={70} />
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-5 lg:col-start-8">
                  <p className="display-soft text-[clamp(22px,2.2vw,32px)] leading-[1.05]">{c.title}</p>
                  <p className="mt-4 max-w-md text-[17px] text-white/80">{c.body}</p>
                  <Link href={c.href} className="mono-link mt-6 inline-block text-white">
                    {c.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
