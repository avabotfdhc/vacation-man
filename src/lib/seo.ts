import type { Metadata } from "next";
import { cabins, site } from "@/config/site";

export const absolute = (path = "/") => new URL(path, site.url).toString();

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** Overrides the default share image (e.g. a blog post's hero photo). */
  image?: { url: string; width: number; height: number; alt: string };
  article?: { publishedTime: string };
}): Metadata {
  const url = absolute(opts.path);
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${site.name}`;
  // Page-level openGraph replaces the root one, so the share image has to be repeated here.
  const image = opts.image ?? { url: absolute("/opengraph-image.jpg"), width: 1200, height: 630, alt: `${site.legalName}: ${site.tagline}` };
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description: opts.description, url, siteName: site.legalName, locale: "en_US", images: [image], ...(opts.article ? { type: "article", publishedTime: opts.article.publishedTime, authors: [site.url] } : { type: "website" }) },
    twitter: { card: "summary_large_image", title: fullTitle, description: opts.description, images: [image.url] },
  };
}

export const organizationId = `${site.url}/#organization`;
export const cabinsId = `${cabins.url}/#organization`;
export const cabinsLodgingId = `${cabins.url}/#lodging`;
export const websiteId = `${site.url}/#website`;

const postal = (a: { street: string; city: string; region: string; postalCode: string; country: string }) => ({
  "@type": "PostalAddress",
  streetAddress: a.street,
  addressLocality: a.city,
  addressRegion: a.region,
  postalCode: a.postalCode,
  addressCountry: a.country,
});

const pageId = (path: string, frag: string) => `${absolute(path)}#${frag}`;

/** Vacation Man LLC: the parent company. */
function organizationNode() {
  const sameAs = [...site.altUrls, site.social.facebook, site.social.instagram].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.legalName,
    alternateName: [site.name, "The Vacation Man"],
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${site.url}/#logo`,
      url: absolute("/logo-512.png"),
      contentUrl: absolute("/logo-512.png"),
      width: 512,
      height: 512,
      caption: site.legalName,
      creditText: site.legalName,
      copyrightHolder: { "@id": organizationId },
    },
    image: { "@id": `${site.url}/#logo` },
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    foundingDate: String(site.foundingYear),
    address: postal(site.address),
    location: { "@id": cabinsLodgingId },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Northern Michigan" },
      { "@type": "AdministrativeArea", name: "Clare County, Michigan" },
      { "@type": "City", name: "Lake, Michigan" },
      { "@type": "State", name: "Michigan" },
    ],
    knowsAbout: ["Vacation rentals", "Cabin rentals", "Northern Michigan travel", "Clare County, Michigan"],
    brand: { "@id": cabinsId },
    subOrganization: { "@id": cabinsId },
    owns: { "@id": cabinsLodgingId },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Cabins on the Green as a brand/organization of Vacation Man; same @id that cabinsonthegreen.com uses. */
function cabinsOrgNode() {
  return {
    "@type": ["Organization", "Brand"],
    "@id": cabinsId,
    name: cabins.name,
    url: cabins.url,
    description: cabins.summary,
    parentOrganization: { "@id": organizationId },
    sameAs: [cabins.url],
  };
}

