import type { Post } from "../types";
import { post as lakes } from "./best-lakes-near-lake-michigan-clare-county";
import { post as waterfalls } from "./michigan-waterfalls-worth-the-drive";
import { post as hikes } from "./best-hikes-northern-lower-michigan";
import { post as summer } from "./why-michigan-is-the-best-midwest-summer-trip";
import { post as dunes } from "./lake-michigan-beaches-sleeping-bear-dunes-day-trip";

/** Newest first. heroPhotoId points into src/content/photos.ts. */
export const posts: (Post & { heroPhotoId: string })[] = [
  { ...summer, heroPhotoId: "glen-arbor-piers-turquoise" },
  { ...dunes, heroPhotoId: "sleeping-bear-overlook-golden-hour" },
  { ...lakes, heroPhotoId: "higgins-lake-birch" },
  { ...waterfalls, heroPhotoId: "tahquamenon-falls-mcmillan" },
  { ...hikes, heroPhotoId: "sleeping-bear-dune-hikers" },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export function wordCount(p: Post) {
  const text = [...p.intro, ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]), ...p.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length;
}
