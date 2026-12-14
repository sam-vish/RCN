import Image from "next/image";
import Link from "next/link";
import { Opener } from "@/components/v2/Bits";
import { HeroVideo } from "@/components/v2/HeroVideo";
import { PlayTrigger } from "@/components/motion/VideoModal";
import { Icon } from "@/components/ui";
import { branches } from "@/content/branches";
import { site } from "@/content/site";
import { getAllBranches } from "@/lib/branch-content";
import { isActive, meetingTime, recurrenceLabel, tzAbbr } from "@/lib/schedule";
import { formatDate, formatDuration, getLibrary } from "@/lib/sermons";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "Join Online | Messages, Livestreams & Online Prayer",
  description:
    "Join RCN North America online: the latest messages from Apostle Arome Osayi, branch livestreams, and online prayer gatherings across the network.",
  path: "/online",
  ogTitle: "Join online",
});

const channels = [
  { name: "Apostle Arome Osayi", sub: "Messages, conferences and livestreams", href: site.links.youtube, icon: "youtube" },
  { name: "RCN North America", sub: "National gatherings like Marching Orders", href: `https://www.youtube.com/channel/${site.networkChannelId}`, icon: "youtube" },
  { name: "Telegram", sub: "t.me/Apostlearome", href: site.links.telegram, icon: "telegram" },
  { name: "Rumble", sub: "Messages, mirrored", href: site.links.rumble, icon: "video" },
];

export default async function OnlinePage() {
  const [library, all] = await Promise.all([getLibrary(), getAllBranches()]);
  const [latest, ...recent] = library.filter((s) => s.speaker === "Apostle Arome Osayi").slice(0, 7);
  // Every online gathering the branches publish (Zoom prayer lines, Bible studies…).
  const online = all.flatMap((b) => b.meetings.filter((m) => m.online && isActive(m)).map((m) => ({ b, m })));
  const branchChannels = branches.filter((b) => b.socials.youtube);

  return (
    <>
      <Opener
        kicker="digital community"
        title={
          <>
            Join <span className="text-accent">online</span>
          </>
        }
        sub={
          <>
            <span>Messages</span>
            <span className="text-accent">Livestreams</span>
            <span>Prayer</span>
          </>
        }
      >
        <p className="mt-8 max-w-2xl text-lg text-muted">Can&apos;t make it in person this week? Watch the latest message, join a prayer line with one of the branches, and find your branch when you&apos;re ready.</p>
      </Opener>

      {latest && (
        <section aria-labelledby="latest-h" className="pb-20 md:pb-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 id="latest-h" className="display text-[clamp(28px,3vw,44px)] text-accent">
                  Latest message
                </h2>
                <PlayTrigger id={latest.id} title={latest.title} className="mono-link">
                  Watch with sound
                </PlayTrigger>
              </div>
              <HeroVideo id={latest.id} title={latest.title} duration={latest.duration} />
              <p className="display mt-5 text-[clamp(22px,2.2vw,32px)]">{latest.title}</p>
              <p className="mono mt-2 text-muted">
                {latest.speaker} · {formatDate(latest.date)}
                {latest.duration ? ` · ${formatDuration(latest.duration)}` : ""}
              </p>
            </div>
            <div>
              <p className="mono paren mb-4 text-accent-ink">this week</p>
              <ol className="border-t border-ink/15">
                {recent.map((s, i) => (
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
              <Link href="/sermons" className="mono-link mt-6 inline-block">
                The full library · 1,000+ messages
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Pray online */}
      <section aria-labelledby="pray-h" className="on-night bg-night py-20 text-on-night md:py-28">
        <div className="wrap">
          <p className="mono paren mb-5 text-gold">across the network</p>
          <h2 id="pray-h" className="display text-[clamp(44px,6.4vw,96px)]">
            Pray with us <span className="text-accent">online</span>
          </h2>
          <p className="mt-5 max-w-xl text-on-night-muted">Online gatherings the branches run through the week. Anyone can join.</p>
          <ul className="mt-12 border-t border-on-night/20">
            {online.map(({ b, m }) => (
              <li key={b.slug + m.title} className="grid items-baseline gap-x-6 gap-y-2 border-b border-on-night/20 py-5 md:grid-cols-[1.3fr_1fr_1fr_auto]">
                <span>
                  <span className="display block text-[clamp(22px,2.2vw,32px)]">{m.title}</span>
                  <span className="mono text-on-night/60">{b.shortName}</span>
                </span>
                <span className="text-on-night/85">{recurrenceLabel(m)}</span>
                <span className="text-on-night/85">
                  {meetingTime(m)} {m.start ? tzAbbr(m.timezone) : ""}
                </span>
                {m.online?.url ? (
                  <a href={m.online.url} target="_blank" rel="noopener noreferrer" className="mono-link">
                    Join
                  </a>
                ) : (
                  <Link href={`/branches/${b.slug}#connect`} className="mono-link">
                    Get the link
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where to watch */}
      <section aria-labelledby="where-h" className="py-20 md:py-28">
        <div className="wrap">
          <h2 id="where-h" className="display mb-10 text-[clamp(44px,6.4vw,96px)]">
            Where to <span className="text-accent">watch</span>
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {channels.map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 border border-ink/15 bg-surface p-6 transition-colors hover:border-accent">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-on-night transition-colors group-hover:bg-accent">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="display block text-[clamp(22px,2.2vw,30px)]">{c.name} ↗</span>
                    <span className="text-muted">{c.sub}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mono paren mb-4 mt-14 text-accent-ink">branch channels</p>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {branchChannels.map((b) => (
              <li key={b.slug}>
                <a href={b.socials.youtube} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-3.5">
                  <span className="font-semibold uppercase tracking-[0.02em] group-hover:text-accent-ink">{b.shortName}</span>
                  <span className="mono text-muted">YouTube ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
