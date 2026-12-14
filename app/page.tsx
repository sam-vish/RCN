import Image from "next/image";
import Link from "next/link";
import { PlayTrigger } from "@/components/motion/VideoModal";
import { GatheringTicker } from "@/components/home/GatheringTicker";
import { Kinetic } from "@/components/v2/Kinetic";
import { ScrubText } from "@/components/v2/ScrubText";
import { HeroVideo } from "@/components/v2/HeroVideo";
import { HorizontalStatement } from "@/components/v2/HorizontalStatement";
import { LocationsStory } from "@/components/v2/LocationsStory";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { instruments } from "@/content/words";
import { photos } from "@/content/photos";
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

/** A black-and-white photo tile for the hero collage. */
function Tile({ src, sizes, className = "", k = 0.1, priority }: { src: string; sizes: string; className?: string; k?: number; priority?: boolean }) {
  return (
    <div className={`drift absolute overflow-hidden ${className}`} style={{ ["--k" as string]: k }}>
      <Image src={src} alt="" fill sizes={sizes} className="bw object-cover" priority={priority} quality={75} />
    </div>
  );
}

/**
 * Home is the front door, not the whole house: who we are, the latest message, the three
 * instruments, and where to find us. Everything else has its own page.
 */
export default async function Home() {
  const library = await getLibrary();
  const latest = library.find((s) => s.speaker === "Apostle Arome Osayi");

  return (
    <>
      {/* 1 · Hero */}
      <section className="relative overflow-hidden pb-14 pt-28 md:min-h-[100svh] md:pb-16 md:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <Tile src={photos.ballroom.src} sizes="22vw" className="right-[24%] top-[11%] h-[21%] w-[19%]" k={0.18} priority />
          <Tile src={photos.bostonPrayer.src} sizes="16vw" className="left-[-2%] top-[46%] h-[22%] w-[15%]" k={0.24} />
          <div className="rule-v absolute bottom-0 left-[62%] top-[16%]" />
        </div>

        <div className="wrap relative">
          <p className="mono flex flex-wrap items-center gap-x-3 text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> Remnant Christian Network · North America
          </p>
          <h1 className="display mt-6 max-w-[14ch] text-[clamp(48px,8.4vw,140px)] leading-[0.86]">
            <Kinetic text="Striving for the rebirth of apostolic Christianity." accent={["apostolic"]} blend />
          </h1>

          <div className="mt-10 md:mt-12">
            <div>
              <p className="max-w-md text-lg text-ink/80 md:text-xl">{site.intro}</p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                <Link href="/visit" className="mono-link">
                  Plan your visit
                </Link>
                <Link href="/online" className="mono-link">
                  Join online
                </Link>
                <OtherBranches className="mono-link">Other branches</OtherBranches>
              </div>
            </div>

            {latest && (
              // Desktop: sits at the right beside the headline (clear of the inverting letters, so a
              // playing video never forces the blend to recomposite). Phones: in the flow.
              <div className="mt-12 md:absolute md:right-[var(--gutter)] md:top-[33%] md:mt-0 md:w-[30%] lg:w-[27%]">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <p className="display text-[clamp(26px,2.4vw,36px)] text-accent">Latest message</p>
                  <PlayTrigger id={latest.id} title={latest.title} className="mono-link shrink-0">
                    Watch now ↗
                  </PlayTrigger>
                </div>
                <HeroVideo id={latest.id} title={latest.title} duration={latest.duration} />
                <p className="mt-3 line-clamp-1 text-[15px] text-muted">{latest.title}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <GatheringTicker />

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

      {/* 3 · The three instruments, pinned and scrolled sideways */}
      <HorizontalStatement
        phrases={["Prayer.", "The Word.", "Breaking of bread."]}
        captions={instruments.map((x) => x.title.replace(/\.$/, ""))}
        mosaic={[
          photos.worshipNight,
          photos.choir,
          photos.listening,
          photos.bostonCrowd,
          photos.apostleBoston,
          photos.yahweh,
          photos.prayerMinistry,
          photos.orlandoLights,
          photos.celebration,
          photos.worship,
          photos.stageTeam,
          photos.singer,
        ]}
      />

      {/* 4 · Where to find us */}
      <section aria-labelledby="loc-h" className="py-24 md:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono paren mb-5 text-accent-ink">locations</p>
              <h2 id="loc-h" className="display text-[clamp(44px,7vw,112px)]">
                One family.
                <br />
                <span className="text-accent">Many cities.</span>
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
