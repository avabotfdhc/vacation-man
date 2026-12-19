import { ContactForm } from "@/components/Forms";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ownerFaqs } from "@/lib/content";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "List Your Northern Michigan Property With Us",
  description:
    "Own a cabin, cottage or lake home in Northern Michigan or Clare County? Tell Vacation Man LLC about it. Free, no-obligation conversation about renting it to vacation guests.",
  path: "/list-your-property",
};
export const metadata = pageMeta(PAGE);

export default function ListYourProperty() {
  return (
    <>
      <PageHead
        eyebrow="For property owners"
        title="List your Northern Michigan property with us"
        crumbs={[{ name: "Home", href: "/" }, { name: "List your property" }]}
        intro={
          <p>
            Have a cabin or lake home that sits empty part of the year? Tell us about it. It&apos;s free to reach out and
            there&apos;s no obligation.
          </p>
        }
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4 text-ink-soft">
          <h2 className="text-ink">How it works</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Send us the basics: where it is, beds and baths, and how it&apos;s used today.</li>
            <li>We reply by email to talk it through and see if it&apos;s a fit.</li>
            <li>If it is, we plan the listing, cleaning and guest care together before anything goes live.</li>
          </ol>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl">Tell us about your property</h2>
          <div className="mt-5">
            <ContactForm kind="list_property" />
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6" aria-labelledby="owner-faq">
        <h2 id="owner-faq">Owner questions</h2>
        <div className="mt-6">
          <Faq items={ownerFaqs} />
        </div>
      </section>
      <JsonLd data={pageGraph({ ...PAGE, type: "WebPage", about: "organization", crumbs: [{ name: "Home", path: "/" }, { name: "List your property", path: PAGE.path }], faqs: ownerFaqs })} />
    </>
  );
}
