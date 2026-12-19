import Image from "next/image";
import Link from "next/link";
import { photoById } from "@/content/photos";
import type { Post } from "@/content/types";

export function PostCard({
  post,
  heroPhotoId,
  headingLevel = 3,
  eager = false,
}: {
  post: Post;
  heroPhotoId: string;
  headingLevel?: 2 | 3;
  eager?: boolean;
}) {
  const photo = photoById(heroPhotoId);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      {photo && (
        <div className="relative aspect-[16/10] overflow-hidden bg-lake-pale">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1152px) 368px, (min-width: 768px) 31vw, 100vw"
            placeholder="blur"
            quality={60}
            {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <H className="text-xl">
          <Link href={`/blog/${post.slug}`} prefetch={false} className="text-ink no-underline after:absolute after:inset-0 hover:text-lake">
            {post.title}
          </Link>
        </H>
        <p className="mt-2 flex-1 text-sm text-ink-soft">{post.description}</p>
        <p className="mt-4 text-sm font-semibold text-lake">Read the guide &rarr;</p>
      </div>
    </article>
  );
}
