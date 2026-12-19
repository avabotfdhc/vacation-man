"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { href: "/properties", label: "Properties" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/list-your-property", label: "List with us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled || open ? "true" : "false"}>
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" prefetch={false} className="min-w-0 no-underline">
          <Logo size={44} inherit />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem] font-medium">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  prefetch={false}
                  className="nav-link inline-flex items-center border-b-2 border-transparent py-2 no-underline transition"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link href="/#waitlist" className="btn btn-gold !px-5 !py-3 !text-sm">
            Join the waitlist
          </Link>
        </div>

        <button
          type="button"
          className="-mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-fog-deep bg-paper px-4 pb-6 text-ink shadow-lg lg:hidden">
          <ul className="flex flex-col pt-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[1.05rem] text-ink no-underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#waitlist" onClick={() => setOpen(false)} className="btn btn-gold mt-3 w-full">
            Join the waitlist
          </Link>
        </nav>
      )}
    </header>
  );
}
