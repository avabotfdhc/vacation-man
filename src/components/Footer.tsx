import Link from "next/link";
import { cabins, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-20 bg-night text-fog/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="display text-xl text-fog">{site.legalName}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          <p className="mt-2 text-sm">Based in {site.address.city}, {site.address.region} · {site.address.county}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lantern">Our properties</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={cabins.url} className="text-fog underline-offset-4 hover:text-lantern">
                {cabins.name} (opening {cabins.opening})
              </a>
            </li>
            <li>More Northern Michigan rentals coming</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lantern">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={`mailto:${site.email}`} className="text-fog hover:text-lantern">{site.email}</a></li>
            <li><Link href="/contact" prefetch={false} className="text-fog hover:text-lantern">Contact form</Link></li>
            <li><Link href="/list-your-property" prefetch={false} className="text-fog hover:text-lantern">List your property with us</Link></li>
            <li><Link href="/privacy" prefetch={false} className="text-fog hover:text-lantern">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-fog/10 px-4 py-5 text-center text-xs text-fog/60">
        © {new Date().getFullYear()} {site.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
