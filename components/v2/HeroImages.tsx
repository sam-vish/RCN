import Image from "next/image";
import type { HeroPhoto } from "@/content/photos";

/**
 * One side of the hero. Phones: the photos sit side by side under the headline. Tablet and up:
 * a small collage beside the headline, one large frame and one smaller one at staggered heights.
 * The right side is the left turned half a turn (large top-left ↔ large bottom-right), so the two
 * sides stay equal in weight. Frames stay inside their own column, never over the headline, and
 * every frame is 3:4 with its size fixed before the image loads (no layout shift).
 * Which photos show is set in content/photos.ts → heroPhotos.
 */
const layout = {
  // [first frame, second frame]
  left: ["md:w-full", "md:w-[68%] md:self-end"],
  right: ["md:w-[68%] md:self-start", "md:w-full"],
} as const;

export function HeroImages({ photos, side, className = "" }: { photos: readonly HeroPhoto[]; side: "left" | "right"; className?: string }) {
  return (
    <div
      aria-hidden
      className={`grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-4 lg:gap-5 ${side === "left" ? "md:-translate-y-[7%]" : "md:translate-y-[7%]"} ${className}`}
    >
      {photos.slice(0, 2).map((p, i) => (
        <div key={p.src} className={`tile-in overflow-hidden rounded-[4px] ${layout[side][i]}`} style={{ ["--d" as string]: `${150 + (side === "left" ? i : 2 + i) * 150}ms` }}>
          <Image
            src={p.src}
            alt=""
            width={600}
            height={800}
            sizes="(min-width: 768px) 14vw, 24vw"
            preload
            quality={75}
            className="bw aspect-[3/4] h-auto w-full object-cover opacity-85"
            style={{ objectPosition: p.focus }}
          />
        </div>
      ))}
    </div>
  );
}
