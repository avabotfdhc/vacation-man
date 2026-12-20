import Link from "next/link";
import { cabins, site } from "@/config/site";
import { LogoBadge, LogoWordmark } from "./Logo";

const linkCls = "text-fog/75 hover:text-fog hover:underline underline-offset-4";

export function Footer() {
  return (
    <footer className="mt-28 bg-night text-fog">
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <div className="flex flex-col gap-8 border-b border-fog/12 pb-14 md:flex-row md:items-end md:justify-between">
          <p className="display max-w-2xl text-[clamp(2rem,1.2rem+3vw,3.25rem)] leading-[1.05] text-fog">
            Opening 2027. Get first pick of the dates.
          </p>
          <Link href="/#waitlist" className="btn btn-gold self-start md:self-auto">
            Join the waitlist
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <LogoBadge size={72} withSurface alt="" />
              <LogoWordmark light />
            </div>
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-fog/75">
              {site.tagline}. Based in {site.address.city}, {site.address.region}, {site.address.county}.
            </p>
            {site.email && (
              <p className="mt-5 text-sm">
                <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-gold">
                  {site.email}
                </a>
              </p>
            )}
          </div>

          <nav aria-labelledby="footer-properties">
            <p id="footer-properties" className="text-sm font-semibold text-gold">
              Our properties
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li>
                <a href={cabins.url} className={linkCls}>
                  {cabins.name} (opening {cabins.opening})
                </a>
              </li>
              <li className="text-fog/55">More Northern Michigan rentals coming</li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <p id="footer-company" className="text-sm font-semibold text-gold">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li>
                <Link href="/properties" className={linkCls}>
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/gallery" className={linkCls}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className={linkCls}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkCls}>
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-get-in-touch">
            <p id="footer-get-in-touch" className="text-sm font-semibold text-gold">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li>
                <Link href="/contact" className={linkCls}>
                  Contact form
                </Link>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={linkCls}>
                    {site.email}
                  </a>
                </li>
              )}
              <li>
                <Link href="/photo-credits" className={linkCls}>
                  Photo credits
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={linkCls}>
                  Privacy
                </Link>
              </li>
            </ul>
            <p id="footer-partner" className="mt-8 text-sm font-semibold text-gold">
              Cabins provided by
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]" aria-labelledby="footer-partner">
              <li>
                <a href="https://factorydirecthomescenter.com" className={linkCls}>
                  Factory Direct Homes Center, recommended home dealer: new manufactured &amp; modular homes, Auburn, Indiana
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-fog/12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-fog/55 sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </span>
          <span>
            {site.address.city}, Michigan, {site.address.county}
          </span>
        </div>
      </div>
    </footer>
  );
}
