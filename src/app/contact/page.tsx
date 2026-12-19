import { cabins, site } from "@/config/site";
import { ContactForm } from "@/components/Forms";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Contact Vacation Man LLC",
  description:
    "Questions about Cabins on the Green or Vacation Man rentals in Northern Michigan? Send us a message and we'll reply by email.",
  path: "/contact",
};
export const metadata = pageMeta(PAGE);

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Contact Vacation Man"
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        intro={<p>Questions about our rentals, the {site.openingYear} opening or working together? We reply by email.</p>}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 text-ink-soft">
          <h2 className="text-ink">Reach us</h2>
          {site.email ? (
            <p>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="link-rule">
                {site.email}
              </a>
            </p>
          ) : (
            <p>Use the form and we&apos;ll reply to the email address you give us.</p>
          )}
          <p>
            For cabin details and the area guide, visit{" "}
            <a href={cabins.url} className="link-rule">
              cabinsonthegreen.com
            </a>
            .
          </p>
          <p>
            {site.legalName}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode} &middot; {site.address.county}
          </p>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl">Send a message</h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
      <JsonLd data={pageGraph({ ...PAGE, type: "ContactPage", about: "organization", crumbs: [{ name: "Home", path: "/" }, { name: "Contact", path: PAGE.path }] })} />
    </>
  );
}
