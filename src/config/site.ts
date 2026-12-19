/**
 * Single place to edit business facts for thevacationman.com.
 * Pages, JSON-LD, sitemap and llms.txt all read from here. Everything here is public.
 */
export const site = {
  name: "Vacation Man",
  legalName: "Vacation Man LLC",
  tagline: "Vacation Rentals, Northern Michigan",
  description:
    "Vacation Man LLC builds and runs vacation rentals in Northern Michigan. Our first property, Cabins on the Green, opens in 2027 in Lake, Michigan (Clare County): new 2- and 3-bedroom cabins with two full baths at Pleasant Meadows Family Recreation Center.",
  url: "https://thevacationman.com",
  altUrls: ["https://vacationmanllc.com"],
  // Leave blank until the mailbox exists (no MX records yet); every page hides it when blank.
  email: "" as string,
  phone: "" as string, // leave blank to hide; never invent one
  foundingYear: 2026,
  openingYear: 2027,
  serviceArea: ["Northern Michigan", "Clare County", "Lake, MI", "Farwell", "Clare", "Mt. Pleasant", "Houghton Lake"],
  address: {
    // Business is run from the first property's location; no personal address on the site.
    street: "6028 W. Cadillac Dr. (M-115)",
    city: "Lake",
    region: "MI",
    postalCode: "48632",
    country: "US",
    county: "Clare County",
  },
  geo: { lat: 43.8755, lng: -84.9942 },
  social: { facebook: "" as string, instagram: "" as string },
  analytics: {
    googleSiteVerification: "" as string, // Search Console HTML-tag value (optional; DNS verification is preferred)
    bingSiteVerification: "" as string,
  },
  supabase: {
    url: "https://bkumzzxgwacrayjynqmv.supabase.co",
    anonKey: "sb_publishable_RbjcQIhVPA2bPxkPKZilyQ_zyocIge3", // publishable key: public by design, insert-only under RLS
  },
} as const;

export const cabins = {
  name: "Cabins on the Green",
  url: "https://cabinsonthegreen.com",
  summary:
    "Brand-new 2- and 3-bedroom cabins, each with two full baths and a full kitchen, on the grounds of Pleasant Meadows Family Recreation Center: 9-hole golf, two mini-golf courses and disc golf outside the door.",
  venue: "Pleasant Meadows Family Recreation Center",
  address: {
    street: "6028 W. Cadillac Dr. (M-115)",
    city: "Lake",
    region: "MI",
    postalCode: "48632",
    country: "US",
  },
  geo: { lat: 43.8755, lng: -84.9942 },
  opening: "2027",
  booking: "Airbnb (listings go live closer to opening)",
} as const;
