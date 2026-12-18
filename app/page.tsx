import Link from "next/link";
import { GatheringTicker } from "@/components/home/GatheringTicker";
import { LatestMessage } from "@/components/home/LatestMessage";
import { Kinetic } from "@/components/v2/Kinetic";
import { ScrubText } from "@/components/v2/ScrubText";
import { HeroImages } from "@/components/v2/HeroImages";
import { Instruments } from "@/components/v2/Instruments";
import { ExpandingReel } from "@/components/v2/ExpandingReel";
import { FilmStrip } from "@/components/v2/FilmStrip";
import { LocationsStory } from "@/components/v2/LocationsStory";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { instruments } from "@/content/words";
import { filmStrip, heroPhotos } from "@/content/photos";
import { site } from "@/content/site";
import { getLibrary } from "@/lib/sermons";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "RCN North America | Apostolic Churches Across the US & Canada",
  absolute: true,
  description:
    "Remnant Christian Network North America: striving for the rebirth of Apostolic Christianity. Find an RCN branch near you, plan a visit, and watch messages from Apostle Arome Osayi.",
  path: "/",
});

/**
 * Home is the front door, not the whole house: who we are, the latest message, the three
 * instruments, and where to find us. Everything else has its own page.
 */
export default async function Home() {
  const library = await getLibrary();
  const latest = library.find((s) => s.speaker === "Apostle Arome Osayi");

  return (
    <>
      {/* 1 · Hero: the headline alone in the middle column, a small collage of frames either side of
          it, and the latest message underneath. On phones: headline, frames, latest message. */}
      <section aria-labelledby="hero-h" className="pb-14 pt-[calc(var(--header-h)+28px)] md:pb-16 md:pt-[calc(var(--header-h)+24px)]">
        <div className="wrap">
          <div className="grid grid-cols-2 items-center gap-x-2 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,5.2fr)_minmax(0,1fr)] md:gap-x-6 lg:gap-x-8">
            <div className="col-span-2 text-center [container-type:inline-size] md:col-span-1 md:col-start-2 md:row-start-1">
              {/* Sized to the column (cqw), so the longest line always fits beside the frames. */}
              <h1 id="hero-h" className="display text-[12.7cqw] leading-[0.9]">
                <Kinetic text={"Striving for\nthe rebirth of\napostolic\nChristianity."} accent={["apostolic"]} />
              </h1>
              <p className="mx-auto mt-7 max-w-md text-lg text-ink/80 md:text-xl">{site.intro}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3">
                <Link href="/visit" className="mono-link">
                  Plan your visit
                </Link>
                <Link href="/online" className="mono-link">
                  Join online
                </Link>
                <OtherBranches className="mono-link">Other branches</OtherBranches>
              </div>
            </div>
            <HeroImages photos={heroPhotos.left} side="left" className="md:col-start-1 md:row-start-1" />
            <HeroImages photos={heroPhotos.right} side="right" className="md:col-start-3 md:row-start-1" />
          </div>

          {latest && <LatestMessage id={latest.id} title={latest.title} className="mx-auto mt-10 max-w-xl md:mt-8" />}
        </div>
      </section>

      <GatheringTicker />

      {/* 1b · The doors open: footage grows from a window to full bleed */}
      <ExpandingReel video="hero" mobileVideo="hero-mobile" label="Welcome home">
        <p className="mono paren mb-5 text-white/80">welcome home</p>
        <p className="display max-w-[15ch] text-[clamp(44px,8vw,128px)] leading-[0.86]">
          One family. <span className="text-accent">Many cities.</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-white">
          <Link href="/visit" className="mono-link">
            Plan your visit
          </Link>
          <Link href="/locations" className="mono-link">
            Find a branch
          </Link>
        </div>
      </ExpandingReel>

      {/* 2 · Who we are, in one sentence */}
      <section aria-labelledby="mission-h" className="relative py-24 md:py-36">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-2">
            <h2 id="mission-h" className="mono paren text-accent-ink">
              our mission
            </h2>
            <p aria-hidden className="mono mt-10 hidden text-muted md:block" style={{ writingMode: "vertical-rl" }}>
              Take root downward · bear fruit upward · Isaiah 37:31
            </p>
          </div>
          <div className="md:col-span-10">
            <ScrubText text={site.mission} accent={["apostles", "prayer,", "Word,", "fellowship."]} className="display-soft text-[clamp(30px,4.6vw,72px)] leading-[1.04]" />
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/our-mission" className="mono-link">
                Our mission
              </Link>
              <Link href="/about-us" className="mono-link">
                About RCN
              </Link>
              <Link href="/leadership" className="mono-link">
                Our leaders
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · The three instruments: one pinned spread; the words on the left, a framed window on
          the right where each clip slides in over the last */}
      <Instruments
        items={[
          { ...instruments[0], label: "Prayer", video: "prayer", href: "/prayer", cta: "Send a prayer request" },
          { ...instruments[1], label: "The Word", video: "conference", href: "/sermons", cta: "Watch messages" },
          { ...instruments[2], label: "Breaking of bread", video: "fellowship", href: "/visit", cta: "Plan your visit" },
        ]}
      />

      {/* 3b · Life in the network: lots of faces, moving */}
      <section aria-labelledby="life-h" className="pt-24 md:pt-32">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="life-h" className="display text-[clamp(40px,6vw,96px)]">
            Life in the <span className="text-accent">network</span>
          </h2>
          <Link href="/gallery" className="mono-link">
            Gallery
          </Link>
        </div>
        <FilmStrip photos={filmStrip} label="Photos from RCN gatherings across North America" />
      </section>

      {/* 4 · Where to find us */}
      <section aria-labelledby="loc-h" className="py-24 md:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono paren mb-5 text-accent-ink">locations</p>
              <h2 id="loc-h" className="display text-[clamp(44px,7vw,112px)]">
                Find your
                <br />
                <span className="text-accent">branch.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/locations" className="mono-link">
                Find the nearest
              </Link>
              <OtherBranches className="mono-link">Other branches</OtherBranches>
            </div>
          </div>
          <LocationsStory />
        </div>
      </section>
    </>
  );
}
