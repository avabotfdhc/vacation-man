import type { Metadata } from "next";
import { cabins, site } from "@/config/site";

export const absolute = (path = "/") => new URL(path, site.url).toString();

export function pageMeta(opts: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const url = absolute(opts.path);
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: { title: opts.title, description: opts.description, url, siteName: site.legalName, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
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

const cabinsBrand = {
  "@type": ["Organization", "Brand"],
  "@id": cabinsId,
  name: cabins.name,
  url: cabins.url,
  description: cabins.summary,
  parentOrganization: { "@id": organizationId },
};

export function organizationLd() {
  const sameAs = [...site.altUrls, site.social.facebook, site.social.instagram].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.legalName,
    alternateName: [site.name, "The Vacation Man"],
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: { "@type": "ImageObject", url: absolute("/brand/logo-512.png"), width: 512, height: 512 },
    image: absolute("/brand/logo-512.png"),
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    foundingDate: String(site.foundingYear),
    address: postal(site.address),
    areaServed: [
      { "@type": "State", name: "Michigan" },
      { "@type": "AdministrativeArea", name: "Northern Michigan" },
      { "@type": "AdministrativeArea", name: "Clare County, Michigan" },
      { "@type": "City", name: "Lake, Michigan" },
    ],
    knowsAbout: ["Vacation rentals", "Cabin rentals", "Short-term rental management", "Northern Michigan travel"],
    brand: { "@id": cabinsId },
    subOrganization: cabinsBrand,
    owns: { "@id": cabinsLodgingId },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function cabinsLodgingLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": cabinsLodgingId,
    name: cabins.name,
    url: cabins.url,
    description: `${cabins.summary} Opening ${cabins.opening}.`,
    address: postal(cabins.address),
    geo: { "@type": "GeoCoordinates", latitude: cabins.geo.lat, longitude: cabins.geo.lng },
    containedInPlace: { "@type": "Place", name: cabins.venue, address: postal(cabins.address) },
    parentOrganization: { "@id": organizationId },
    brand: { "@id": cabinsId },
    numberOfRooms: "2–3 bedrooms per cabin",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Two full bathrooms in every cabin", value: true },
      { "@type": "LocationFeatureSpecification", name: "Full kitchen", value: true },
      { "@type": "LocationFeatureSpecification", name: "On-site 9-hole golf, mini golf and disc golf", value: true },
    ],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
  };
}
