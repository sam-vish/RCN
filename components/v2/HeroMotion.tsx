"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { RcnMark } from "@/components/layout/Brand";

/**
 * Wraps the hero and writes the pointer position (-1…1) to --mx/--my, so tiles at different
 * depths (--z) slide against each other. Mouse/trackpad only; still for reduced motion.
 */
export function HeroPointer({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}

type TileProps = {
  className: string;
  /** Scroll drift (px per px scrolled) */
  k?: number;
  /** Pointer depth (px at the edge of the screen; negative moves against the pointer) */
  z?: number;
  /** Reveal delay, ms */
  d?: number;
  src?: string;
  video?: string;
  sizes?: string;
  priority?: boolean;
};

/** One floating frame: drifts on scroll, slides with the pointer, wipes open on arrival. */
export function HeroTile({ className, k = 0.1, z = 10, d = 0, src, video, sizes = "16vw", priority }: TileProps) {
  return (
    <div className={`drift absolute ${className}`} style={{ ["--k" as string]: k }}>
      <div className="parallax h-full w-full" style={{ ["--z" as string]: z }}>
        <div className="tile-in relative h-full w-full overflow-hidden rounded-[4px]" style={{ ["--d" as string]: `${d}ms` }}>
          <div className="absolute inset-0">
            {video ? (
              <LoopVideo name={video} className="absolute inset-0 bw-media" />
            ) : (
              src && <Image src={src} alt="" fill sizes={sizes} className="bw object-cover" priority={priority} quality={75} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A slowly turning seal: the network's name set on a circle around the mark. */
export function Seal({ className = "" }: { className?: string }) {
  const text = "Remnant Christian Network · North America · Isaiah 37:31 · ";
  return (
    <div aria-hidden className={className}>
      <div className="relative h-full w-full">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current" style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>
          <textPath href="#seal-path" textLength="488" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <RcnMark className="h-[38%] w-auto" />
      </div>
      </div>
    </div>
  );
}

/** The image inside a frame (used by the phone collage). */
export function HeroTileImage({ src }: { src: string }) {
  return <Image src={src} alt="" fill sizes="33vw" className="bw object-cover" quality={70} />;
}
