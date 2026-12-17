"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { branches, featuredSlugs } from "@/content/branches";
import { NetworkMap } from "@/components/map/NetworkMap";
import { NextLabel } from "@/components/branch/NextGathering";

const ordered = [...branches].sort(
  (a, b) => Number(featuredSlugs.includes(b.slug)) - Number(featuredSlugs.includes(a.slug)) || a.name.localeCompare(b.name),
);

/**
 * The locations story: the map stays pinned while the branches scroll past; whichever branch is
 * in the middle of the screen lights up on the map (its pin, its line from headquarters). One
 * row per branch, big city names, next gathering, straight to the page. Hovering also works.
 */
export function LocationsStory() {
  const [active, setActive] = useState<string>(ordered[0].slug);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rows = listRef.current?.querySelectorAll<HTMLElement>("[data-slug]");
    if (!rows) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive((hit.target as HTMLElement).dataset.slug!);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const current = branches.find((b) => b.slug === active)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <div className="sticky top-[72px] z-10 -mx-[var(--gutter)] bg-bg/92 px-[var(--gutter)] py-3 backdrop-blur-sm md:top-20 lg:top-28 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <NetworkMap tone="light" active={active} className="mx-auto max-w-[460px] lg:max-w-none" />
        <p className="mono mt-2 hidden items-center gap-2 text-muted lg:flex" aria-live="polite">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          {current.shortName} · {current.city}, {current.region}
        </p>
      </div>

      <ol ref={listRef} className="border-t border-ink/15">
        {ordered.map((b, i) => {
          const on = b.slug === active;
          return (
            <li key={b.slug} data-slug={b.slug} onMouseEnter={() => setActive(b.slug)} className="border-b border-ink/15">
              <Link href={`/branches/${b.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 py-6 max-[359px]:gap-x-3 md:py-8" onFocus={() => setActive(b.slug)}>
                <span className={`mono transition-colors ${on ? "text-accent" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className={`display block text-[clamp(30px,3.6vw,54px)] max-[359px]:text-[24px] transition-colors duration-300 ${on ? "text-ink" : "text-ink/35"}`}>{b.city}</span>
                  <span className={`mt-2 block text-[15px] transition-colors ${on ? "text-ink/80" : "text-muted"}`}>
                    {b.shortName}
                    {b.isHQ ? " · Headquarters" : ""} · <NextLabel slug={b.slug} />
                  </span>
                </span>
                <span className={`mono-link transition-opacity ${on ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>Visit</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
