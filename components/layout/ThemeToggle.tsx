"use client";

import { useSyncExternalStore } from "react";

/*
  Light / dark mode. The choice is kept in localStorage ("theme"); with no saved choice the site
  follows the visitor's system setting. THEME_SCRIPT runs before the first paint (see layout.tsx)
  so the page never flashes the wrong colours.
*/

export const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.classList.toggle('dark',t==='dark');d.style.colorScheme=t;}catch(e){}})()`;

const LIGHT = "#f5f3ee";
const DARK = "#141210";

function apply(dark: boolean) {
  const d = document.documentElement;
  d.classList.toggle("dark", dark);
  d.style.colorScheme = dark ? "dark" : "light";
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", dark ? DARK : LIGHT));
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  // No saved choice: keep following the system setting while the page is open.
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const sys = () => {
    try {
      if (!localStorage.getItem("theme")) apply(mq.matches);
    } catch {}
  };
  mq.addEventListener("change", sys);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", sys);
  };
}

const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => {
        const next = !isDark();
        apply(next);
        try {
          localStorage.setItem("theme", next ? "dark" : "light");
        } catch {}
      }}
      className={`grid h-12 w-12 place-items-center text-accent transition-colors hover:text-accent-deep ${className}`}
    >
      {/* Both icons are in the markup; CSS shows the right one, so there is no flash on load. */}
      <svg viewBox="0 0 24 24" className="h-6 w-6 dark:hidden" aria-hidden>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="hidden h-6 w-6 dark:block" aria-hidden>
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}
