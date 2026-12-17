import Link from "next/link";
import { footerCredit, site, socials } from "@/content/site";
import { getBranch } from "@/content/branches";
import { meetingTime, tzAbbr } from "@/lib/schedule";
import { RcnLogo } from "./Brand";
import { OtherBranches } from "./OtherBranches";
import { Pending } from "@/components/ui";
import { NewsletterForm } from "@/components/forms/forms";

type L = { href: string; label: string };
const columns: { title: string; links: L[]; branches?: boolean }[] = [
  {
    title: "visit",
    branches: true,
    links: [
      { href: "/visit", label: "Plan your visit" },
      { href: "/locations", label: "Find a branch" },
      { href: "/events", label: "Events" },
    ],
  },
  {
    title: "about",
    links: [
      { href: "/about-us", label: "About RCN" },
      { href: "/our-mission", label: "Our Mission" },
      { href: "/our-values", label: "Our Values" },
      { href: "/leadership", label: "Leadership" },
      { href: "/testimonies", label: "Testimonies" },
    ],
  },
  {
    title: "get involved",
    links: [
      { href: "/join-a-team", label: "Join a Team" },
      { href: "/prayer", label: "Prayer request" },
      { href: "/giving", label: "Give" },
      { href: "/team", label: "Team login" },
    ],
  },
  {
    title: "watch & read",
    links: [
      { href: "/online", label: "Join online" },
      { href: "/sermons", label: "Messages" },
      { href: "/newsletters", label: "Newsletters" },
      { href: "/gallery", label: "Gallery" },
      { href: "https://aaobooks.com", label: "Bookstore ↗" },
    ],
  },
];

function FLink({ href, label }: L) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {label}
    </a>
  ) : (
    <Link href={href} className={linkCls}>
      {label}
    </Link>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className="border-ink/15 sm:border-l sm:px-6 lg:px-7">
      <p className="mono paren mb-5 text-accent-ink">{title}</p>
      <ul className="space-y-2.5 text-[15px] max-sm:space-y-3.5">{children}</ul>
    </nav>
  );
}

const linkCls = "uppercase tracking-[0.02em] text-ink/80 transition-colors hover:text-accent-ink";

/**
 * Two big ways in (in person / online), then every page in labelled columns split by hairlines,
 * headquarters and the newsletter, and the name set huge at the bottom.
 */
export function Footer() {
  const hq = getBranch(site.hq.slug)!;
  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-ink/15">
      {/* Two ways in */}
      <div className="wrap grid border-b border-ink/15 md:grid-cols-2">
        {[
          { kicker: "RCN", big: "In person", href: "/visit", cta: "Plan your visit", note: "Branches across the United States and Canada, and growing." },
          { kicker: "RCN", big: "Online", href: "/online", cta: "Join online", note: "Over a thousand messages, free, whenever you need them." },
        ].map((x, i) => (
          <Link key={x.big} href={x.href} className={`group block py-12 md:py-16 ${i === 1 ? "md:border-l md:border-ink/15 md:pl-12" : "md:pr-12"}`}>
            <span className="display block text-[clamp(26px,3vw,40px)] text-ink/90">{x.kicker}</span>
            <span className="display block text-[clamp(52px,7vw,104px)] text-accent transition-transform duration-500 group-hover:translate-x-2">{x.big}</span>
            <span className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="mono-link">{x.cta}</span>
              <span className="text-[15px] text-muted">{x.note}</span>
            </span>
          </Link>
        ))}
      </div>

      {/* Links: one column per job, separated by hairlines (as on a printed programme) */}
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 border-b border-ink/15 py-14 sm:gap-x-0 sm:gap-y-12 md:py-16 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
        <div className="col-span-2 pb-2 sm:pr-8 lg:col-span-1 lg:pb-0">
          <RcnLogo variant="stacked" className="h-20 md:h-24" />
          <figure className="mt-8 max-w-xs">
            <blockquote className="display text-[22px] leading-[1.05]">
              Take root downward, <span className="text-accent">bear fruit upward.</span>
            </blockquote>
            <figcaption className="mono mt-2 text-muted">Isaiah 37:31 · the network&apos;s policy direction</figcaption>
          </figure>
        </div>
        {columns.map((c) => (
          <Col key={c.title} title={c.title}>
            {c.links.map((n) => (
              <li key={n.href}>
                <FLink {...n} />
              </li>
            ))}
            {c.branches && (
              <li>
                <OtherBranches className={`${linkCls} text-left`}>Other branches</OtherBranches>
              </li>
            )}
          </Col>
        ))}
        <Col title="follow">
          {socials.map((s) => (
            <li key={s.name}>
              <FLink href={s.href} label={s.name} />
            </li>
          ))}
          <li className="pt-3">
            <FLink href={site.links.aao} label="aromeosayi.org ↗" />
          </li>
          <li>
            <FLink href={site.links.rcnGlobal} label="RCN Global ↗" />
          </li>
        </Col>
      </div>

      {/* Headquarters + newsletter */}
      <div className="wrap grid gap-10 border-b border-ink/15 py-10 md:grid-cols-2">
        <div>
          <p className="mono paren mb-3 text-accent-ink">headquarters</p>
          <Link href={`/branches/${hq.slug}`} className="display text-[clamp(26px,2.6vw,36px)] hover:text-accent-ink">
            {site.hq.name}
          </Link>
          <p className="mt-2 text-[15px] text-muted">{site.hq.address}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-ink/80">
            {hq.meetings.map((m) => (
              <li key={m.title}>
                {m.title} · {meetingTime(m)} {tzAbbr(m.timezone)}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:border-l md:border-ink/15 md:pl-10">
          <p className="mono paren mb-3 text-accent-ink">newsletter</p>
          <div id="newsletter" className="max-w-md scroll-mt-28">
            <NewsletterForm source="footer" />
          </div>
        </div>
      </div>

      {/* The name, huge: sized to the column so it lines up with both margins at any width
          (the letters measure 5.14em, with 0.074em of space before the R) */}
      <div aria-hidden className="wrap select-none pt-10 md:pt-14">
        <div className="@container overflow-hidden">
          <p className="display -ml-[0.074em] translate-y-[14%] whitespace-nowrap text-[19.4cqw] leading-[0.8] text-ink">Remnant</p>
        </div>
      </div>
      <div className="relative z-10 border-t border-ink/15 bg-bg">
        <div className="wrap flex flex-col gap-3 py-5 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span>{footerCredit}</span>
            <Pending>footer credit approval from Minister Mica-El</Pending>
          </p>
        </div>
      </div>
    </footer>
  );
}
