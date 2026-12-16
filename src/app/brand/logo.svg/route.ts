import { logoSvg } from "@/lib/logo-svg";

export const dynamic = "force-static";

/** The emblem as an SVG file. Source of truth: src/lib/logo-svg.ts. */
export function GET() {
  return new Response(logoSvg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
