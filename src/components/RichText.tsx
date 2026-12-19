import Link from "next/link";

/** Renders a string with inline markdown links: [text](url). Internal paths use next/link. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/") ? (
        <Link key={i++} href={href} prefetch={false} className="link-rule">
          {label}
        </Link>
      ) : (
        <a key={i++} href={href} className="link-rule" rel={href.includes("thevacationman.com") || href.includes("cabinsonthegreen.com") ? undefined : "noopener"}>
          {label}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
