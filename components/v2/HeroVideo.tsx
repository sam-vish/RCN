"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useVideoModal } from "@/components/motion/VideoModal";
import { Icon } from "@/components/ui";

/**
 * The latest message, playing silently in the hero (as on 2819church.org): the thumbnail paints
 * first; once the page has finished loading, a muted, looping YouTube player takes its place.
 * Click opens the full player with sound. Skipped for reduced-motion and data-saver visitors.
 * Starts a quarter of the way in, so it opens on preaching rather than an intro card.
 */
export function HeroVideo({ id, title, duration, className = "" }: { id: string; title: string; duration?: number; className?: string }) {
  const { open } = useVideoModal();
  const [live, setLive] = useState(false);
  const start = duration ? Math.floor(duration * 0.25) : 0;

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    let t: ReturnType<typeof setTimeout>;
    const go = () => (t = setTimeout(() => setLive(true), 1800));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", go);
    };
  }, []);

  const src =
    `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1` +
    `&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&start=${start}`;

  return (
    <button
      type="button"
      onClick={() => open(id, title, start)}
      className={`bw-hover group relative block aspect-video w-full overflow-hidden bg-night text-left ${className}`}
      aria-label={`Watch the latest message: ${title}`}
    >
      <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 768px) 32vw, 92vw" className="bw object-cover" priority />
      {live && (
        <iframe
          src={src}
          title={`${title} (muted preview)`}
          tabIndex={-1}
          aria-hidden
          allow="autoplay; encrypted-media; picture-in-picture"
          // Taller than its frame: the video letterboxes inside, and YouTube's title bar and control
          // strip fall into the cropped-off bands above and below.
          className="bw pointer-events-none absolute inset-x-0 top-1/2 h-[calc(100%+180px)] w-full -translate-y-1/2"
        />
      )}
      <span className="absolute bottom-3 left-3 grid h-12 w-12 place-items-center rounded-full bg-accent text-white transition-transform group-hover:scale-110">
        <Icon name="play" className="ml-0.5 h-5 w-5" />
      </span>
    </button>
  );
}
