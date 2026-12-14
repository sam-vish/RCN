import Image from "next/image";
import Link from "next/link";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { PlayTrigger } from "@/components/motion/VideoModal";
import { Icon } from "@/components/ui";
import { BranchFinder } from "@/components/map/BranchFinder";
import { GatheringTicker } from "@/components/home/GatheringTicker";
import { Carousel } from "@/components/home/Carousel";
import { QuoteBand } from "@/components/home/QuoteBand";
import { Kinetic } from "@/components/v2/Kinetic";
import { ScrubText } from "@/components/v2/ScrubText";
import { HorizontalStatement } from "@/components/v2/HorizontalStatement";
import { LocationsStory } from "@/components/v2/LocationsStory";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { branches, featuredSlugs } from "@/content/branches";
import { instruments, networkLeaders } from "@/content/words";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { formatEventDate, pastGatherings } from "@/content/events";
import { getEvents } from "@/lib/events";
import { formatDate, formatDuration, getLibrary } from "@/lib/sermons";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "RCN North America | Apostolic Churches Across the US & Canada",
  absolute: true,
  description:
    "Remnant Christian Network North America: striving for the rebirth of Apostolic Christianity. Find an RCN branch near you, plan a visit, and watch messages from Apostle Arome Osayi.",
  path: "/",
});

/** A black-and-white photo tile for the collages. */
function Tile({ src, alt, sizes, className = "", k = 0.1, priority }: { src: string; alt: string; sizes: string; className?: string; k?: number; priority?: boolean }) {
  return (
    <div className={`drift absolute overflow-hidden ${className}`} style={{ ["--k" as string]: k }}>
      <Image src={src} alt={alt} fill sizes={sizes} className="bw object-cover" priority={priority} quality={70} />
    </div>
  );
}

