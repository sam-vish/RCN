import Link from "next/link";
import { footerCredit, site, socials } from "@/content/site";
import { getBranch } from "@/content/branches";
import { meetingTime, tzAbbr } from "@/lib/schedule";
import { RcnLogo } from "./Brand";
import { OtherBranches } from "./OtherBranches";
import { Pending } from "@/components/ui";
import { NewsletterForm } from "@/components/forms/forms";

const quick = [
  { href: "/visit", label: "Plan your visit" },
  { href: "/online", label: "Join online" },
  { href: "/about-us", label: "About RCN" },
  { href: "/leadership", label: "Leadership" },
  { href: "/our-mission", label: "Our Mission" },
  { href: "/our-values", label: "Our Values" },
  { href: "/join-a-team", label: "Join a Team" },
  { href: "/sermons", label: "Messages" },
  { href: "/events", label: "Events" },
  { href: "/giving", label: "Give" },
  { href: "https://aaobooks.com", label: "Bookstore ↗" },
];
const connect = [
  { href: "/locations", label: "Find a branch" },
  { href: "/prayer", label: "Prayer request" },
  { href: "/testimonies", label: "Testimonies" },
  { href: "/newsletters", label: "Newsletters" },
  { href: "/gallery", label: "Gallery" },
  { href: "/team", label: "Team login" },
];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <p className="mono paren mb-4 text-accent-ink">{title}</p>
      <ul className="space-y-2 text-[15px]">{children}</ul>
    </nav>
  );
}

const linkCls = "uppercase tracking-[0.02em] text-ink/80 transition-colors hover:text-accent-ink";

/**
 * 2819-style footer: two big ways in (in person / online), quick links with mono labels, the
 * network's verse, and the name set huge at the bottom.
 */
export function Footer() {
  const hq = getBranch(site.hq.slug)!;
  return (
    <footer className="relative overflow-hidden border-t border-ink/15">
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

      {/* Links */}
      <div className="wrap grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <RcnLogo variant="stacked" className="h-20 md:h-24" />
          <figure className="mt-8 max-w-sm">
            <blockquote className="display text-[22px] leading-[1.05]">
              Take root downward, <span className="text-accent">bear fruit upward.</span>
            </blockquote>
            <figcaption className="mono mt-2 text-muted">Isaiah 37:31 · the network&apos;s policy direction</figcaption>
          </figure>
          <div className="mt-8 max-w-sm">
            <p className="mono paren mb-3 text-accent-ink">newsletter</p>
            <div id="newsletter" className="scroll-mt-28">
              <NewsletterForm source="footer" />
            </div>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
          <Col title="quick links">
            {quick.map((n) => (
              <li key={n.href}>
                {n.href.startsWith("http") ? (
                  <a href={n.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {n.label}
                  </a>
                ) : (
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                )}
              </li>
            ))}
          </Col>
          <Col title="connect">
            <li>
              <OtherBranches className={`${linkCls} text-left`}>Other branches</OtherBranches>
            </li>
            {connect.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </Col>
          <Col title="socials">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {s.name}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a href={site.links.aao} target="_blank" rel="noopener noreferrer" className={linkCls}>
                aromeosayi.org ↗
              </a>
            </li>
            <li>
              <a href={site.links.rcnGlobal} target="_blank" rel="noopener noreferrer" className={linkCls}>
                RCN Global ↗
              </a>
            </li>
          </Col>
          <div className="sm:col-span-3">
            <p className="mono paren mb-3 text-accent-ink">headquarters</p>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 text-[15px]">
              <Link href={`/branches/${hq.slug}`} className="display text-[22px] hover:text-accent-ink">
                {site.hq.name}
              </Link>
              <span className="text-muted">{site.hq.address}</span>
              {hq.meetings.map((m) => (
                <span key={m.title} className="text-ink/80">
                  {m.title} · {meetingTime(m)} {tzAbbr(m.timezone)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The name, huge */}
      <div aria-hidden className="wrap select-none overflow-hidden">
        <p className="display translate-y-[18%] whitespace-nowrap text-[clamp(64px,17.5vw,272px)] leading-[0.8] text-ink">
          Remnant
        </p>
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
