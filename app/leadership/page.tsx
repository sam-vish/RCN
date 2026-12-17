import Image from "next/image";
import Link from "next/link";
import { Opener } from "@/components/v2/Bits";
import { QuoteBand } from "@/components/home/QuoteBand";
import { Icon } from "@/components/ui";
import { branchesAZ, branchTitle } from "@/content/branches";
import { networkLeaders, setMan } from "@/content/words";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Leaders | Set Man, Lead Pastor & Pointmen",
  description: "Meet the leadership of RCN North America: Apostle Arome Osayi, Set Man of Remnant Christian Network; Reverend Philip Gbir, Lead Pastor; and the Pointmen of every branch.",
  path: "/leadership",
  ogTitle: "Our leaders",
});

export default function LeadershipPage() {
  return (
    <>
      <Opener
        kicker="the team"
        title={
          <>
            Our <span className="text-accent">leaders</span>
          </>
        }
        sub={
          <>
            <span>Set Man</span>
            <span className="text-accent">Lead Pastor</span>
            <span>Pointmen</span>
          </>
        }
      />

      {/* Set Man */}
      <section aria-labelledby="setman-h" className="border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/gatherings/white-suit.jpg" alt="Apostle Arome Osayi ministering" fill sizes="(min-width: 1024px) 40vw, 92vw" className="bw object-cover" />
          </div>
          <div>
            <p className="mono paren mb-5 text-accent-ink">set man · remnant christian network</p>
            <h2 id="setman-h" className="display text-[clamp(44px,6vw,92px)]">
              {setMan.name}
            </h2>
            <p className="display mt-8 text-[clamp(24px,2.6vw,36px)] text-accent">{setMan.line}</p>
            <ul className="mt-6 space-y-2.5">
              {setMan.facts.map((f) => (
                <li key={f} className="flex gap-3">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-accent-ink" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a href={site.links.aao} target="_blank" rel="noopener noreferrer" className="mono-link">
                aromeosayi.org
              </a>
              <a href={site.links.youtube} target="_blank" rel="noopener noreferrer" className="mono-link">
                Messages on YouTube
              </a>
            </div>
            <p className="mono mt-6 text-muted">Photo: aromeosayi.org</p>
          </div>
        </div>
      </section>

      {/* Lead Pastor */}
      <section aria-labelledby="lp-h" className="border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="lg:order-2">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden bg-surface-alt">
              <Image src={networkLeaders[1].photo} alt={networkLeaders[1].name} fill sizes="(min-width: 1024px) 30vw, 80vw" className="bw object-cover object-top" />
            </div>
          </div>
          <div>
            <p className="mono paren mb-5 text-accent-ink">lead pastor · rcn north america</p>
            <h2 id="lp-h" className="display text-[clamp(44px,6vw,92px)]">
              {networkLeaders[1].name}
            </h2>
            <p className="mt-6 max-w-md text-muted">Lead Pastor of RCN North America. He also leads RCN Dallas, Texas.</p>
            <Link href="/branches/dallas-texas" className="mono-link mt-6 inline-block">
              RCN Dallas
            </Link>
          </div>
        </div>
      </section>

      <QuoteBand />

      {/* Branch teams */}
      <section aria-labelledby="teams-h" className="py-20 md:py-28">
        <div className="wrap">
          <h2 id="teams-h" className="display mb-12 text-[clamp(44px,6.4vw,96px)] md:mb-16">
            Branch <span className="text-accent">teams</span>
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4 xl:grid-cols-5">
            {branchesAZ.flatMap((b) =>
              b.leaders.map((l) => (
                <li key={`${b.slug}-${l.name}`} className="bw-hover">
                  <Link href={`/branches/${b.slug}`} className="group block">
                    <span className="relative block aspect-[4/5] overflow-hidden bg-surface-alt">
                      {l.photo && (
                        <Image
                          src={l.photo}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 45vw"
                          className="bw object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                    </span>
                    <span className="display mt-4 block text-[clamp(19px,1.9vw,26px)] leading-none transition-colors group-hover:text-accent">{branchTitle(b)}</span>
                    <span className="mt-2 block font-semibold leading-tight">{l.name}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-muted">{l.title}</span>
                  </Link>
                </li>
              )),
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
