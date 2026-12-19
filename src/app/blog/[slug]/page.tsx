import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { RichText } from "@/components/RichText";
import { cabins } from "@/config/site";
import { photoById } from "@/content/photos";
import { postBySlug, posts, wordCount } from "@/content/posts";
import { absolute, blogPostingNode, imageObjectNode, pageGraph, pageMeta, photoId } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};
  const hero = photoById(post.heroPhotoId);
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.datePublished },
    ...(hero ? { image: { url: absolute(hero.src.src), width: hero.src.width, height: hero.src.height, alt: hero.alt } } : {}),
  });
}

const dateFmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  const hero = photoById(post.heroPhotoId);
  const path = `/blog/${post.slug}`;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const words = wordCount(post);

  return (
    <>
      <article>
        <header className="bg-gradient-to-b from-lake-pale to-fog">
          <div className="mx-auto max-w-3xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
              <Link href="/" prefetch={false} className="hover:text-lake hover:underline">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/blog" prefetch={false} className="hover:text-lake hover:underline">
                Blog
              </Link>
            </nav>
            <h1 className="text-ink">{post.title}</h1>
            <p className="mt-4 text-sm text-ink-soft">
              By Vacation Man &middot; <time dateTime={post.datePublished}>{dateFmt.format(new Date(post.datePublished))}</time> &middot;{" "}
              {Math.max(1, Math.round(words / 230))} min read
            </p>
          </div>
          {hero && (
            <figure className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-lake-pale">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill
                  sizes="(min-width: 1088px) 1040px, calc(100vw - 2rem)"
                  placeholder="blur"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-soft">
                {hero.caption}. Photo:{" "}
                <a href={hero.credit.url} className="underline underline-offset-2">
                  {hero.credit.name}
                </a>{" "}
                /{" "}
                <a href={hero.source.url} className="underline underline-offset-2">
                  {hero.source.name}
                </a>
              </figcaption>
            </figure>
          )}
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 text-[1.075rem] leading-relaxed sm:px-6">
          {post.intro.map((t, i) => (
            <p key={i} className={i ? "mt-5" : "text-lg"}>
              <RichText text={t} />
            </p>
          ))}

          {post.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-[1.75rem]">{s.heading}</h2>
              {s.paragraphs.map((t, i) => (
                <p key={i} className="mt-4">
                  <RichText text={t} />
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-lake">
                  {s.list.map((t, i) => (
                    <li key={i}>
                      <RichText text={t} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="mt-12 rounded-3xl bg-lake-pale p-7">
            <p className="eyebrow text-lake">Your home base, opening 2027</p>
            <p className="mt-2 text-xl text-ink">
              {cabins.name} puts you on M-115 in Lake, Michigan, with golf outside the door and the rest of the state within a
              day&apos;s drive.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/#waitlist" prefetch={false} className="btn btn-gold">
                Join the 2027 waitlist
              </Link>
              <a href={cabins.url} className="btn btn-ghost">
                See Cabins on the Green
              </a>
            </div>
          </aside>

          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className="text-[1.75rem]">
              Questions
            </h2>
            <div className="mt-5">
              <Faq items={post.faqs} />
            </div>
          </section>

          <section className="mt-12" aria-labelledby="sources">
            <h2 id="sources" className="text-[1.4rem]">
              Sources
            </h2>
            <p className="mt-2 text-sm text-ink-soft">Fees, hours and road conditions change. Check the official pages before you go.</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-sm">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} className="link-rule !font-normal" rel="noopener">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="more">
        <h2 id="more">More trip guides</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <li key={p.slug} className="relative">
              <PostCard post={p} heroPhotoId={p.heroPhotoId} />
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={pageGraph({
          title: post.title,
          description: post.description,
          path,
          type: "ItemPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ],
          faqs: post.faqs,
          extra: [blogPostingNode(post, hero, words), ...(hero ? [imageObjectNode(hero)] : [])],
          mainEntityId: `${absolute(path)}#article`,
          ...(hero ? { primaryImageId: photoId(hero) } : {}),
        })}
      />
    </>
  );
}
