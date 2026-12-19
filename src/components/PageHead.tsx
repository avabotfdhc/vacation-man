import { LakeScene } from "./LakeScene";

type Crumb = { name: string; href?: string };

/**
 * Shared inner-page banner: a bright sky-to-sand wash with the lake illustration along the bottom,
 * navy headline. Light and airy, in the "Lake & sunshine" palette.
 */
export function PageHead({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lake-pale via-[#f2fbfd] to-fog text-ink">
      <LakeScene className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-35 sm:h-52" />
      <div className="relative z-[2] mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
            {crumbs.map((c, i) => (
              <span key={c.name}>
                {i > 0 && " / "}
                {c.href ? (
                  <a href={c.href} className="hover:text-lake hover:underline">
                    {c.name}
                  </a>
                ) : (
                  <span className="text-ink" aria-current="page">
                    {c.name}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow text-lake">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-ink">{title}</h1>
        <div className="prose-measure mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</div>
      </div>
    </section>
  );
}
