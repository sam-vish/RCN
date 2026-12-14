import Link from "next/link";
import { Opener, PhotoStrip, Rows } from "@/components/v2/Bits";
import { Pending } from "@/components/ui";
import { coreValues } from "@/content/words";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Values | Dedication, Excellence, Resilience, Faithfulness",
  description: "The seven core values RCN North America abides by: Dedication, Excellence, Resilience, Faithfulness, Accountability, Forbearance and Righteousness.",
  path: "/our-values",
  ogTitle: "Our values",
});

export default function OurValues() {
  return (
    <>
      <Opener
        kicker="we abide by"
        title={
          <>
            Our <span className="text-accent">values</span>
          </>
        }
        sub={<span>Seven values. Every branch.</span>}
      />
      <section className="pb-16">
        <div className="wrap">
          <Rows items={coreValues.map((v) => ({ title: v }))} />
          <Pending className="mt-6">A one-line description for each value, in the ministry&apos;s words, so each row can say what it means in practice.</Pending>
        </div>
      </section>
      <div className="wrap pb-24 md:pb-32">
        <PhotoStrip items={[photos.choir, photos.celebration, photos.worshipLeader, photos.stageTeam]} />
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/our-mission" className="mono-link">
            Our mission
          </Link>
          <Link href="/join-a-team" className="mono-link">
            Join a team
          </Link>
          <Link href="/locations" className="mono-link">
            Find a branch
          </Link>
        </div>
      </div>
    </>
  );
}
