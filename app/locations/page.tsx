import Link from "next/link";
import { Locator } from "@/components/map/Locator";
import { JsonLd } from "@/components/layout/JsonLd";
import { OtherBranches } from "@/components/layout/OtherBranches";
import { Opener } from "@/components/v2/Bits";
import { LocationsStory } from "@/components/v2/LocationsStory";
import { allBranchesAZ, branches } from "@/content/branches";
import { SITE_URL } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Find a Branch Near You | Apostolic Churches in the US & Canada",
  description:
    "Find a Remnant Christian Network branch near you: apostolic churches across the United States and Canada, with service times, addresses and directions.",
  path: "/locations",
  ogTitle: "Find a branch near you",
});

export default function LocationsPage() {
  const az = allBranchesAZ();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "RCN North America branches",
          itemListElement: branches.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/branches/${b.slug}`, name: b.shortName })),
        }}
      />
      <Opener
        kicker="our locations"
        title={
          <>
            Find a <span className="text-accent">branch</span>
          </>
        }
        sub={
          <>
            <span>United States</span>
            <span className="text-accent">Canada</span>
            <span>And growing</span>
          </>
        }
      >
        <p className="mt-8 max-w-2xl text-lg text-muted">
          Remnant Christian Network gathers in cities across North America. Search by city or ZIP, use your location, or browse the map, then plan your visit.
        </p>
      </Opener>

      <section className="pb-16 md:pb-24">
        <div className="wrap">
          <Locator />
        </div>
      </section>

      <section aria-labelledby="story-h" className="border-t border-ink/15 py-20 md:py-28">
        <div className="wrap">
          <h2 id="story-h" className="display mb-12 text-[clamp(44px,6.4vw,96px)]">
            Every branch,
            <br />
            <span className="text-accent">one family.</span>
          </h2>
          <LocationsStory />
        </div>
      </section>

      <section aria-labelledby="all-h" className="border-t border-ink/15 py-20">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="all-h" className="display text-[clamp(36px,4.6vw,64px)]">
              All branches <span className="text-accent">A–Z</span>
            </h2>
            <OtherBranches className="mono-link">Open the list</OtherBranches>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {az.map((b) => (
              <li key={b.name}>
                {b.slug ? (
                  <Link href={`/branches/${b.slug}`} className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-3.5">
                    <span className="font-semibold uppercase tracking-[0.02em] group-hover:text-accent-ink">{b.name}</span>
                    <span className="mono text-muted">
                      {b.city}, {b.region}
                    </span>
                  </Link>
                ) : (
                  <span className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3.5">
                    <span className="font-semibold uppercase tracking-[0.02em]">
                      {b.name} <span className="mono normal-case text-muted">· page coming soon</span>
                    </span>
                    <span className="mono text-muted">
                      {b.city}, {b.region}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
