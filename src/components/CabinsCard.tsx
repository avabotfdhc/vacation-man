import Image from "next/image";
import { cabins } from "@/config/site";
import { renderings } from "@/content/photos";

/** Feature card for Cabins on the Green: bright white card, rendering on the side, links out. */
export function CabinsCard({ headingLevel = 3, priority = false }: { headingLevel?: 2 | 3; priority?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const img = renderings[0];
  return (
    <article className="card overflow-hidden !rounded-3xl">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="p-7 sm:p-10">
          <p className="eyebrow text-lake">Our first property &middot; Opening {cabins.opening}</p>
          <H className="mt-3 text-3xl text-ink sm:text-4xl">{cabins.name}</H>
          <p className="mt-2 text-ink-soft">
            {cabins.venue}, {cabins.address.city}, Michigan
          </p>
          <p className="mt-4 max-w-lg text-ink">{cabins.summary}</p>
          <ul className="mt-5 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
            {[
              "2- and 3-bedroom cabins",
              "2 full baths in every cabin",
              "Full kitchens",
              "Golf, mini golf & disc golf on site",
              "On M-115 in Clare County",
              "Book on Airbnb (2027)",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-timber">
                  <path d="M4 10.5l3.5 3.5L16 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={cabins.url} className="btn btn-lake">
              Visit cabinsonthegreen.com
            </a>
            <a href="/#waitlist" className="btn btn-ghost">
              Join the waitlist
            </a>
          </div>
        </div>
        <figure className="relative min-h-64 bg-lake-pale">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
            placeholder="blur"
            {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
            className="object-cover"
          />
          <figcaption className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
            Rendering
          </figcaption>
        </figure>
      </div>
    </article>
  );
}
