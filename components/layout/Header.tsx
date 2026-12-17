"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { moreNav, primaryNav, socials } from "@/content/site";
import { RcnLogo } from "./Brand";
import { Icon } from "@/components/ui";
import { BranchFinder } from "@/components/map/BranchFinder";
import { OtherBranches } from "./OtherBranches";

/** Routes whose header sits over dark footage (V2 home and About open on paper-white). */
function overDark(path: string) {
  if (/^\/branches\/[^/]+$/.test(path)) return true;
  return ["/events", "/team"].includes(path) || path.startsWith("/events/");
}

/** The big lines of the full-screen menu (2819-style): few, huge, the last line shared. */
const bigNav: { href: string; label: string }[][] = [
  [{ href: "/about-us", label: "About" }],
  [{ href: "/sermons", label: "Messages" }],
  [{ href: "/locations", label: "Locations" }],
  [{ href: "/visit", label: "Plan your visit" }],
  [{ href: "/online", label: "Join online" }],
  [
    { href: "/giving", label: "Give" },
    { href: "/events", label: "Events" },
  ],
];
const bigHrefs = new Set(bigNav.flat().map((n) => n.href));

const pillCls =
  "fixed bottom-4 left-1/2 z-40 inline-flex h-12 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 text-[15px] font-semibold text-on-night shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] md:hidden";

function Burger({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-accent" aria-hidden>
      {open ? (
        <path d="M7 7l18 18M25 7L7 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      ) : (
        <path d="M5 10h22M5 16h22M5 22h22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      )}
    </svg>
  );
}

export function Header() {
  const path = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const finder = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [path]);
  // Close the menu on navigation (state reset during render, the React-recommended pattern).
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setMenu(false);
  }
  useEffect(() => {
    finder.current?.close();
  }, [path]);
  // The menu is a modal <dialog>: top layer, focus kept inside, Escape closes it.
  useEffect(() => {
    const d = sheet.current;
    if (!d) return;
    if (menu && !d.open) {
      d.showModal();
      closer.current?.focus();
    }
    if (!menu && d.open) d.close();
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const dark = overDark(path) && !scrolled;
  const team = path.startsWith("/team") || path.startsWith("/admin");
  const branchPage = /^\/branches\/[^/]+$/.test(path);
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);
  const smallNav = [...primaryNav, ...moreNav].filter((n, i, all) => !bigHrefs.has(n.href) && all.findIndex((m) => m.href === n.href) === i);

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
          dark ? "on-night text-on-night" : scrolled ? "bg-bg/90 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-md" : "text-ink"
        }`}
      >
        {dark && <div aria-hidden className="pointer-events-none absolute inset-0 -bottom-10 bg-gradient-to-b from-night/70 to-transparent" />}
        <div className="wrap relative flex h-[72px] items-center justify-between gap-6 md:h-20">
          <Link href="/" className="shrink-0">
            <RcnLogo variant="stacked" tone={dark ? "night" : "ink"} priority className="h-[50px] md:h-[58px]" />
          </Link>
          <button
            ref={burger}
            type="button"
            className="-mr-2 grid h-12 w-12 place-items-center"
            aria-expanded={menu}
            aria-controls="site-menu"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <Burger open={false} />
          </button>
        </div>
      </header>

      {/* Full-screen menu */}
      <dialog
        ref={sheet}
        id="site-menu"
        aria-label="Menu"
        data-lenis-prevent
        onClose={() => {
          setMenu(false);
          burger.current?.focus();
        }}
        className="menu-sheet m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-night p-0 text-white backdrop:bg-transparent"
      >
        {menu && (
          <div className="on-night flex min-h-full flex-col">
            <div className="wrap flex h-[72px] shrink-0 items-center justify-between md:h-20">
              <Link href="/" onClick={() => setMenu(false)} className="shrink-0">
                <RcnLogo variant="stacked" tone="night" className="h-[50px] md:h-[58px]" />
              </Link>
              <button ref={closer} type="button" className="-mr-2 grid h-12 w-12 place-items-center" aria-label="Close menu" onClick={() => setMenu(false)}>
                <Burger open />
              </button>
            </div>

            <nav aria-label="Primary" className="wrap flex flex-1 flex-col justify-center py-8">
              <ul className="group/menu">
                {bigNav.map((line, i) => (
                  <li key={line[0].href} className="menu-line flex flex-wrap gap-x-[max(28px,7vw)]" style={{ ["--i" as string]: i }}>
                    {line.map((n) => (
                      <span key={n.href}>
                        <Link
                          href={n.href}
                          onClick={() => setMenu(false)}
                          aria-current={isActive(n.href) ? "page" : undefined}
                          className={`display block text-[clamp(44px,min(9.8vw,12.4svh),168px)] leading-[0.92] transition-[color,opacity] duration-300 group-hover/menu:opacity-35 hover:!opacity-100 hover:text-accent focus-visible:!opacity-100 focus-visible:text-accent ${
                            isActive(n.href) ? "text-accent" : ""
                          }`}
                        >
                          {n.label}
                        </Link>
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="wrap flex shrink-0 flex-col gap-8 border-t border-white/15 py-7 md:flex-row md:items-end md:justify-between">
              <ul className="mono flex max-w-4xl flex-wrap gap-x-6 gap-y-3 text-white/75">
                <li>
                  <OtherBranches className="mono-link text-white">Other branches</OtherBranches>
                </li>
                {!team && (
                  <li>
                    <button
                      type="button"
                      className="mono-link text-white"
                      onClick={() => {
                        setMenu(false);
                        finder.current?.showModal();
                      }}
                    >
                      Find your branch
                    </button>
                  </li>
                )}
                {smallNav.map((n) => {
                  const ext = n.href.startsWith("http");
                  return (
                    <li key={n.href}>
                      {ext ? (
                        <a href={n.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                          {n.label} ↗
                        </a>
                      ) : (
                        <Link href={n.href} onClick={() => setMenu(false)} aria-current={isActive(n.href) ? "page" : undefined} className="transition-colors hover:text-white aria-[current=page]:text-accent">
                          {n.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <ul className="flex shrink-0 items-center gap-5">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center text-white transition-colors hover:text-accent">
                      <Icon name={s.icon} className="h-8 w-8" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </dialog>

      {/* Sticky pill on phones (PRD §5): "Find a branch", or "Plan a visit" once you're on a branch.
          Steps aside at the footer and on the visit form, where it would cover links and fields. */}
      {branchPage && !atFooter && (
        <Link href={`${path}/visit`} className={pillCls}>
          Plan a visit
        </Link>
      )}
      {!team && !path.startsWith("/locations") && !path.startsWith("/branches/") && !atFooter && (
        <button
          type="button"
          onClick={() => {
            finder.current?.showModal();
          }}
          className={pillCls}
        >
          <Icon name="pin" className="h-4 w-4 text-accent" />
          Find a branch
        </button>
      )}

      <dialog
        ref={finder}
        aria-label="Find your branch"
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === finder.current) finder.current?.close();
        }}
        className="m-auto mt-[10vh] w-[min(640px,calc(100vw-24px))] rounded-3xl bg-bg p-0 text-ink backdrop:bg-night/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-5 md:p-7">
          <div className="mb-4 flex items-center justify-between">
            <p className="display text-3xl">Find your branch</p>
            <button
              type="button"
              onClick={() => finder.current?.close()}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong hover:border-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <BranchFinder compact />
        </div>
      </dialog>
    </>
  );
}
