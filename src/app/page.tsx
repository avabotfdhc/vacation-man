import Link from "next/link";
import { cabins, site } from "@/config/site";
import { CabinsCard } from "@/components/CabinsCard";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { LogoBadge } from "@/components/Logo";
import { WaitlistForm } from "@/components/Forms";
import { homeFaqs } from "@/lib/content";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Vacation Man LLC | Vacation Rentals in Northern Michigan",
  absoluteTitle: true,
  description:
    "Northern Michigan vacation rentals by Vacation Man LLC. Cabins on the Green opens 2027 in Lake, MI: 2- and 3-bedroom cabins, 2 full baths. Join the waitlist.",
  path: "/",
};
export const metadata = pageMeta(PAGE);

export default function Home() {
  return (
    <>
      {/* Hero: badge full and proud, editorial dark banner in Vacation Man's own lake-teal. */}
      <section className="hero-immersive !min-h-0 !items-center bg-night pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="relative z-[2] mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[1.35fr_1fr] md:gap-10">
          <div className="hero-rise">
            <p className="eyebrow text-gold">{site.legalName}</p>
            <h1 className="mt-3 text-fog">Vacation Rentals in Northern Michigan</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fog/85">
              We build and run cozy, well-kept places to stay up north. Our first property,{" "}
              <a href={cabins.url} className="link-rule !text-gold !decoration-gold-deep">
                {cabins.name}
              </a>
              , opens in {site.openingYear} in Lake, Michigan, with more Northern Michigan rentals to follow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#waitlist" className="btn btn-gold">
                Join the {site.openingYear} waitlist
              </a>
              <a href={cabins.url} className="btn btn-glass">
                See Cabins on the Green
              </a>
            </div>
            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-fog/10 px-4 py-1.5 text-sm text-fog/90">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" /> Opening {site.openingYear} &middot; Clare
              County, MI
            </p>
          </div>
          <div className="mx-auto w-full max-w-[15rem] sm:max-w-[18rem] md:max-w-sm">
            <div className="rounded-[2rem] bg-white p-3 shadow-2xl shadow-black/40 ring-1 ring-white/20 sm:p-4">
              <LogoBadge size={420} priority fluid alt="Vacation Man logo: a polar bear in a bucket hat and hibiscus shirt holding a brass key" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6" aria-labelledby="properties">
        <span className="key-rule">
          <KeyMark />
        </span>
        <p className="eyebrow mt-4 text-lake">Our properties</p>
        <h2 id="properties" className="mt-2">
          Where you can stay
        </h2>
        <div className="mt-8">
          <CabinsCard />
        </div>
        <div className="mt-6 card !rounded-3xl border-dashed !border-timber/35 bg-timber-light/15 p-7 sm:p-10">
          <p className="eyebrow text-timber">Coming soon</p>
          <h3 className="mt-2 text-2xl">More Northern Michigan rentals</h3>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Lake cabins, family getaways and quiet spots in the woods. We&apos;re adding more places across Northern
            Michigan after {cabins.name} opens. Waitlist members hear about them first.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6" aria-labelledby="glance">
        <h2 id="glance">Vacation Man at a glance</h2>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-fog-deep bg-fog-deep sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Who we are", `${site.legalName}, a Northern Michigan vacation rental company.`],
            ["First property", `${cabins.name}: new 2- and 3-bedroom cabins, each with 2 full baths and a full kitchen.`],
            ["Where", `${cabins.venue}, ${cabins.address.street}, ${cabins.address.city}, ${cabins.address.region} ${cabins.address.postalCode} (Clare County).`],
            ["Opening", `${cabins.opening}. The cabins are being built now.`],
            ["How to book", "Through Airbnb. Listings go live closer to opening; join the waitlist to hear first."],
            ["Contact", site.email ? `Email ${site.email} or use the contact form.` : "Use the contact form on this site. We reply by email."],
          ].map(([t, d]) => (
            <div key={t} className="bg-paper p-6">
              <dt className="eyebrow text-lake">{t}</dt>
              <dd className="mt-2 text-ink">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6" aria-labelledby="why">
        <h2 id="why">Why stay with Vacation Man</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            ["Brand-new and built for groups", "Two full baths in every cabin, full kitchens and room for the whole family."],
            ["Easy to get to", "Right on M-115 in Clare County, about halfway up north from most of lower Michigan."],
            ["Simple booking", "Book through Airbnb with the protections and payment options you already trust."],
          ].map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3>{t}</h3>
              <p className="mt-2 text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="mx-auto max-w-6xl scroll-mt-6 px-4 pt-20 sm:px-6" aria-labelledby="waitlist-h">
        <div className="grid gap-8 rounded-3xl bg-lake-pale p-7 sm:p-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-lake">Opening {site.openingYear}</p>
            <h2 id="waitlist-h" className="mt-2">
              Be first in line for {site.openingYear}
            </h2>
            <p className="mt-3 text-ink-soft">
              The cabins are being built now. Join the waitlist and we&apos;ll email you when the Airbnb listings go live,
              plus news about new Vacation Man rentals.
            </p>
          </div>
          <WaitlistForm />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6" aria-labelledby="owners">
        <div className="flex flex-col items-start justify-between gap-6 card !rounded-3xl p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 id="owners">Own a place up north?</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              We&apos;re talking with Northern Michigan owners who want help renting their cabin or lake home.
            </p>
          </div>
          <Link href="/list-your-property" prefetch={false} className="btn btn-gold shrink-0">
            List your property with us
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" aria-labelledby="faq">
        <h2 id="faq">Questions</h2>
        <div className="mt-6 max-w-3xl">
          <Faq items={homeFaqs} />
        </div>
      </section>

      <JsonLd data={pageGraph({ ...PAGE, faqs: homeFaqs })} />
    </>
  );
}

/** The badge's brass key, drawn as a quiet section mark — Vacation Man's answer to a wordmark rule. */
function KeyMark() {
  return (
    <svg viewBox="0 0 44 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7h30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M32 7v4M38 7v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
