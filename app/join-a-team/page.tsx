import { Opener, PhotoStrip, Rows } from "@/components/v2/Bits";
import { ServeForm } from "@/components/forms/forms";
import { serveDepartments } from "@/content/words";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join a Team | Serve at Your Branch or on the Network Team",
  description:
    "Serve with RCN North America: worship, protocol, hospitality, children or media at your branch, or the tech & systems team behind the whole network.",
  path: "/join-a-team",
  ogTitle: "Join a team",
  ogImage: "conference",
});

const teams: { title: string; body: string }[] = [
  { title: "Worship", body: "Singers and musicians who lead the congregation into God's presence." },
  { title: "Protocol", body: "Order, ushering and care for guests and ministers at every gathering." },
  { title: "Hospitality", body: "Welcome, refreshments and the table where community happens." },
  { title: "Children", body: "Teaching and caring for the next generation, with a screened team." },
  { title: "Media", body: "Photography, video and livestream for your branch." },
  { title: "Tech & Systems", body: "The network team: livestreams, this website, forms, data and the tools every branch runs on." },
];

export default async function JoinATeam({ searchParams }: { searchParams: Promise<{ team?: string }> }) {
  const { team } = await searchParams;
  const preset = teams.find((t) => t.title === team)?.title;
  return (
    <>
      <Opener
        kicker="serve"
        title={
          <>
            Join a <span className="text-accent">team</span>
          </>
        }
        sub={<span>There&apos;s a place for your gifts.</span>}
      />
      <div className="wrap">
        <PhotoStrip items={[photos.choir, photos.stageTeam, photos.orlandoStage, photos.worshipLeader]} />
      </div>

      <section aria-labelledby="teams-h" className="py-20 md:py-28">
        <div className="wrap">
          <h2 id="teams-h" className="mono paren mb-6 text-accent-ink">
            choose a team
          </h2>
          <Rows items={teams.map((t) => ({ title: t.title, body: t.body, href: `/join-a-team?team=${encodeURIComponent(t.title)}#sign-up` }))} />
        </div>
      </section>

      <section id="sign-up" aria-labelledby="form-h" className="scroll-mt-24 border-t border-ink/15 bg-surface py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="form-h" className="display text-[clamp(40px,5.6vw,84px)]">
              I&apos;d like
              <br />
              <span className="text-accent">to serve</span>
            </h2>
            <p className="mt-6 max-w-sm text-muted">Tell us where. A team lead from your branch (or the network team, for Tech &amp; Systems) will reach out with next steps.</p>
          </div>
          <ServeForm key={preset ?? "none"} team={preset} departments={serveDepartments} />
        </div>
      </section>
    </>
  );
}