/** The resort itself; same @id and types that cabinsonthegreen.com publishes. No prices, ratings or phone. */
function cabinsLodgingNode() {
  return {
    "@type": ["LodgingBusiness", "Resort"],
    "@id": cabinsLodgingId,
    name: cabins.name,
    url: cabins.url,
    description: `${cabins.summary} Opening ${cabins.opening}. Bookings through Airbnb.`,
    address: postal(cabins.address),
    geo: { "@type": "GeoCoordinates", latitude: cabins.geo.lat, longitude: cabins.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${cabins.venue}, ${cabins.address.street}, ${cabins.address.city}, ${cabins.address.region} ${cabins.address.postalCode}`
    )}`,
    containedInPlace: { "@type": "Place", name: cabins.venue, address: postal(cabins.address) },
    parentOrganization: { "@id": organizationId },
    brand: { "@id": cabinsId },
    currenciesAccepted: "USD",
    availableLanguage: "English",
    amenityFeature: [
      "2- and 3-bedroom cabins",
      "Two full bathrooms in every cabin",
      "Full kitchen in every cabin",
      "9-hole golf course on site",
      "Two mini golf courses on site",
      "Disc golf course on site",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    areaServed: ["Clare County, Michigan", "Northern Michigan"],
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
    about: { "@id": organizationId },
  };
}

type Crumb = { name: string; path: string };
type Faq = { q: string; a: string };

/**
 * One JSON-LD @graph per page: Organization, Cabins on the Green (brand + resort), WebSite, this WebPage,
 * plus a BreadcrumbList on inner pages and an FAQPage when the page shows an FAQ (same text as on screen).
 */
export function pageGraph(opts: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";
  crumbs?: Crumb[];
  faqs?: Faq[];
  about?: "organization" | "cabins";
  /** Extra nodes for this page (BlogPosting, ImageGallery, ImageObjects...). */
  extra?: object[];
  /** @id of the node this page is mainly about, when it's one of `extra`. */
  mainEntityId?: string;
  primaryImageId?: string;
}) {
  const url = absolute(opts.path);
  const webpageId = pageId(opts.path, "webpage");
  const breadcrumbId = pageId(opts.path, "breadcrumb");
  const faqId = pageId(opts.path, "faq");
  const aboutId = opts.about === "cabins" ? cabinsLodgingId : organizationId;
  const graph: object[] = [
    organizationNode(),
    cabinsOrgNode(),
    cabinsLodgingNode(),
    websiteNode(),
    {
      "@type": opts.type ?? "WebPage",
      "@id": webpageId,
      url,
      name: opts.title,
      description: opts.description,
      inLanguage: "en-US",
      isPartOf: { "@id": websiteId },
      about: { "@id": aboutId },
      ...(opts.mainEntityId
        ? { mainEntity: { "@id": opts.mainEntityId } }
        : opts.about === "cabins"
          ? { mainEntity: { "@id": cabinsLodgingId } }
          : {}),
      publisher: { "@id": organizationId },
      primaryImageOfPage: { "@id": opts.primaryImageId ?? `${site.url}/#logo` },
      ...(opts.crumbs ? { breadcrumb: { "@id": breadcrumbId } } : {}),
      ...(opts.faqs ? { hasPart: { "@id": faqId } } : {}),
    },
  ];
  if (opts.extra) graph.push(...opts.extra);
  if (opts.crumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: opts.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })),
    });
  }
  if (opts.faqs) {
    graph.push({
      "@type": "FAQPage",
      "@id": faqId,
      url,
      isPartOf: { "@id": webpageId },
      about: { "@id": aboutId },
      mainEntity: opts.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}


/* ---------- Photos, gallery and blog ---------- */

import type { Photo } from "@/content/photos";
import type { Post } from "@/content/types";

export const photoId = (p: Photo) => `${site.url}/photo-credits#${p.id}`;

/** ImageObject for a photo, served from this site, with creator, license and place. */
export function imageObjectNode(p: Photo) {
  return {
    "@type": "ImageObject",
    "@id": photoId(p),
    contentUrl: absolute(p.src.src),
    width: p.src.width,
    height: p.src.height,
    caption: p.caption,
    description: p.alt,
    creator: p.rendering ? { "@id": cabinsId } : { "@type": "Person", name: p.credit.name },
    creditText: p.rendering ? "Rendering: Cabins on the Green" : `Photo: ${p.credit.name} on ${p.source.name}`,
    copyrightNotice: p.rendering ? site.legalName : p.credit.name,
    license: p.license.url,
    acquireLicensePage: p.license.url,
    contentLocation: { "@type": "Place", name: p.place, address: { "@type": "PostalAddress", addressRegion: "MI", addressCountry: "US" } },
    ...(p.rendering ? { genre: "Architectural rendering" } : { genre: "Landscape photograph" }),
  };
}

export function galleryNode(path: string, name: string, photos: Photo[]) {
  return {
    "@type": "ImageGallery",
    "@id": `${absolute(path)}#gallery`,
    name,
    url: absolute(path),
    about: { "@type": "Place", name: "Northern Michigan" },
    publisher: { "@id": organizationId },
    image: photos.map((p) => ({ "@id": photoId(p) })),
  };
}

export const postUrl = (slug: string) => `/blog/${slug}`;

export function blogPostingNode(post: Post, hero: Photo | undefined, wordCount: number) {
  const url = absolute(postUrl(post.slug));
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@type": "Blog", "@id": `${absolute("/blog")}#blog`, name: `${site.name} travel blog`, url: absolute("/blog") },
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    inLanguage: "en-US",
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    // Hero photo plus its 1200x630 crop (Google likes more than one aspect ratio).
    ...(hero
      ? {
          image: [
            { "@id": photoId(hero) },
            { "@type": "ImageObject", url: absolute(`/og/${hero.id}.jpg`), width: 1200, height: 630, creditText: `Photo: ${hero.credit.name} / ${hero.source.name}`, license: hero.license.url, acquireLicensePage: hero.license.url },
          ],
        }
      : {}),
    keywords: post.keywords.join(", "),
    wordCount,
    about: { "@type": "Place", name: "Northern Michigan" },
    citation: post.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })),
  };
}

export function blogNode(posts: (Post & { heroPhotoId?: string })[], heroFor?: (p: Post & { heroPhotoId?: string }) => Photo | undefined) {
  return {
    "@type": "Blog",
    "@id": `${absolute("/blog")}#blog`,
    name: `${site.name} travel blog`,
    url: absolute("/blog"),
    publisher: { "@id": organizationId },
    blogPost: posts.map((p) => {
      const hero = heroFor?.(p);
      return {
        "@type": "BlogPosting",
        "@id": `${absolute(postUrl(p.slug))}#article`,
        headline: p.title,
        description: p.description,
        url: absolute(postUrl(p.slug)),
        mainEntityOfPage: absolute(postUrl(p.slug)),
        datePublished: p.datePublished,
        dateModified: p.datePublished,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        ...(hero ? { image: [absolute(hero.src.src), absolute(`/og/${hero.id}.jpg`)] } : {}),
      };
    }),
  };
}
