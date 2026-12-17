import Image from "next/image";
import type { HeroPhoto } from "@/content/photos";

/**
 * One side of the hero: two equal 3:4 frames, stacked beside the headline on tablet and desktop,
 * side by side under it on phones. Both sides use this same component, so they always mirror each
 * other. The frames never move or overlap the text, and their size is fixed before the image
 * loads (no layout shift). Which photos show is set in content/photos.ts → heroPhotos.
 */
export function HeroImages({ photos, className = "" }: { photos: readonly HeroPhoto[]; className?: string }) {
  return (
    <div aria-hidden className={`grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-4 lg:gap-5 ${className}`}>
      {photos.map((p, i) => (
        <div key={p.src} className="tile-in overflow-hidden rounded-[4px]" style={{ ["--d" as string]: `${150 + i * 150}ms` }}>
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
