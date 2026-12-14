import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/photos";

/** Big editorial page opener: giant title, optional sub-row, and anchor tabs (2819 "WELCOME"). */
export function Opener({
  kicker,
  title,
  sub,
  tabs,
  children,
}: {
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
  tabs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <header className="pb-10 pt-32 md:pb-14 md:pt-40">
      <div className="wrap">
        {kicker && <p className="mono paren mb-6 text-accent-ink">{kicker}</p>}
        <h1 className="display text-[clamp(60px,14vw,220px)] leading-[0.84]">{title}</h1>
        {sub && <div className="display mt-4 flex flex-wrap justify-between gap-x-6 text-[clamp(20px,2.6vw,38px)]">{sub}</div>}
        {tabs && (
          <nav aria-label="On this page" className="mt-8 border-t border-ink/20 pt-5">
            <ul className="mono flex flex-wrap gap-x-8 gap-y-3">
              {tabs.map((t) => (
                <li key={t.href}>
                  <a href={t.href} className="hover:text-accent-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {children}
      </div>
    </header>
  );
}

/** A strip of black-and-white photos (the "photos carry the look" band). */
export function PhotoStrip({ items, className = "" }: { items: Photo[]; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2 md:grid-cols-4 ${className}`} aria-hidden>
      {items.slice(0, 3).map((p, i) => (
        <div key={p.src + i} className={`relative overflow-hidden ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/5] md:aspect-auto"}`}>
          <Image src={p.src} alt="" fill sizes={i === 0 ? "50vw" : "25vw"} className="bw object-cover" quality={75} />
        </div>
      ))}
    </div>
  );
}

/** Two-column section: big stacked title left, content right with a thin orange rule. */
export function Split({ id, title, children, aside }: { id?: string; title: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-h` : undefined} className="scroll-mt-28 py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1.25fr] md:gap-16">
        <div>
          <h2 id={id ? `${id}-h` : undefined} className="display text-[clamp(44px,6.4vw,96px)] md:sticky md:top-28">
            {title}
          </h2>
          {aside}
        </div>
        <div className="relative md:border-l md:border-accent md:pl-12">{children}</div>
      </div>
    </section>
  );
}

/** Numbered programme-style rows (Our Values, teams, instruments). */
export function Rows({ items }: { items: { title: string; body?: ReactNode; href?: string }[] }) {
  return (
    <ol className="border-t border-ink/20">
      {items.map((x, i) => {
        const inner = (
          <>
            <span className="mono text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
            <span className="display text-[clamp(30px,4.4vw,64px)] transition-colors group-hover:text-accent">{x.title}</span>
            {x.body && <span className="text-muted md:text-right">{x.body}</span>}
          </>
        );
        const cls = "group grid items-baseline gap-x-6 gap-y-2 py-6 md:grid-cols-[48px_1fr_minmax(0,380px)] md:py-7";
        return (
          <li key={x.title} className="border-b border-ink/20">
            {x.href ? (
              <Link href={x.href} className={cls}>
                {inner}
              </Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
