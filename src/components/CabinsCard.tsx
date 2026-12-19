import { cabins } from "@/config/site";
import { LakeScene } from "./LakeScene";

/** Feature card for Cabins on the Green with clear links out to cabinsonthegreen.com. */
export function CabinsCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="card overflow-hidden !rounded-3xl !border-0 bg-night text-fog shadow-lg">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="p-7 sm:p-10">
          <p className="eyebrow text-gold">Our first property &middot; Opening {cabins.opening}</p>
          <H className="mt-3 text-3xl text-fog sm:text-4xl">{cabins.name}</H>
          <p className="mt-2 text-fog/75">
            {cabins.venue}, {cabins.address.city}, Michigan
          </p>
          <p className="mt-4 max-w-lg text-fog/90">{cabins.summary}</p>
          <ul className="mt-5 grid gap-2.5 text-sm text-fog/90 sm:grid-cols-2">
            {[
              "2- and 3-bedroom cabins",
              "2 full baths in every cabin",
              "Full kitchens",
              "Golf, mini golf & disc golf on site",
              "On M-115 in Clare County",
              "Book on Airbnb (2027)",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-gold">
                  <path d="M4 10.5l3.5 3.5L16 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={cabins.url} className="btn btn-gold">
              Visit cabinsonthegreen.com
            </a>
            <a href="/#waitlist" className="btn btn-glass">
              Join the waitlist
            </a>
          </div>
        </div>
        <div className="relative min-h-56" aria-hidden="true">
          <LakeScene className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent md:bg-gradient-to-r" />
        </div>
      </div>
    </article>
  );
}
