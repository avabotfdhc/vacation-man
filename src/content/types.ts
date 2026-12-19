/**
 * Blog post data. Paragraph and list strings may contain inline markdown links: [text](url).
 * Internal links use site paths ("/#waitlist", "/properties") or https://cabinsonthegreen.com.
 * Every factual claim must be backed by an entry in `sources`.
 */
export type PostSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Post = {
  slug: string; // kebab-case, used in /blog/<slug>
  title: string; // <= 65 chars
  description: string; // 150-160 chars, plain text
  datePublished: string; // ISO date, e.g. "2026-12-19"
  heroPhotoHint: string; // which Michigan place the hero photo should show, e.g. "Tahquamenon Falls"
  intro: string[]; // 1-2 paragraphs
  sections: PostSection[];
  faqs: { q: string; a: string }[]; // 3-5, answers plain text (no links)
  sources: { name: string; url: string }[]; // official sources actually used
  keywords: string[];
};
