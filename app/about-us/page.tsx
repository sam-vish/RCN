import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui";
import { NetworkMap } from "@/components/map/NetworkMap";
import { QuoteBand } from "@/components/home/QuoteBand";
import { HorizontalStatement } from "@/components/v2/HorizontalStatement";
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
  const leaders = branches.flatMap((b) => b.leaders.map((l) => ({ ...l, branch: b })));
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
          { href: "#set-man", label: "Our Set Man" },
          { href: "#global", label: "RCN Global" },
        ]}
      />
      <div className="wrap">
        <PhotoStrip items={[photos.worshipNight, photos.apostleBoston, photos.choir, photos.bostonPrayer]} />
      </div>

      <div className="mt-20 md:mt-28">
        <HorizontalStatement
          phrases={["Towards the rebirth", "of apostolic", "Christianity."]}
          mosaic={[photos.ballroom, photos.singer, photos.hall, photos.listening, photos.orlandoLights, photos.celebration, photos.yahweh, photos.prayerMinistry, photos.bostonCrowd, photos.worship, photos.stageTeam, photos.choir]}
          height={300}
        />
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

      <QuoteBand />

      <section id="leaders" aria-labelledby="lead-h" className="scroll-mt-28 py-20 md:py-28">
        <div className="wrap">
          <h2 id="lead-h" className="display mb-12 text-[clamp(44px,6.4vw,96px)]">
            Our <span className="text-accent">leaders</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {networkLeaders.map((l) => (
              <div key={l.name} className="bw-hover grid grid-cols-[140px_1fr] items-end gap-6 border-t border-ink/20 pt-6 sm:grid-cols-[200px_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
                  <Image src={l.photo} alt={l.name} fill sizes="200px" className="bw object-cover object-top" />
                </div>
                <div>
                  <p className="display text-[clamp(28px,3vw,44px)]">{l.name}</p>
                  <p className="mono mt-3 text-muted">{l.title}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {leaders.map((l) => (
              <li key={l.name + l.branch.slug}>
                <Link href={`/branches/${l.branch.slug}`} className="bw-hover group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
                    {l.photo && <Image src={l.photo} alt={l.name} fill sizes="(min-width: 1024px) 18vw, 45vw" className="bw object-cover object-top" />}
                  </div>
                  <p className="mt-3 font-semibold leading-tight group-hover:text-accent-ink">{l.name}</p>
                  <p className="mono mt-1 text-muted">{l.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="set-man" aria-labelledby="setman-h" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/gatherings/white-suit.jpg" alt="Apostle Arome Osayi ministering" fill sizes="(min-width: 1024px) 40vw, 92vw" className="bw object-cover" />
          </div>
          <div>
            <p className="mono paren mb-5 text-accent-ink">our set man</p>
            <h2 id="setman-h" className="display text-[clamp(44px,6vw,92px)]">
              {setMan.name}
            </h2>
            <p className="mono mt-4 text-muted">{setMan.role}</p>
            <p className="display mt-10 text-[clamp(24px,2.6vw,36px)] text-accent">{setMan.line}</p>
            <ul className="mt-6 space-y-2.5">
              {setMan.facts.map((f) => (
                <li key={f} className="flex gap-3">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-accent-ink" /> {f}
                </li>
              ))}
            </ul>
            <blockquote className="mt-8 border-l-2 border-accent pl-5 text-[17px] italic text-ink/80">
              {setMan.isaiah}
              <span className="mono mt-2 block not-italic text-muted">Isaiah 37:31 (KJV)</span>
            </blockquote>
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
