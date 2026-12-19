import Image from "next/image";
import Link from "next/link";
import { cabins, site } from "@/config/site";
import { CabinsCard } from "@/components/CabinsCard";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { photoById } from "@/content/photos";
import { posts } from "@/content/posts";
import { WaitlistForm } from "@/components/Forms";
import { homeFaqs } from "@/lib/content";
import { imageObjectNode, pageGraph, pageMeta, photoId } from "@/lib/seo";

const PAGE = {
  title: "Vacation Man LLC | Vacation Rentals in Northern Michigan",
  absoluteTitle: true,
  description:
    "Northern Michigan vacation rentals by Vacation Man LLC. Cabins on the Green opens 2027 in Lake, MI: 2- and 3-bedroom cabins, 2 full baths. Join the waitlist.",
  path: "/",
};
export const metadata = pageMeta(PAGE);

/** Full-width hero photo: a wide, bright Lake Michigan shot (see src/content/photos.ts). */
const HERO_PHOTO_ID = "sleeping-bear-dunes-blue-lake";

export default function Home() {
  const heroPhoto = photoById(HERO_PHOTO_ID);
  return (
    <>
      {/* Hero: full-width Lake Michigan photo, navy scrim for legibility, headline and CTAs. */}
      <section className="hero-immersive pb-16 pt-32 sm:pb-20 sm:pt-36">
        {heroPhoto && (
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            quality={60}
            className="hero-media object-cover"
          />
        )}
        <div className="relative z-[2] mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">{site.legalName} &middot; Northern Michigan</p>
            <h1 className="mt-3 text-white [text-shadow:0_2px_18px_rgba(11,37,69,0.45)]">Vacation Rentals in Northern Michigan</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/95">
              Lakes, dunes and summer nights up north. Our first property,{" "}
              <a href={cabins.url} className="font-semibold text-gold underline decoration-gold/70 underline-offset-4">
                {cabins.name}
              </a>
              , opens in {site.openingYear} in Lake, Michigan, right in the middle of it all.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#waitlist" className="btn btn-gold">
                Join the {site.openingYear} waitlist
              </a>
              <Link href="/gallery" prefetch={false} className="btn btn-glass">
                See Michigan in photos
              </Link>
            </div>
          </div>
        </div>
        {heroPhoto && (
          <p className="absolute bottom-2 right-3 z-[2] text-[0.7rem] text-white/80">
            {heroPhoto.caption}. Photo:{" "}
            <a href={heroPhoto.credit.url} className="underline">
              {heroPhoto.credit.name}
            </a>{" "}
            / Unsplash
          </p>
        )}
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

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6" aria-labelledby="blog-strip">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-lake">From the blog</p>
            <h2 id="blog-strip" className="mt-2">
              Plan your summer up north
            </h2>
          </div>
          <Link href="/blog" prefetch={false} className="link-rule">
            All trip guides
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug} className="relative">
              <PostCard post={p} heroPhotoId={p.heroPhotoId} />
            </li>
          ))}
        </ul>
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

      <JsonLd data={pageGraph({ ...PAGE, faqs: homeFaqs, ...(heroPhoto ? { extra: [imageObjectNode(heroPhoto)], primaryImageId: photoId(heroPhoto) } : {}) })} />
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
