import Image from "next/image";

/**
 * Brand emblem, served from /brand/logo.svg (source: src/lib/logo-svg.ts).
 */
export function Logo({ size = 44, priority = false }: { size?: number; priority?: boolean }) {
  return <Image src="/brand/logo.svg" alt="" width={size} height={size} priority={priority} unoptimized />;
}
