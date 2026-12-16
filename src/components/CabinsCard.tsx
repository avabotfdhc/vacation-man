import { cabins } from "@/config/site";

/** Feature card for Cabins on the Green with clear links out to cabinsonthegreen.com. */
export function CabinsCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="overflow-hidden rounded-3xl bg-pine text-fog shadow-sm">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="p-7 sm:p-10">
          <p className="eyebrow text-lantern">Our first property · Opening {cabins.opening}</p>
          <H className="mt-3 text-3xl text-fog sm:text-4xl">{cabins.name}</H>
          <p className="mt-2 text-fog/80">
            {cabins.venue}, {cabins.address.city}, Michigan
          </p>
          <p className="mt-4 text-fog/90">{cabins.summary}</p>
          <ul className="mt-5 grid gap-2 text-sm text-fog/90 sm:grid-cols-2">
            <li>✓ 2- and 3-bedroom cabins</li>
            <li>✓ 2 full baths in every cabin</li>
            <li>✓ Full kitchens</li>
            <li>✓ Golf, mini golf &amp; disc golf on site</li>
            <li>✓ On M-115 in Clare County</li>
            <li>✓ Book on Airbnb (2027)</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={cabins.url} className="btn btn-lantern">Visit cabinsonthegreen.com</a>
            <a href="/#waitlist" className="btn btn-ghost text-fog">Join the waitlist</a>
          </div>
        </div>
        <div className="relative min-h-56 bg-gradient-to-b from-lake-pale to-sand" aria-hidden="true">
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
            <circle cx="300" cy="80" r="28" fill="#f7c873" />
            <path d="M0 210 Q100 170 200 200 T400 190 V300 H0Z" fill="#2f6a45" />
            <path d="M0 236 Q120 214 220 230 T400 224 V300 H0Z" fill="#224f33" />
            <g fill="#14301f">
              <path d="M30 230 L58 150 L86 230Z" /><path d="M318 226 L346 140 L374 226Z" /><path d="M60 240 L80 180 L100 240Z" />
            </g>
            <path d="M120 222 L170 140 L220 222Z" fill="#5a3a22" /><path d="M132 222 L170 158 L208 222Z" fill="#8b5e3c" />
            <path d="M162 184 L170 170 L178 184Z" fill="#e8b35c" />
            <path d="M210 226 L250 160 L290 226Z" fill="#5a3a22" /><path d="M220 226 L250 175 L280 226Z" fill="#8b5e3c" />
            <path d="M243 200 L250 188 L257 200Z" fill="#e8b35c" />
            <path d="M120 262 Q220 248 330 262" stroke="#a9cf97" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M300 262 V236" stroke="#f7f4ee" strokeWidth="2" /><path d="M300 236 l14 5 -14 5Z" fill="#b8262e" />
          </svg>
        </div>
      </div>
    </article>
  );
}
