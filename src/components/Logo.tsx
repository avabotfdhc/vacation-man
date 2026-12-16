import Image from "next/image";

/**
 * Brand emblem. The artwork lives in /public/brand/logo.svg — swap that file (and re-export
 * logo-512.png / src/app/icon.svg / src/app/apple-icon.png) to change the logo everywhere.
 */
export function Logo({ size = 44, priority = false }: { size?: number; priority?: boolean }) {
  return <Image src="/brand/logo.svg" alt="" width={size} height={size} priority={priority} unoptimized />;
}
