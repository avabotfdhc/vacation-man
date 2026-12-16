import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";

const pages: [string, number][] = [
  ["/", 1],
  ["/properties", 0.9],
  ["/about", 0.7],
  ["/list-your-property", 0.7],
  ["/contact", 0.6],
  ["/privacy", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");
  return pages.map(([p, priority]) => ({ url: absolute(p), lastModified, changeFrequency: "monthly", priority }));
}
