"use client";

import Link from "next/link";
import { branches } from "@/content/branches";
import { thisWeek, type ThisWeekItem } from "@/content/this-week";
import { formatInZone, nextGathering, tzAbbr } from "@/lib/schedule";
import { relative, useNow } from "@/components/branch/NextGathering";
import { useSchedules } from "@/lib/useSchedules";

type Row = ThisWeekItem & { live?: boolean };

/** Every branch's next gathering, soonest first. Empty until the visitor's clock is known. */
function useNextGatherings(): Row[] {
  const now = useNow(60000);
  const schedules = useSchedules();
  if (!now) return [];
  return branches
    .flatMap((b) => {
      const occ = nextGathering({ meetings: schedules[b.slug] ?? b.meetings }, now);
      return occ ? [{ b, occ }] : [];
    })
    .sort((a, z) => a.occ.start.getTime() - z.occ.start.getTime())
    .map(({ b, occ }) => ({
      name: b.shortName,
      detail: `${occ.meeting.title} · ${formatInZone(occ.start, occ.meeting.timezone, { weekday: "short", hour: "numeric", minute: "2-digit" })} ${tzAbbr(occ.meeting.timezone, occ.start)}`,
      href: `/branches/${b.slug}`,
      tag: occ.live ? "Live now" : relative(occ.start, now),
      live: occ.live,
    }));
}

/** The "This week" strip. What it shows is set in content/this-week.ts. Pauses on hover/focus. */
export function GatheringTicker() {
  const upcoming = useNextGatherings();
  const items: Row[] = thisWeek.items === "auto" ? upcoming : thisWeek.items;
  // The strip loops by sliding half its length, so a short list repeats until it fills the screen.
  const half = items.length ? Array.from({ length: Math.ceil(10 / items.length) }, () => items).flat() : [];
  return (
    <section aria-label="Next gatherings across the network" className="ticker relative overflow-hidden border-y border-line bg-surface">
      <div className="flex items-stretch">
        <p className="relative z-10 flex shrink-0 items-center gap-2 bg-ink px-4 text-[12px] font-bold uppercase tracking-[0.18em] text-on-night md:px-6">
          <span className="live-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
          {thisWeek.label}
        </p>
        <div className="min-w-0 flex-1 overflow-hidden">
          {items.length ? (
            <ul className="ticker-track flex w-max">
              {[...half, ...half].map((it, i) => (
                <li key={i} aria-hidden={i >= items.length ? true : undefined} className="shrink-0">
                  <Link
                    href={it.href}
                    tabIndex={i >= items.length ? -1 : undefined}
                    className="flex items-center gap-2 whitespace-nowrap px-6 py-3.5 text-[14px] hover:text-accent-ink"
                  >
                    <strong className="font-semibold">{it.name}</strong>
                    <span className="text-muted">{it.detail}</span>
                    {it.tag && (
                      <span className={`rounded-full px-2 py-0.5 text-[12px] font-semibold ${it.live ? "bg-accent text-white" : "bg-surface-alt text-ink/80"}`}>{it.tag}</span>
                    )}
                    <span aria-hidden className="ml-4 text-line-strong">
                      ✦
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-6 py-3.5 text-[14px] text-muted">Gatherings in 13 cities across the United States and Canada.</p>
          )}
        </div>
      </div>
    </section>
  );
}
