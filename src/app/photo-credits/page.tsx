import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { allPhotos } from "@/content/photos";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Photo Credits",
  description:
    "Who took the Michigan photos on thevacationman.com, where they came from and their licenses, plus a note on the Cabins on the Green architectural renderings.",
  path: "/photo-credits",
};
export const metadata = pageMeta(PAGE);

export default function PhotoCredits() {
  return (
    <>
      <PageHead
        eyebrow="Photo credits"
        title="Photo credits"
        crumbs={[{ name: "Home", href: "/" }, { name: "Photo credits" }]}
        intro={
          <p>
            Thank you to the photographers whose work shows off Michigan on this site. Landscape photos are used under the
            license listed. Cabin images are architectural renderings, not photos.
          </p>
        }
      />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <ul className="card divide-y divide-fog-deep !rounded-2xl">
          {allPhotos.map((p) => (
            <li key={p.id} id={p.id} className="scroll-mt-24 px-5 py-4">
              <p className="font-medium text-ink">{p.caption}</p>
              <p className="mt-1 text-sm text-ink-soft">
                {p.rendering ? (
                  <>Architectural rendering for {p.place}. Owned by Vacation Man LLC.</>
                ) : (
                  <>
                    Location: {p.place}. Photo by{" "}
                    <a href={p.credit.url} className="link-rule">
                      {p.credit.name}
                    </a>{" "}
                    on{" "}
                    <a href={p.source.url} className="link-rule">
                      {p.source.name}
                    </a>
                    . License:{" "}
                    <a href={p.license.url} className="link-rule">
                      {p.license.name}
                    </a>
                    .
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <JsonLd data={pageGraph({ ...PAGE, crumbs: [{ name: "Home", path: "/" }, { name: "Photo credits", path: PAGE.path }] })} />
    </>
  );
}
