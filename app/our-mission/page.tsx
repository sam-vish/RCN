import Link from "next/link";
import { Opener, PhotoStrip, Rows, Split } from "@/components/v2/Bits";
import { ScrubText } from "@/components/v2/ScrubText";
import { instruments, mission, setMan } from "@/content/words";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Mission | Restoring the Apostolic Order",
  description:
    "Remnant Christian Network exists to restore the apostolic order and Christianity as it was in the days of the first apostles, through prayer, the Word and the breaking of bread.",
  path: "/our-mission",
  ogTitle: "Our mission",
});

export default function OurMission() {
  return (
    <>
      <Opener
        kicker="about rcn"
        title={
          <>
            Our <span className="text-accent">mission</span>
          </>
        }
        sub={
          <>
            <span>Prayer</span>
            <span className="text-accent">The Word</span>
            <span>Breaking of bread</span>
          </>
        }
      />
      <div className="wrap">
        <PhotoStrip items={[photos.hall, photos.prayerMinistry, photos.listening, photos.bostonPrayer]} />
      </div>

      <section className="py-24 md:py-32">
        <div className="wrap">
          <ScrubText text={site.mission} accent={["apostles", "prayer,", "Word,", "fellowship."]} className="display-soft max-w-6xl text-[clamp(30px,4.6vw,70px)] leading-[1.05]" />
        </div>
      </section>

      <Split
        id="mandate"
        title={
          <>
            The
            <br />
            <span className="text-accent">mandate</span>
          </>
        }
      >
        <div className="space-y-6 text-lg text-ink/85">
          {mission.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <figure className="mt-12 border-t border-ink/20 pt-8">
          <blockquote className="display text-[clamp(26px,3vw,40px)] leading-[1]">
            Towards the rebirth of <span className="text-accent">Apostolic Christianity.</span>
          </blockquote>
          <figcaption className="mono mt-3 text-muted">{setMan.name} · {setMan.role}</figcaption>
        </figure>
      </Split>

      <section aria-labelledby="inst-h" className="pb-24 md:pb-32">
        <div className="wrap">
          <h2 id="inst-h" className="mono paren mb-6 text-accent-ink">
            three instruments · one calling
          </h2>
          <Rows items={instruments.map((x) => ({ title: x.label, body: x.body }))} />
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/our-values" className="mono-link">
              Our values
            </Link>
            <Link href="/locations" className="mono-link">
              Find a branch
            </Link>
            <Link href="/about-us" className="mono-link">
              About RCN North America
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
