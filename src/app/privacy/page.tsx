import { site } from "@/config/site";
import { PageHead } from "@/components/PageHead";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "Privacy Policy",
  description:
    "How Vacation Man LLC handles what you send through thevacationman.com: waitlist and contact form details, analytics, and how to have your data removed.",
  path: "/privacy",
};
export const metadata = pageMeta(PAGE);

export default function Privacy() {
  return (
    <>
      <PageHead
        eyebrow="Legal"
        title="Privacy policy"
        crumbs={[{ name: "Home", href: "/" }, { name: "Privacy" }]}
        intro={<p>Short and plain.</p>}
      />
      <div className="mx-auto max-w-3xl space-y-4 px-4 pt-16 text-ink-soft sm:px-6">
        <p>
          When you join the waitlist or send a message, we store what you typed (name, email, optional phone and
          message) so we can reply. We don&apos;t sell or share it.
        </p>
        <p>We use Vercel Web Analytics, which counts visits without cookies and without identifying you.</p>
        <p>
          We may also use Google Analytics 4 to see which pages and sign-up forms are useful. It is set up without
          advertising features, Google signals or ad personalization, it loads only after you start using the page, and it
          uses cookies, which you can block in your browser settings.
        </p>
        <p>
          To have your information removed,{" "}
          {site.email ? (
            <>
              email{" "}
              <a href={`mailto:${site.email}`} className="link-rule">
                {site.email}
              </a>
            </>
          ) : (
            <>
              send a request through our{" "}
              <a href="/contact" className="link-rule">
                contact form
              </a>
            </>
          )}
          .
        </p>
      </div>
      <JsonLd data={pageGraph({ ...PAGE, type: "WebPage", about: "organization", crumbs: [{ name: "Home", path: "/" }, { name: "Privacy", path: PAGE.path }] })} />
    </>
  );
}
