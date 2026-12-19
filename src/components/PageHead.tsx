import { LakeScene } from "./LakeScene";

type Crumb = { name: string; href?: string };

/**
 * Shared inner-page hero: the same dark, editorial-banner language as the home page's
 * `.hero-immersive`, scaled down so inner pages don't re-introduce a full scroll before content.
 * No page here has its own photography, so every PageHead uses the LakeScene illustration — the
 * badge's lake-sunset backdrop, abstracted — so the brand still reads as "a place up north" even
 * on text-only pages like Contact or Privacy.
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
    <section className="relative overflow-hidden bg-night text-fog">
      <div className="absolute inset-0">
        <LakeScene className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/85 to-night/40" />
      </div>
      <div className="relative z-[2] mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-32">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-fog/70">
            {crumbs.map((c, i) => (
              <span key={c.name}>
                {i > 0 && " / "}
                {c.href ? (
                  <a href={c.href} className="hover:text-fog hover:underline">
                    {c.name}
                  </a>
                ) : (
                  <span className="text-fog/90" aria-current="page">
                    {c.name}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-fog">{title}</h1>
        <div className="prose-measure mt-4 max-w-2xl text-lg leading-relaxed text-fog/85">{intro}</div>
      </div>
    </section>
  );
}
