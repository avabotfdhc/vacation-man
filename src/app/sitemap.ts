import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { absolute } from "@/lib/seo";

const pages: [string, number][] = [
  ["/", 1],
  ["/properties", 0.9],
  ["/gallery", 0.7],
  ["/blog", 0.8],
  ["/about", 0.7],
  ["/list-your-property", 0.7],
  ["/contact", 0.6],
  ["/photo-credits", 0.3],
  ["/privacy", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-19");
  return [
    ...pages.map(([p, priority]) => ({ url: absolute(p), lastModified, changeFrequency: "monthly" as const, priority })),
    ...posts.map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: new Date(p.datePublished), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
