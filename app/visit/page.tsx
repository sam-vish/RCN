import Image from "next/image";
import Link from "next/link";
import { Opener, Rows } from "@/components/v2/Bits";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { BranchFinder } from "@/components/map/BranchFinder";
import { NextLabel } from "@/components/branch/NextGathering";
import { Pending } from "@/components/ui";
import { branchesAZ, branchTitle } from "@/content/branches";
import { defaultWhatToExpect } from "@/content/words";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Plan Your Visit | Come As You Are",
  description: "Plan your first visit to an RCN North America branch: choose a branch and a gathering, see what to expect, and let the team know you're coming.",
  path: "/visit",
  ogTitle: "Plan your visit",
});

// Draft FAQ written for the redesign from what's already true of RCN (see docs/04-open-items.md).
const faq = [
  { q: "What should I wear?", a: "Come as you are. There's no dress code." },
  {
    q: "How long is a gathering?",
    a: "Gatherings are unhurried, built around prayer, the Word and fellowship, and often run longer than an hour. Each branch page lists its times, and some gatherings (like 7 Hours of prayer) are deliberately long.",
  },
  { q: "Do I have to belong to a particular church or denomination?", a: "No. Remnant Christian Network is an interdenominational ministry. Everyone is welcome." },
  {
    q: "Is there something for my children?",
    a: "Children are welcome in every gathering. Some branches run a kids' ministry (RCN Orlando has rooms for newborns to 15); ask your branch when you plan your visit.",
  },
  { q: "Can I watch online first?", a: "Yes. Over a thousand messages from Apostle Arome Osayi are free on YouTube, and several branches stream their services." },
  { q: "Can I let you know I'm coming?", a: "Please do. Pick your branch above and use Plan my visit: we'll email you the address, the time and what to expect, and someone will look out for you." },
];

export default function VisitPage() {
  return (
    <>
      <Opener
        kicker="come as you are"
        title={
          <>
            Plan your <span className="text-accent">visit</span>
          </>
        }
        sub={<span>How do you plan on joining us?</span>}
      />

      {/* Two doors */}
      <section className="wrap grid gap-3 pb-20 md:grid-cols-2">
        {[
          { href: "#in-person", big: "In person", photo: photos.bostonPrayer, note: "Find your branch, see the times, and tell us you're coming." },
          { href: "/online", big: "Online", photo: photos.choir, note: "Messages, livestreams and online prayer, wherever you are." },
        ].map((d) => (
          <Link key={d.big} href={d.href} className="bw-hover group relative flex aspect-[4/3] items-end overflow-hidden bg-night p-6 text-on-night md:aspect-[5/4] md:p-8">
            <Image src={d.photo.src} alt="" fill sizes="(min-width: 768px) 50vw, 92vw" className="bw object-cover opacity-70 transition-opacity group-hover:opacity-90" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <span className="relative">
              <span className="display block text-[clamp(52px,7vw,104px)] transition-colors group-hover:text-accent">{d.big}</span>
              <span className="mt-2 block max-w-sm text-on-night/85">{d.note}</span>
            </span>
          </Link>
        ))}
      </section>

      {/* In person: choose a branch */}
      <section id="in-person" aria-labelledby="ip-h" className="scroll-mt-24 border-t border-ink/15 py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,460px)] md:items-end">
            <div>
              <p className="mono paren mb-5 text-accent-ink">in person</p>
              <h2 id="ip-h" className="display text-[clamp(44px,6.4vw,96px)]">
                Choose your <span className="text-accent">branch</span>
              </h2>
            </div>
            <div>
              <p className="mono mb-3 text-muted">Search by city or ZIP</p>
              <BranchFinder />
            </div>
          </div>
          <ol className="mt-12 border-t border-ink/15">
            {branchesAZ.map((b) => (
              <li key={b.slug} className="border-b border-ink/15">
                <div className="grid items-center gap-x-6 gap-y-2 py-5 md:grid-cols-[1fr_auto]">
                  <div>
                    <Link href={`/branches/${b.slug}`} className="display text-[clamp(28px,3.2vw,46px)] hover:text-accent">
                      {branchTitle(b)}
                    </Link>
                    <p className="mt-1 text-[15px] text-muted">
                      {b.city}, {b.region}
                      {b.isHQ ? " · Headquarters" : ""} · <NextLabel slug={b.slug} />
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 max-md:mt-2">
                    <Link href={`/branches/${b.slug}`} className="mono-link order-2 md:order-1" aria-label={`Branch page: ${b.shortName}`}>
                      Branch page
                    </Link>
                    <Link
                      href={`/branches/${b.slug}/visit`}
                      aria-label={`Plan my visit to ${b.shortName}`}
                      className="order-1 inline-flex h-11 items-center rounded-full border border-ink/25 px-5 text-[15px] font-semibold transition-colors hover:border-accent-btn hover:bg-accent-btn hover:text-white md:order-2"
                    >
                      Plan my visit
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 text-muted">
            Don&apos;t see your city? <OtherBranches className="mono-link">Other branches</OtherBranches>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section aria-labelledby="exp-h" className="border-t border-ink/15 py-20 md:py-28">
        <div className="wrap">
          <h2 id="exp-h" className="display mb-10 text-[clamp(44px,6.4vw,96px)]">
            What to <span className="text-accent">expect</span>
          </h2>
          <Rows items={defaultWhatToExpect.map((x) => ({ title: x.title, body: x.body }))} />
          <Pending className="mt-6">Network-wide draft. Each branch page can carry its own version once leaders add it in the admin.</Pending>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h2 id="faq-h" className="display text-[clamp(44px,6.4vw,96px)] md:sticky md:top-28 md:self-start">
            Questions<span className="text-accent">?</span>
          </h2>
          <div>
            <div className="border-t border-ink/15">
              {faq.map((f) => (
                <details key={f.q} className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[19px] font-semibold uppercase tracking-[0.01em] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 text-accent transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-[17px] text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
            <Pending className="mt-6">Draft FAQ written for the redesign from what&apos;s already true of RCN. For the team to review and add to.</Pending>
          </div>
        </div>
      </section>
    </>
  );
}
