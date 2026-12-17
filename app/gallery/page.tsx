import { ButtonLink, PageHeader, Pending } from "@/components/ui";
import { galleryGroups } from "@/content/photos";
import { getAlbums } from "@/lib/published";
import { pageMetadata } from "@/lib/seo";
import { Lightbox } from "@/components/motion/Lightbox";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Gallery | Moments from Our Gatherings",
  description: "Recap photos and video from RCN North America conferences and national events, curated by our media team.",
  path: "/gallery",
  ogTitle: "Moments from our gatherings",
});

export default async function GalleryPage() {
  const albums = await getAlbums();
  return (
    <>
      <PageHeader kicker="Gallery" title="Moments from our gatherings" intro="Faces and rooms from RCN conferences and branches across North America. Open any photo to see it in full colour." />
      <section className="py-14 md:py-20">
        <div className="wrap">
          {albums.length ? (
            <div className="space-y-16">
              {albums.map((a) => (
                <article key={a.id}>
                  <h2 className="display text-[31px]">{a.title}</h2>
                  {a.event_date && <p className="text-muted">{new Date(a.event_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>}
                  <Lightbox items={a.items.map((x) => ({ src: x.url, alt: x.alt ?? a.title }))} />
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-20 md:space-y-28">
              {galleryGroups.map((g) => (
                <section key={g.title} aria-label={g.title}>
                  <div className="flex items-baseline justify-between gap-6 border-t border-ink/20 pt-5">
                    <h2 className="display text-[clamp(30px,4.4vw,64px)]">{g.title}</h2>
                    <p className="mono shrink-0 text-muted">{g.photos.length} photos</p>
                  </div>
                  <Lightbox items={g.photos} />
                </section>
              ))}
              <div className="flex flex-wrap items-center gap-4">
                <ButtonLink href="/locations">Come to a gathering</ButtonLink>
                <Pending>Stills are from RCN&apos;s own livestreams and website. Swap for the media team&apos;s photos when they arrive.</Pending>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

