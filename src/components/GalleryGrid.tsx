import Image from "next/image";
import type { Photo } from "@/content/photos";

/**
 * Server-rendered photo grid. Each tile is a button tagged with data-lightbox="<photo id>"; the
 * single <Lightbox> client component on the page opens the viewer, so the grid itself ships no JS.
 */
export function GalleryGrid({ items, eagerFirst = 0 }: { items: Photo[]; eagerFirst?: number }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <li key={p.id}>
          <figure className="group overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-fog-deep">
            <button
              type="button"
              data-lightbox={p.id}
              className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
              aria-label={`View larger: ${p.caption}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1152px) 368px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                placeholder="blur"
                quality={60}
                {...(i < eagerFirst ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              {p.rendering && (
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
                  Rendering
                </span>
              )}
            </button>
            <figcaption className="px-4 py-3 text-sm">
              <span className="block font-medium text-ink">{p.caption}</span>
              <span className="mt-0.5 block text-ink-soft">
                {p.rendering ? "Architectural rendering" : <>Photo: {p.credit.name} / {p.source.name}</>}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
