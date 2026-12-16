import { cabins, site } from "@/config/site";
import { ContactForm } from "@/components/Forms";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Vacation Man LLC",
  description: "Questions about Cabins on the Green or Vacation Man rentals in Northern Michigan? Send us a message and we'll reply by email.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHead eyebrow="Contact" title="Contact Vacation Man" intro={<p>Questions about our rentals, the 2027 opening or working together? We reply by email.</p>} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 sm:px-6 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 text-ink-soft">
          <h2 className="text-ink">Reach us</h2>
          <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>
            For cabin details and the area guide, visit <a href={cabins.url}>cabinsonthegreen.com</a>.
          </p>
          <p>
            {site.legalName}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode} · {site.address.county}
          </p>
        </div>
        <div className="rounded-3xl bg-paper p-6 ring-1 ring-fog-deep sm:p-8">
          <h2 className="text-2xl">Send a message</h2>
          <div className="mt-5"><ContactForm /></div>
        </div>
      </div>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
