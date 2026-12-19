import { site } from "@/config/site";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Vacation Man LLC handles the information you send through thevacationman.com.",
  path: "/privacy",
});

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
          To have your information removed, email{" "}
          <a href={`mailto:${site.email}`} className="link-rule">
            {site.email}
          </a>
          .
        </p>
      </div>
    </>
  );
}
