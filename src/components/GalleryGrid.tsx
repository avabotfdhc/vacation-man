"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/photos";

type Item = Pick<Photo, "id" | "src" | "alt" | "caption" | "credit" | "source" | "rendering">;

/** Responsive photo grid with an accessible <dialog> lightbox (arrow keys, Esc, swipe-free buttons). */
export function GalleryGrid({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const cur = index === null ? null : items[index];

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.id}>
            <figure className="group overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-fog-deep">
              <button
                type="button"
                onClick={() => open(i)}
                className="relative block aspect-[4/3] w-full overflow-hidden"
                aria-label={`View larger: ${p.caption}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1152px) 368px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  placeholder="blur"
                  quality={60}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                {p.rendering && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
                    Rendering
                  </span>
                )}
              </button>
              <figcaption className="px-4 py-3 text-sm">
                <span className="block font-medium text-ink">{p.caption}</span>
                <span className="mt-0.5 block text-ink-soft">
                  {p.rendering ? "Architectural rendering" : <>Photo: {p.credit.name} / {p.source.name}</>}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={cur ? cur.caption : "Photo viewer"}
        className="m-auto max-h-[95svh] w-[min(96vw,1200px)] max-w-none overflow-hidden rounded-2xl bg-night p-0 text-white backdrop:bg-black/80"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {cur && (
          <figure className="flex flex-col">
            <div className="relative h-[min(75svh,800px)] w-full">
              <Image src={cur.src} alt={cur.alt} fill sizes="(min-width: 1200px) 1200px, 96vw" className="object-contain" />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>
                <span className="font-semibold">{cur.caption}</span>
                <span className="text-white/75">
                  {" "}
                  &middot;{" "}
                  {cur.rendering ? (
                    "Architectural rendering"
                  ) : (
                    <>
                      Photo:{" "}
                      <a href={cur.credit.url} className="underline">
                        {cur.credit.name}
                      </a>{" "}
                      /{" "}
                      <a href={cur.source.url} className="underline">
                        {cur.source.name}
                      </a>
                    </>
                  )}
                </span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="btn btn-glass !px-4 !py-2.5" aria-label="Previous photo">
                  &larr;
                </button>
                <button type="button" onClick={() => step(1)} className="btn btn-glass !px-4 !py-2.5" aria-label="Next photo">
                  &rarr;
                </button>
                <button type="button" onClick={close} className="btn btn-gold !px-4 !py-2.5">
                  Close
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
