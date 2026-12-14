import Link from "next/link";
import { PlayTrigger } from "@/components/motion/VideoModal";
import { GatheringTicker } from "@/components/home/GatheringTicker";
import { Kinetic } from "@/components/v2/Kinetic";
import { ScrubText } from "@/components/v2/ScrubText";
import { HeroVideo } from "@/components/v2/HeroVideo";
import { StackCards } from "@/components/v2/StackCards";
import { ExpandingReel } from "@/components/v2/ExpandingReel";
import { FilmStrip } from "@/components/v2/FilmStrip";
import { HeroPointer, HeroTile, HeroTileImage, Seal } from "@/components/v2/HeroMotion";
import { LocationsStory } from "@/components/v2/LocationsStory";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { instruments } from "@/content/words";
import { filmStrip, more } from "@/content/photos";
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
      {/* 1 · Hero: the headline among floating frames of real RCN gatherings (photos + live loops).
          Frames wipe open in sequence, drift at different speeds on scroll, and shift with the
          pointer. Video frames sit clear of the inverting headline letters (cheap to composite). */}
      <HeroPointer className="relative overflow-hidden pb-14 pt-28 md:min-h-[100svh] md:pb-16 md:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <HeroTile src={more.moWorshipHall.src} priority sizes="15vw" className="right-[31%] top-[13%] h-[19%] w-[14%]" k={0.22} z={-14} d={150} />
          <HeroTile src={more.moPraying.src} sizes="12vw" className="left-[-1.5%] top-[47%] h-[21%] w-[11%]" k={0.3} z={18} d={350} />
          <HeroTile src={more.moChoirLights.src} sizes="9vw" className="right-[21.5%] top-[10%] h-[8.5%] w-[7.5%]" k={0.12} z={8} d={500} />
          <HeroTile src={more.mgPreach.src} sizes="8vw" className="right-[2.5%] top-[11%] h-[16%] w-[7.5%]" k={0.16} z={-10} d={650} />
          <HeroTile video="band" className="bottom-[4%] right-[var(--gutter)] h-[19%] w-[17%]" k={0.08} z={12} d={800} />
          <HeroTile video="worship" className="bottom-[3%] left-[43%] h-[17%] w-[13%]" k={0.2} z={-16} d={950} />
          <HeroTile src={more.houChoir.src} sizes="9vw" className="right-[11%] top-[10%] h-[11%] w-[7%]" k={0.34} z={22} d={1100} />
          <Seal className="absolute bottom-[5%] left-[60%] h-[140px] w-[140px] text-ink" />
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
              <div className="mt-12 md:absolute md:right-[var(--gutter)] md:top-[31%] md:mt-0 md:w-[30%] lg:w-[27%]">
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

          {/* Phones: the frames as a small collage under the words */}
          <div aria-hidden className="mt-10 grid grid-cols-3 gap-2 md:hidden">
            {[more.moWorshipHall, more.moPraying, more.arrWelcome].map((p, i) => (
              <div key={p.src} className="tile-in relative aspect-[3/4] overflow-hidden rounded-[4px]" style={{ ["--d" as string]: `${200 + i * 150}ms` }}>
                <div className="absolute inset-0">
                  <HeroTileImage src={p.src} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </HeroPointer>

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

      {/* 3 · The three instruments: a deck of full-screen cards, each sliding over the last */}
      <StackCards
        kicker="Our instruments"
        cards={[
          { ...instruments[0], label: "Prayer", video: "prayer", strip: [more.moHands, more.houPraying, more.mgPrayer], href: "/prayer", cta: "Send a prayer request" },
          { ...instruments[1], label: "The Word", video: "conference", strip: [more.chadashTeaching, more.houListen, more.dalPreach], href: "/sermons", cta: "Watch messages" },
          { ...instruments[2], label: "Breaking of bread", video: "fellowship", strip: [more.arrHug, more.atlWelcome, more.moAmong], href: "/visit", cta: "Plan your visit" },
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
