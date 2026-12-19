import Image, { type ImageProps } from "next/image";

/**
 * The one way to put an image on this site. Wraps next/image (AVIF/WebP, responsive srcset, blur
 * placeholder from static imports) and picks `sizes` from the layout so phones never download
 * desktop-sized files. Everything lazy-loads with async decoding unless `priority` is set, which is
 * reserved for the single above-the-fold LCP image on a page.
 *
 *   layout   where it's used                       sizes
 *   hero     full-width hero                       100vw
 *   feature  half-width image beside text          ~45vw on desktop, full width on phones
 *   grid     gallery tiles (3/2/1 columns)         ~368px desktop, 48vw tablet, 100vw phone
 *   card     blog cards (3/2/1 columns)            same as grid
 *   inline   blog post hero / in-article image     up to 976px
 *   lightbox opened photo in the viewer            up to 1200px
 *   fixed    logos and icons                       exact pixel width
 */
export type ImageLayout = "hero" | "feature" | "grid" | "card" | "inline" | "lightbox" | "fixed";

const SIZES: Record<Exclude<ImageLayout, "fixed">, string> = {
  hero: "100vw",
  feature: "(min-width: 1152px) 520px, (min-width: 768px) 45vw, calc(100vw - 2rem)",
  grid: "(min-width: 1152px) 368px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 2rem)",
  card: "(min-width: 1152px) 368px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 2rem)",
  inline: "(min-width: 1088px) 976px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)",
  lightbox: "(min-width: 1200px) 1200px, 96vw",
};

type Props = Omit<ImageProps, "sizes" | "priority" | "loading" | "fetchPriority" | "preload"> & {
  alt: string; // required: "" only for purely decorative images next to text that says the same thing
  layout: ImageLayout;
  /** Only for the one above-the-fold LCP image on a page. */
  priority?: boolean;
  /** Visible on load but not the LCP image (e.g. the rest of a gallery's first row): no lazy loading. */
  eager?: boolean;
  /** layout="fixed": the width it is displayed at, in CSS px (picks the right srcset entry). */
  displayWidth?: number;
};

export function SiteImage({ layout, priority = false, eager = false, displayWidth, width, quality, placeholder, ...rest }: Props) {
  const sizes = layout === "fixed" ? `${displayWidth ?? (typeof width === "number" ? width : 64)}px` : SIZES[layout];
  const isStatic = typeof rest.src === "object";
  return (
    <Image
      {...rest}
      width={width}
      sizes={sizes}
      quality={quality ?? (layout === "inline" || layout === "lightbox" ? 75 : 60)}
      // Grid tiles skip blur placeholders (dozens per page bloat the HTML); their tile has a tinted background instead.
      placeholder={placeholder ?? (isStatic && layout !== "fixed" && layout !== "grid" ? "blur" : "empty")}
      decoding="async"
      {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: eager ? ("eager" as const) : ("lazy" as const) })}
    />
  );
}
