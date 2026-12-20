import Link from "next/link";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Lightbox } from "@/components/Lightbox";
import { WaitlistBox } from "@/components/WaitlistBox";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { allPhotos, type Photo, type PhotoCategory } from "@/content/photos";
import { galleryNode, imageObjectNode, pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Northern Michigan Photo Gallery",
  description:
    "Photos of Lake Michigan beaches, Sleeping Bear Dunes, inland lakes, waterfalls and trails across Michigan, plus renderings of Cabins on the Green in Lake, MI.",
  path: "/gallery",
};
export const metadata = pageMeta(PAGE);

const sections: { key: PhotoCategory; title: string; blurb: string }[] = [
  { key: "lake-michigan", title: "Lake Michigan & beaches", blurb: "Big water, sand dunes and sunsets on Michigan's west coast." },
  { key: "inland-lakes", title: "Inland lakes", blurb: "Clear, quiet lakes for swimming, paddling and fishing." },
  { key: "waterfalls", title: "Waterfalls", blurb: "Falls worth the drive, from the Lower Peninsula to the U.P." },
  { key: "trails", title: "Hiking & trails", blurb: "Forest paths, dune overlooks and river trails." },
  { key: "lake-superior", title: "Lake Superior", blurb: "Cliffs and shoreline on the biggest Great Lake." },
  { key: "renderings", title: "Cabins on the Green (renderings)", blurb: "Architectural renderings of the cabins being built in Lake, MI. Not photos." },
];

export default function Gallery() {
  const groups = sections
    .map((s) => ({
      ...s,
      // Summer photos first; fall-color shots go to the end of each section.
      photos: allPhotos.filter((p) => p.category === s.key).sort((a, b) => Number(a.season === "autumn") - Number(b.season === "autumn")),
    }))
    .filter((g) => g.photos.length);
  const shown: Photo[] = groups.flatMap((g) => g.photos);
  return (
    <>
      <PageHead
        eyebrow="Gallery"
        title="Northern Michigan in photos"
        crumbs={[{ name: "Home", href: "/" }, { name: "Gallery" }]}
        intro={
          <p>
            Real photos of real Michigan places, each credited to its photographer, plus renderings of the cabins we&apos;re
            building. Tap any photo to see it larger.
          </p>
        }
      />
      <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <nav aria-label="Gallery sections" className="flex flex-wrap gap-2 pt-10">
          {groups.map((g) => (
            <a key={g.key} href={`#${g.key}`} className="rounded-full bg-paper px-4 py-2 text-sm font-medium text-lake ring-1 ring-fog-deep hover:bg-lake-pale">
              {g.title}
            </a>
          ))}
        </nav>
        {groups.map((g, gi) => (
          <section key={g.key} id={g.key} className="scroll-mt-24 pt-14" aria-labelledby={`${g.key}-h`}>
            <h2 id={`${g.key}-h`}>{g.title}</h2>
            <p className="mt-2 text-ink-soft">{g.blurb}</p>
            <div className="mt-6">
              <GalleryGrid items={g.photos} eagerFirst={gi === 0 ? 3 : 0} />
            </div>
          </section>
        ))}
        <div className="mt-14">
          <WaitlistBox id="gallery-waitlist" location="gallery" />
        </div>
        <p className="mt-10 text-sm text-ink-soft">
          Photographers, sources and licenses are listed on our{" "}
          <Link href="/photo-credits" prefetch={false} className="link-rule">
            photo credits
          </Link>{" "}
          page.
        </p>
      </div>
      {/* Only what the viewer needs: no blur placeholders, so the page's client payload stays small. */}
      <Lightbox
        items={shown.map(({ id, src, alt, caption, credit, source, rendering }) => ({
          id,
          src: { src: src.src, width: src.width, height: src.height },
          alt,
          caption,
          credit: { name: credit.name },
          source: { name: source.name },
          rendering,
        }))}
      />
      <JsonLd
        data={pageGraph({
          ...PAGE,
          type: "CollectionPage",
          crumbs: [{ name: "Home", path: "/" }, { name: "Gallery", path: PAGE.path }],
          extra: [galleryNode(PAGE.path, PAGE.title, shown), ...shown.map(imageObjectNode)],
          mainEntityId: `https://thevacationman.com${PAGE.path}#gallery`,
        })}
      />
    </>
  );
}
