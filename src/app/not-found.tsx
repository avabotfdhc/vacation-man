import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on thevacationman.com.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center">
      <h1>Page not found</h1>
      <p className="mt-4 text-ink-soft">That trail doesn&apos;t go anywhere.</p>
      <Link href="/" className="btn btn-gold mt-8">
        Back home
      </Link>
    </div>
  );
}
