import type { MetadataRoute } from "next";
import { allPhotos, photoById, renderings, type Photo } from "@/content/photos";
import { posts } from "@/content/posts";
import { absolute } from "@/lib/seo";

// Image sitemap entries: the photos each page actually shows.
const img = (ps: (Photo | undefined)[]) => ps.filter((p): p is Photo => Boolean(p)).map((p) => absolute(p.src.src));
const postHeroes = posts.map((p) => photoById(p.heroPhotoId));
const GALLERY_ORDER = ["lake-michigan", "inland-lakes", "waterfalls", "trails", "lake-superior", "renderings"];
const galleryPhotos = GALLERY_ORDER.flatMap((c) => allPhotos.filter((p) => p.category === c));

const pages: [string, number, string[]][] = [
  ["/", 1, [...img([photoById("sleeping-bear-dunes-blue-lake"), renderings[0]]), ...img(postHeroes.slice(0, 3))]],
  ["/properties", 0.9, img([renderings[0]])],
  ["/gallery", 0.7, img(galleryPhotos)],
  ["/blog", 0.8, img(postHeroes)],
  ["/about", 0.7, [absolute("/brand/logo-badge.png")]],
  ["/contact", 0.6, []],
  ["/photo-credits", 0.3, []],
  ["/privacy", 0.2, []],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-20");
  return [
    ...pages.map(([p, priority, images]) => ({
      url: absolute(p),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      ...(images.length ? { images } : {}),
    })),
    ...posts.map((p) => {
      const hero = photoById(p.heroPhotoId);
      return {
        url: absolute(`/blog/${p.slug}`),
        lastModified: new Date(p.datePublished),
        changeFrequency: "yearly" as const,
        priority: 0.7,
        ...(hero ? { images: img([hero]) } : {}),
      };
    }),
  ];
}