export default async function Home() {
  const [library, events] = await Promise.all([getLibrary(), getEvents()]);
  const latest = library.filter((s) => s.speaker === "Apostle Arome Osayi").slice(0, 6);
  const [feature, ...recent] = latest;
  const conference = events.find((e) => e.slug === "marching-orders");
  const pointmen = branches
    .flatMap((b) => b.leaders.filter((l) => /point/i.test(l.title)).map((l) => ({ ...l, branch: b })))
    .sort((a, b) => Number(featuredSlugs.includes(b.branch.slug)) - Number(featuredSlugs.includes(a.branch.slug)));

  return (
    <>
      {/* 1 · Hero: kinetic headline over a drifting black-and-white collage */}
      <section className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          {/* Stills sit under the headline (the inverting text reads over them); the moving tile
              stays clear of the text so the blend isn't recomposited on every video frame. */}
          <Tile src={photos.ballroom.src} alt="" sizes="30vw" className="right-[7%] top-[12%] h-[34%] w-[30%]" k={0.18} priority />
          <Tile src={photos.singer.src} alt="" sizes="22vw" className="right-[30%] top-[50%] h-[24%] w-[19%]" k={0.08} />
          <Tile src={photos.bostonPrayer.src} alt="" sizes="16vw" className="left-[-2%] top-[40%] h-[22%] w-[15%]" k={0.24} />
          <div className="drift bw absolute bottom-[5%] right-[3%] h-[26%] w-[22%] overflow-hidden" style={{ ["--k" as string]: 0.14 }}>
            <LoopVideo name="hero" className="absolute inset-0" />
          </div>
          <div className="rule-v absolute bottom-0 left-[58%] top-[18%]" />
        </div>

        <div className="wrap relative">
          <p className="mono flex flex-wrap items-center gap-x-3 text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> Remnant Christian Network · North America
          </p>
          <h1 className="display mt-6 max-w-[14ch] text-[clamp(52px,9.4vw,156px)] leading-[0.86]">
            <Kinetic text="Striving for the rebirth of apostolic Christianity." accent={["apostolic"]} blend />
          </h1>

          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1fr_minmax(0,440px)] md:items-end">
            <div>
              <p className="max-w-md text-lg text-ink/80 md:text-xl">{site.intro}</p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                <Link href="/locations" className="mono-link">
                  Find a gathering
                </Link>
                {feature && (
                  <PlayTrigger id={feature.id} title={feature.title} className="mono-link">
                    Watch the latest
                  </PlayTrigger>
                )}
                <OtherBranches className="mono-link">Other branches</OtherBranches>
              </div>
            </div>
            <div className="relative rounded-[24px] border border-ink/12 bg-surface p-4 md:p-5">
              <p className="mono paren mb-3 text-accent-ink">find your branch</p>
              <BranchFinder />
            </div>
          </div>

          {/* Phones: a two-photo strip instead of the floating collage */}
          <div className="mt-10 grid grid-cols-[1.4fr_1fr] gap-2 md:hidden" aria-hidden>
            <div className="bw relative aspect-[4/3] overflow-hidden">
              <LoopVideo name="hero" mobileName="hero-mobile" className="absolute inset-0" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={photos.singer.src} alt="" fill sizes="40vw" className="bw object-cover" />
            </div>
          </div>
        </div>
      </section>

      <GatheringTicker />

      {/* 2 · Mission: lights up word by word as you read */}
      <section aria-labelledby="mission-h" className="relative py-24 md:py-36">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-2">
            <h2 id="mission-h" className="mono paren text-accent-ink">
              our mission
            </h2>
            {/* Vertical rail: the network's verse */}
            <p aria-hidden className="mono mt-10 hidden text-muted md:block" style={{ writingMode: "vertical-rl" }}>
              Take root downward · bear fruit upward · Isaiah 37:31
            </p>
          </div>
          <div className="md:col-span-10">
            <ScrubText
              text={site.mission}
              accent={["apostles", "prayer,", "Word,", "fellowship."]}
              className="display-soft text-[clamp(30px,4.6vw,72px)] leading-[1.04]"
            />
            <div className="mt-12 grid gap-3 sm:grid-cols-[1.3fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={photos.hall.src} alt={photos.hall.alt} fill sizes="(min-width: 768px) 45vw, 92vw" className="bw object-cover" quality={70} />
              </div>
              <div className="grid gap-3">
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                  <Image src={photos.prayerMinistry.src} alt={photos.prayerMinistry.alt} fill sizes="(min-width: 768px) 30vw, 92vw" className="bw object-cover object-top" quality={70} />
                </div>
                <Link href="/our-mission" className="mono-link self-end">
                  More about RCN
                </Link>
              </div>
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
          photos.ballroom,
        ]}
      />

      {/* 4 · Locations story */}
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

      {/* 5 · Messages, as a programme listing */}
      {feature && (
        <section aria-labelledby="msg-h" className="border-t border-ink/15 py-24 md:py-32">
          <div className="wrap">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono paren mb-5 text-accent-ink">teaching archive</p>
                <h2 id="msg-h" className="display text-[clamp(44px,7vw,112px)]">
                  Latest <span className="text-accent">message</span>
                </h2>
              </div>
              <Link href="/sermons" className="mono-link">
                Open the library · 1,000+ messages
              </Link>
            </div>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <PlayTrigger id={feature.id} title={feature.title} className="bw-hover group block">
                <div className="relative aspect-video overflow-hidden bg-night">
                  <Image src={`https://i.ytimg.com/vi/${feature.id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 55vw, 92vw" className="bw object-cover" quality={75} />
                  <span className="absolute bottom-5 left-5 grid h-16 w-16 place-items-center rounded-full bg-accent text-white transition-transform group-hover:scale-110">
                    <Icon name="play" className="ml-1 h-7 w-7" />
                  </span>
                </div>
                <p className="display mt-6 text-[clamp(26px,2.8vw,40px)] group-hover:text-accent-ink">{feature.title}</p>
                <p className="mono mt-3 text-muted">
                  {feature.speaker} · {formatDate(feature.date)}
                  {feature.duration ? ` · ${formatDuration(feature.duration)}` : ""}
                </p>
              </PlayTrigger>
              <ol className="border-t border-ink/15">
                {recent.slice(0, 5).map((s, i) => (
                  <li key={s.id} className="border-b border-ink/15">
                    <PlayTrigger id={s.id} title={s.title} className="bw-hover group grid grid-cols-[auto_1fr_96px] items-center gap-4 py-4">
                      <span className="mono text-muted">0{i + 2}</span>
                      <span>
                        <span className="line-clamp-2 font-semibold leading-snug group-hover:text-accent-ink">{s.title}</span>
                        <span className="mono mt-1 block text-muted">
                          {formatDate(s.date)}
                          {s.duration ? ` · ${formatDuration(s.duration)}` : ""}
                        </span>
                      </span>
                      <span className="relative aspect-video overflow-hidden bg-night">
                        <Image src={`https://i.ytimg.com/vi/${s.id}/mqdefault.jpg`} alt="" fill sizes="96px" className="bw object-cover" />
                      </span>
                    </PlayTrigger>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* 6 · National gathering */}
      <section aria-labelledby="mo-h" className="on-night relative overflow-hidden bg-night text-on-night">
        <div className="bw absolute inset-0 opacity-60">
          <LoopVideo name="conference" className="absolute inset-0" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-night/20" />
        <div className="wrap relative grid gap-12 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="mono paren mb-5 text-gold">national conference</p>
            <h2 id="mo-h" className="display text-[clamp(52px,9vw,150px)] leading-[0.86]">
              Marching
              <br />
              <span className="text-accent">orders.</span>
            </h2>
            <p className="mt-6 max-w-lg text-on-night/85">
              RCN North America&apos;s national conference. {conference?.sample ? "Next dates to be announced." : ""} Watch the most recent sessions while you wait.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/events/marching-orders" className="mono-link">
                Conference page
              </Link>
              <Link href="/events" className="mono-link">
                All events
              </Link>
            </div>
          </div>
          <ul className="border-t border-on-night/20">
            {pastGatherings.map((p) => (
              <li key={p.slug} className="border-b border-on-night/20">
                <PlayTrigger id={p.videos[0].id} title={`${p.title}: ${p.videos[0].label}`} className="group flex items-baseline justify-between gap-4 py-4">
                  <span className="font-semibold group-hover:text-accent">{p.title}</span>
                  <span className="mono shrink-0 text-on-night/60">{formatEventDate(p)}</span>
                </PlayTrigger>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 · Leadership */}
      <section aria-labelledby="lead-h" className="py-24 md:py-32">
        <div className="wrap">
          <p className="mono paren mb-5 text-accent-ink">our leaders</p>
          <h2 id="lead-h" className="display mb-12 text-[clamp(44px,7vw,112px)]">
            Leadership
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {networkLeaders.map((l) => (
              <div key={l.name} className="bw-hover group grid grid-cols-[140px_1fr] items-end gap-6 border-t border-ink/15 pt-6 sm:grid-cols-[200px_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
                  <Image src={l.photo} alt={l.name} fill sizes="200px" className="bw object-cover object-top" />
                </div>
                <div>
                  <p className="display text-[clamp(28px,3vw,44px)]">{l.name}</p>
                  <p className="mono mt-3 text-muted">{l.title}</p>
                  {l.name.includes("Arome") && (
                    <a href={site.links.aao} target="_blank" rel="noopener noreferrer" className="mono-link mt-5 inline-block">
                      aromeosayi.org
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="display text-[32px]">Pointmen</h3>
            <Carousel label="pointmen">
              {pointmen.map((l) => (
                <li key={l.name} className="w-[200px] shrink-0 snap-start md:w-[230px]">
                  <Link href={`/branches/${l.branch.slug}`} className="bw-hover group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
                      {l.photo && <Image src={l.photo} alt={l.name} fill sizes="230px" className="bw object-cover object-top" />}
                    </div>
                    <p className="mt-3 font-semibold leading-tight group-hover:text-accent-ink">{l.name}</p>
                    <p className="mono mt-1 text-muted">{l.branch.city}</p>
                  </Link>
                </li>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* 8 · Lead Pastor */}
      <QuoteBand />

      {/* 9 · Ways in: big rows */}
      <section aria-label="Get involved" className="py-24 md:py-32">
        <div className="wrap">
          <p className="mono paren mb-8 text-accent-ink">come as you are</p>
          <ul className="border-t border-ink/15">
            {[
              { href: "/locations", big: "Plan a visit", note: "Pick a branch and a gathering. We'll send the address, the time and what to expect." },
              { href: "/join-a-team", big: "Join a team", note: "Worship, protocol, hospitality, children, media, and the tech & systems team." },
              { href: "/giving", big: "Give", note: "Partner with the gospel in North America, nationally or through your branch." },
            ].map((r) => (
              <li key={r.href} className="border-b border-ink/15">
                <Link href={r.href} className="group grid items-center gap-3 py-8 md:grid-cols-[1fr_minmax(0,380px)_auto] md:gap-10 md:py-10">
                  <span className="display text-[clamp(44px,8vw,128px)] transition-colors group-hover:text-accent">{r.big}</span>
                  <span className="text-muted">{r.note}</span>
                  <span className="hidden h-16 w-16 place-items-center rounded-full border border-ink/20 transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white md:grid">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
