"use client";

import { useEffect, type RefObject } from "react";

/**
 * Scroll progress (0→1) of a tall "pinned" section: 0 when its top reaches the top of the
 * viewport, 1 when its bottom reaches the bottom. Written to a CSS variable (--p) on the element
 * every frame, so the work is one style write, and optionally reported to a callback.
 * Reduced motion: progress jumps to 1 (everything shown, nothing moves).
 */
export function useProgress(ref: RefObject<HTMLElement | null>, onProgress?: (p: number) => void, mode: "pin" | "pass" = "pin") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      onProgress?.(1);
      return;
    }
    let raf = 0;
    let last = -1;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // pin: progress through a sticky section; pass: element entering → leaving the viewport.
      const p = mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
      const c = Math.min(1, Math.max(0, p));
      if (Math.abs(c - last) < 0.0005) return;
      last = c;
      el.style.setProperty("--p", c.toFixed(4));
      onProgress?.(c);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // onProgress is expected to be stable (setState or a ref callback).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, mode]);
}
