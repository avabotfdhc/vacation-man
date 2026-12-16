import Link from "next/link";
import { cabins, site } from "@/config/site";
import { CabinsCard } from "@/components/CabinsCard";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { WaitlistForm } from "@/components/Forms";
import { homeFaqs } from "@/lib/content";
import { cabinsLodgingLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Vacation Man LLC | Vacation Rentals in Northern Michigan",
  absoluteTitle: true,
  description:
    "Vacation Man LLC runs vacation rentals in Northern Michigan. Cabins on the Green opens in 2027 in Lake, MI (Clare County): 2- and 3-bedroom cabins with 2 full baths. Join the waitlist.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="bg-night text-fog">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-16">
          <div>
            <p className="eyebrow text-lantern">{site.legalName}</p>
            <h1 className="mt-3 text-fog">Vacation Rentals in Northern Michigan</h1>
            <p className="mt-5 max-w-xl text-lg text-fog/85">
              We build and run cozy, well-kept places to stay up north. Our first property,{" "}
              <a href={cabins.url} className="text-lantern underline">{cabins.name}</a>, opens in {site.openingYear} in Lake,
              Michigan, with more Northern Michigan rentals to follow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#waitlist" className="btn btn-lantern">Join the 2027 waitlist</a>
              <a href={cabins.url} className="btn btn-ghost text-fog">See Cabins on the Green</a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-fog/10 px-4 py-1.5 text-sm text-fog/90">
              <span className="h-2 w-2 rounded-full bg-lantern" aria-hidden="true" /> Opening 2027 · Clare County, MI
            </p>
          </div>
          <div className="mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
            <Logo size={360} priority />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="properties">
        <p className="eyebrow text-lake">Our properties</p>
        <h2 id="properties" className="mt-2">Where you can stay</h2>
        <div className="mt-8">
          <CabinsCard />
        </div>
        <div className="mt-6 rounded-3xl border border-dashed border-forest/40 bg-green-pale/60 p-7 sm:p-10">
          <p className="eyebrow text-forest">Coming soon</p>
          <h3 className="mt-2 text-2xl">More Northern Michigan rentals</h3>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Lake cabins, family getaways and quiet spots in the woods. We&apos;re adding more places across Northern
            Michigan after {cabins.name} opens. Waitlist members hear about them first.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="why">
        <h2 id="why">Why stay with Vacation Man</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            ["Brand-new and built for groups", "Two full baths in every cabin, full kitchens and room for the whole family."],
            ["Easy to get to", "Right on M-115 in Clare County, about halfway up north from most of lower Michigan."],
            ["Simple booking", "Book through Airbnb with the protections and payment options you already trust."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-paper p-6 shadow-sm ring-1 ring-fog-deep">
              <h3>{t}</h3>
              <p className="mt-2 text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="mx-auto max-w-6xl scroll-mt-6 px-4 pt-16 sm:px-6" aria-labelledby="waitlist-h">
        <div className="grid gap-8 rounded-3xl bg-lake-pale p-7 sm:p-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-lake">Opening {site.openingYear}</p>
            <h2 id="waitlist-h" className="mt-2">Be first in line for 2027</h2>
            <p className="mt-3 text-ink-soft">
              The cabins are being built now. Join the waitlist and we&apos;ll email you when the Airbnb listings go live,
              plus news about new Vacation Man rentals.
            </p>
          </div>
          <WaitlistForm />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="owners">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-paper p-7 ring-1 ring-fog-deep sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 id="owners">Own a place up north?</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              We&apos;re talking with Northern Michigan owners who want help renting their cabin or lake home.
            </p>
          </div>
          <Link href="/list-your-property" prefetch={false} className="btn btn-lantern shrink-0">List your property with us</Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6" aria-labelledby="faq">
        <h2 id="faq">Questions</h2>
        <div className="mt-6">
          <Faq items={homeFaqs} />
        </div>
      </section>

      <JsonLd data={[faqLd(homeFaqs), cabinsLodgingLd()]} />
    </>
  );
}
