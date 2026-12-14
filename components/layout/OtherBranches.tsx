"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { allBranchesAZ, NA_BRANCH_ESTIMATE } from "@/content/branches";
import { Pending } from "@/components/ui";

/**
 * "Other branches": a button that opens a popup listing every known North American branch,
 * A–Z, with a quick filter. Branches with a page link to it; branches we only know from their
 * own channels show what's verifiable and a link to that channel.
 */
export function OtherBranches({ className = "", children = "Other branches" }: { className?: string; children?: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const all = useMemo(() => allBranchesAZ(), []);
  const list = all.filter((b) => `${b.name} ${b.city} ${b.region}`.toLowerCase().includes(q.trim().toLowerCase()));
  // Group by first letter of the place name, like an index.
  const groups = list.reduce<Record<string, typeof list>>((acc, b) => {
    const k = b.name.replace(/^RCN /, "")[0].toUpperCase();
    (acc[k] ??= []).push(b);
    return acc;
  }, {});

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={className} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="ob-title"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onClose={() => setQ("")}
        className="m-auto max-h-[88svh] w-[min(980px,calc(100vw-24px))] overflow-hidden rounded-[28px] bg-bg p-0 text-[16px] normal-case leading-normal tracking-normal text-ink shadow-2xl backdrop:bg-night/70 backdrop:backdrop-blur-sm"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="flex max-h-[88svh] flex-col">
          <div className="flex items-start justify-between gap-6 border-b border-ink/10 px-6 pb-5 pt-6 md:px-10 md:pt-9">
            <div>
              <p className="mono text-accent-ink paren">All branches · A–Z</p>
              <h2 id="ob-title" className="display mt-3 text-[clamp(34px,5vw,60px)]">
                Other branches
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 hover:border-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="px-6 pt-5 md:px-10">
            <label htmlFor="ob-q" className="sr-only">
              Filter branches
            </label>
            <input
              id="ob-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter by city or state…"
              className="w-full rounded-full border border-ink/20 bg-surface px-5 py-3 text-[16px] outline-none focus:border-ink"
            />
          </div>
          <div className="overflow-y-auto px-6 py-6 md:px-10" data-lenis-prevent>
            {Object.keys(groups).length ? (
              <div className="columns-1 gap-10 sm:columns-2 lg:columns-3">
                {Object.entries(groups).map(([letter, items]) => (
                  <div key={letter} className="mb-6 break-inside-avoid">
                    <p className="display mb-2 text-[28px] text-accent">{letter}</p>
                    <ul className="space-y-1">
                      {items.map((b) =>
                        b.slug ? (
                          <li key={b.name}>
                            <Link href={`/branches/${b.slug}`} onClick={() => dialog.current?.close()} className="group flex items-baseline justify-between gap-3 border-b border-ink/10 py-2.5">
                              <span className="font-semibold group-hover:text-accent-ink">{b.name}</span>
                              <span className="mono shrink-0 text-muted">
                                {b.city}, {b.region}
                              </span>
                            </Link>
                          </li>
                        ) : (
                          <li key={b.name} className="border-b border-ink/10 py-2.5">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="font-semibold">{b.name}</span>
                              <span className="mono shrink-0 text-muted">
                                {b.city}, {b.region}
                              </span>
                            </span>
                            <span className="mt-1 flex items-center gap-3 text-[13px] text-muted">
                              Page coming soon
                              {b.youtube && (
                                <a href={b.youtube} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-ink hover:underline">
                                  YouTube ↗
                                </a>
                              )}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No branch matches “{q}”. Try a state or nearby city, or use the map on the Locations page.</p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-5">
              <Link href="/locations" onClick={() => dialog.current?.close()} className="mono-link">
                Find the nearest on the map
              </Link>
              <Pending>
                {all.length} of about {NA_BRANCH_ESTIMATE} North American branches listed. Send the rest (name, city, Pointman) and they&apos;ll appear here.
              </Pending>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
