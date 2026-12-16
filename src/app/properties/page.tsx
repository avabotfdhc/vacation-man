import { cabins } from "@/config/site";
import { CabinsCard } from "@/components/CabinsCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { WaitlistForm } from "@/components/Forms";
import { breadcrumbLd, cabinsLodgingLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Northern Michigan Vacation Rentals",
  description:
    "Vacation rentals by Vacation Man LLC. Cabins on the Green in Lake, MI (Clare County) opens in 2027 with 2- and 3-bedroom cabins and 2 full baths each. More Northern Michigan rentals coming.",
  path: "/properties",
});

export default function Properties() {
  return (
    <>
      <PageHead
        eyebrow="Properties"
        title="Our Northern Michigan vacation rentals"
        intro={<p>One property under construction, more on the way. Here&apos;s where you&apos;ll be able to stay.</p>}
      />
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <CabinsCard headingLevel={2} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-fog-deep">
            <h3>Where it is</h3>
            <p className="mt-2 text-ink-soft">
              {cabins.venue}, {cabins.address.street}, {cabins.address.city}, {cabins.address.region} {cabins.address.postalCode}.
              On M-115 in Clare County, near Clare, Farwell, Mt. Pleasant and Houghton Lake.
            </p>
          </div>
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-fog-deep">
            <h3>How to book</h3>
            <p className="mt-2 text-ink-soft">
              Bookings will be on Airbnb once the cabins open in 2027. Full details, cabin plans and the area guide are on{" "}
              <a href={cabins.url}>cabinsonthegreen.com</a>.
            </p>
          </div>
        </div>
        <section className="mt-12 rounded-3xl border border-dashed border-forest/40 bg-green-pale/60 p-7 sm:p-10" aria-labelledby="next">
          <h2 id="next">More rentals coming to Northern Michigan</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            We&apos;re planning more cabins and lake homes across Northern Michigan. Join the list to hear about them first.
          </p>
          <div className="mt-6 max-w-2xl">
            <WaitlistForm id="props-waitlist" />
          </div>
        </section>
      </div>
      <JsonLd data={[cabinsLodgingLd(), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Properties", path: "/properties" }])]} />
    </>
  );
}
