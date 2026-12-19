import Link from "next/link";
import { cabins, site } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { LogoBadge } from "@/components/Logo";
import { PageHead } from "@/components/PageHead";
import { pageGraph, pageMeta } from "@/lib/seo";

const PAGE = {
  title: "About Vacation Man LLC",
  description:
    "Vacation Man LLC is a Northern Michigan vacation rental company based in Lake, MI. We own and run Cabins on the Green, opening 2027, and are adding more rentals up north.",
  path: "/about",
};
export const metadata = pageMeta(PAGE);

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="About us"
        title="About Vacation Man LLC"
        crumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
        intro={<p>A small Michigan company building vacation rentals we&apos;d want to stay in ourselves.</p>}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-ink-soft">
          <h2 className="text-ink">Who we are</h2>
          <p>
            {site.legalName} is the parent company behind{" "}
            <a href={cabins.url} className="link-rule">
              {cabins.name}
            </a>{" "}
            and future Vacation Man rentals. We&apos;re based in {site.address.city}, {site.address.county}, Michigan, right
            on M-115, and we focus on Northern Michigan: the lakes, woods and small towns that make a weekend up north.
          </p>
          <p>
            We build new, comfortable places with the things groups actually need: enough bathrooms, real kitchens and
            something fun to do right outside. Then we take care of them, so every stay feels like the first one.
          </p>
          <h2 className="pt-4 text-ink">What we&apos;re working on</h2>
          <p>
            Our first property, {cabins.name}, is being built at {cabins.venue} and opens in {cabins.opening}: 2- and
            3-bedroom cabins, each with two full baths, steps from 9-hole golf, two mini-golf courses and disc golf.
          </p>
          <p>
            After that, we&apos;ll grow carefully with more rentals across Northern Michigan. If you own a cabin or lake home
            and want help renting it,{" "}
            <Link href="/list-your-property" prefetch={false} className="link-rule">
              we&apos;d like to hear from you
            </Link>
            .
          </p>
          <h2 className="pt-4 text-ink">Meet the mascot</h2>
          <p>
            That&apos;s the Vacation Man: a laid-back polar bear in a bucket hat, sunglasses and his favorite hibiscus shirt,
            backpack on and ready for a weekend up north — brass key in hand, your key to up north.
          </p>
        </div>
        <div className="mx-auto w-56 md:w-full md:max-w-xs">
          <div className="mx-auto w-full max-w-xs rounded-[2rem] bg-white p-3 shadow-xl ring-1 ring-fog-deep sm:p-4">
            <LogoBadge size={320} fluid />
          </div>
        </div>
      </div>
      <JsonLd data={pageGraph({ ...PAGE, type: "AboutPage", about: "organization", crumbs: [{ name: "Home", path: "/" }, { name: "About", path: PAGE.path }] })} />
    </>
  );
}
