import Image from "next/image";
import Link from "next/link";
import { NetworkMap } from "@/components/map/NetworkMap";
import { ExpandingReel } from "@/components/v2/ExpandingReel";
import { Opener, PhotoStrip, Rows, Split } from "@/components/v2/Bits";
import { branches } from "@/content/branches";
import { coreValues, instruments, mission, networkLeaders, setMan } from "@/content/words";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About RCN North America | Our Mission, Values & Leadership",
  description:
    "Remnant Christian Network is an interdenominational ministry restoring the apostolic order of the first generation of apostles, through prayer, the Word and the breaking of bread.",
  path: "/about-us",
  ogTitle: "Striving for the rebirth of Apostolic Christianity.",
});

export default function AboutPage() {
  const leaders = branches.flatMap((b) => b.leaders.filter((l) => /point/i.test(l.title) && l.photo).map((l) => ({ ...l, branch: b })));
  return (
    <>
      <Opener
        title="Welcome"
        sub={
          <>
            <span>We are</span>
            <span className="text-accent">RCN</span>
            <span>North America</span>
          </>
        }
        tabs={[
          { href: "#mission", label: "Our mission" },
          { href: "#values", label: "Our values" },
          { href: "#leaders", label: "Our leaders" },
          { href: "#global", label: "RCN Global" },
        ]}
      />
      <div className="wrap">
        <PhotoStrip items={[photos.worshipNight, photos.apostleBoston, photos.choir, photos.bostonPrayer]} />
      </div>

      <div className="mt-16 md:mt-24">
        <ExpandingReel video="conference" label="Towards the rebirth of apostolic Christianity">
          <p className="mono paren mb-5 text-white/80">our vision</p>
          <p className="display max-w-[16ch] text-[clamp(44px,8vw,128px)] leading-[0.86]">
            Towards the rebirth of <span className="text-accent">apostolic</span> Christianity.
          </p>
        </ExpandingReel>
      </div>

      <Split
        id="mission"
        title={
          <>
            Our
            <br />
            <span className="text-accent">mission</span>
            <br />& vision
          </>
        }
      >
        <p className="display-soft text-[clamp(24px,2.6vw,36px)]">{site.mission}</p>
        <div className="mt-8 space-y-5 text-[17px] text-ink/85">
          {mission.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div className="mt-12">
          <p className="mono paren mb-4 text-accent-ink">three instruments · one calling</p>
          <Rows items={instruments.map((x) => ({ title: x.label, body: x.title }))} />
        </div>
        <Link href="/our-mission" className="mono-link mt-8 inline-block">
          Read our mission
        </Link>
      </Split>

      <section id="values" aria-labelledby="values-h" className="scroll-mt-28 py-20 md:py-28">
        <div className="wrap">
          <h2 id="values-h" className="display mb-10 text-[clamp(44px,6.4vw,96px)]">
            Our <span className="text-accent">values</span>
          </h2>
          <Rows items={coreValues.map((v) => ({ title: v }))} />
          <Link href="/our-values" className="mono-link mt-8 inline-block">
            Our values
          </Link>
        </div>
      </section>

      <section id="leaders" aria-labelledby="lead-h" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid items-end gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="lead-h" className="display text-[clamp(44px,6.4vw,96px)]">
              Our <span className="text-accent">leaders</span>
            </h2>
            <p className="mt-5 max-w-md text-muted">
              {setMan.name}, Set Man of Remnant Christian Network; {networkLeaders[1].name}, Lead Pastor of RCN North America; and the Pointmen of every branch.
            </p>
            <Link href="/leadership" className="mono-link mt-8 inline-block">
              Meet the leaders
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[networkLeaders[0].photo, networkLeaders[1].photo, ...leaders.slice(0, 1).map((l) => l.photo!)].map((src, i) => (
              <div key={src + i} className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
                <Image src={src} alt="" fill sizes="20vw" className="bw object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="global" aria-labelledby="global-h" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="mono paren mb-5 text-accent-ink">global network</p>
            <h2 id="global-h" className="display text-[clamp(44px,6vw,92px)]">
              Part of <span className="text-accent">RCN Global</span>
            </h2>
            <p className="mt-6 max-w-md text-muted">
              Remnant Christian Network has churches across Nigeria, Africa, Europe and North America. RCN North America is the network hub for every branch in the United States and Canada.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a href={site.links.rcnGlobal} target="_blank" rel="noopener noreferrer" className="mono-link">
                rcnglobal.org
              </a>
              <Link href="/locations" className="mono-link">
                Find a branch
              </Link>
            </div>
          </div>
          <NetworkMap tone="light" />
        </div>
      </section>
    </>
  );
}
