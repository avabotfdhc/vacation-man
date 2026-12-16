import Link from "next/link";
import { Logo } from "./Logo";

const nav = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/list-your-property", label: "List with us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="bg-night text-fog">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" prefetch={false} className="flex items-center gap-3 no-underline">
          <Logo size={48} priority />
          <span className="leading-tight">
            <span className="display block text-xl text-fog">Vacation Man</span>
            <span className="block text-xs uppercase tracking-[0.16em] text-lantern">Northern Michigan</span>
          </span>
        </Link>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex flex-wrap gap-x-5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} prefetch={false} className="inline-block py-2 text-fog/90 no-underline hover:text-lantern">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
