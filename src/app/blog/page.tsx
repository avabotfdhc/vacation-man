import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { PostCard } from "@/components/PostCard";
import { photoById } from "@/content/photos";
import { posts } from "@/content/posts";
import { blogNode, pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Northern Michigan Travel Blog",
  description:
    "Northern Michigan trip guides from Vacation Man: lakes near Lake, MI, waterfalls, hikes, Sleeping Bear Dunes and Lake Michigan beaches, with sources linked.",
  path: "/blog",
};
export const metadata = pageMeta(PAGE);

export default function BlogIndex() {
  return (
    <>
      <PageHead
        eyebrow="Blog"
        title="Northern Michigan trip guides"
        crumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}
        intro={<p>Lakes, falls, trails and beaches worth planning a summer around. Every fact links to its source.</p>}
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug} className="relative">
              <PostCard post={p} heroPhotoId={p.heroPhotoId} headingLevel={2} eager={i === 0} />
            </li>
          ))}
        </ul>
      </div>
      <JsonLd
        data={pageGraph({
          ...PAGE,
          type: "CollectionPage",
          crumbs: [{ name: "Home", path: "/" }, { name: "Blog", path: PAGE.path }],
          extra: [blogNode(posts, (p) => (p.heroPhotoId ? photoById(p.heroPhotoId) : undefined))],
          mainEntityId: "https://thevacationman.com/blog#blog",
        })}
      />
    </>
  );
}
