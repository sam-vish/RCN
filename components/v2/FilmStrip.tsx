import Image from "next/image";
import type { Photo } from "@/content/photos";

/**
 * Two rows of photographs drifting in opposite directions, like contact sheets on a light table.
 * CSS only (the shared `ticker` keyframes); pauses on hover; still for reduced motion.
 */
export function FilmStrip({ photos, label }: { photos: Photo[]; label: string }) {
  const half = Math.ceil(photos.length / 2);
  const rows = [photos.slice(0, half), photos.slice(half)];
  return (
    <section aria-label={label} className="film space-y-3 overflow-hidden py-3 md:space-y-4">
      {rows.map((row, r) => (
        <div key={r} className={`film-track flex w-max gap-3 md:gap-4 ${r ? "rev" : ""}`} style={{ ["--dur" as string]: `${row.length * 9}s` }}>
          {[...row, ...row].map((p, i) => (
            <figure
              key={`${p.src}-${i}`}
              aria-hidden={i >= row.length || undefined}
              className={`bw-hover relative shrink-0 overflow-hidden rounded-md ${i % 3 === 1 ? "h-[26vw] w-[20vw] md:h-[19vw] md:w-[14vw]" : "h-[26vw] w-[40vw] md:h-[19vw] md:w-[30vw]"}`}
            >
              <Image src={p.src} alt={i < row.length ? p.alt : ""} fill sizes="(min-width: 768px) 30vw, 40vw" className="bw object-cover" quality={70} />
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}
