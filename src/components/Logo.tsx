import Image from "next/image";

/**
 * Vacation Man brand mark: the polar-bear badge (key, bucket hat, hibiscus shirt, lake sunset),
 * sourced from public/brand/logo-badge.png.
 *
 * The badge is dense, full-color art — it goes to mush if it's crammed into a small circle with
 * no padding. Two rules keep it readable everywhere it appears:
 *  1. Never show it under ~40px without a paper/night surface behind it (the `withSurface` prop).
 *  2. In the header (the most cramped spot) pair a modestly sized badge with the wordmark, so the
 *     mark only has to carry the bear/key illustration — the brand name is set in type, not baked
 *     into the badge at a size where it can't be read anyway.
 */
export function LogoBadge({
  size = 44,
  priority = false,
  withSurface = false,
  fluid = false,
  alt = "Vacation Man logo",
  className = "",
}: {
  alt?: string;
  /** Scale to the parent's width (hero use) instead of a fixed pixel size. */
  fluid?: boolean;
  size?: number;
  priority?: boolean;
  withSurface?: boolean;
  className?: string;
}) {
  const img = (
    <Image
      src="/brand/logo-badge.png"
      alt={alt}
      width={512}
      height={512}
      {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      sizes={fluid ? "(min-width: 768px) 360px, (min-width: 640px) 256px, 216px" : `${size}px`}
      className={`object-contain ${fluid ? "block h-auto w-full" : ""} ${withSurface ? "rounded-full" : ""} ${className}`}
      style={fluid ? undefined : { width: size, height: size }}
    />
  );

  if (!withSurface) return img;

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-paper p-1.5 shadow-sm ring-1 ring-fog-deep/70"
      style={{ width: size + 12, height: size + 12 }}
    >
      {img}
    </span>
  );
}

export function LogoWordmark({
  className = "",
  tagline = true,
  light = false,
  inherit = false,
}: {
  className?: string;
  tagline?: boolean;
  light?: boolean;
  /** Take colors from the parent (the header switches between light and over-photo modes). */
  inherit?: boolean;
}) {
  const nameCls = inherit ? "" : light ? "text-fog" : "text-ink";
  const tagCls = inherit ? "text-[color:var(--hdr-tag)]" : light ? "text-gold" : "text-lake";
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`display text-xl ${nameCls}`}>Vacation Man</span>
      {tagline && (
        <span className={`mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] ${tagCls}`}>
          Your Key to Up North
        </span>
      )}
    </span>
  );
}

/** Full lockup: badge (with a breathing-room surface) + wordmark. Used in the header and footer. */
export function Logo({
  size = 48,
  priority = false,
  light = false,
  inherit = false,
  className = "",
}: {
  size?: number;
  priority?: boolean;
  light?: boolean;
  inherit?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoBadge size={size} priority={priority} withSurface alt="" />
      <LogoWordmark light={light} inherit={inherit} />
    </span>
  );
}
