"use client";

import type { StaticImageData } from "next/image";
import { SiteImage } from "@/components/SiteImage";
import { useCallback, useEffect, useRef, useState } from "react";

export type LightboxItem = {
  id: string;
  src: Pick<StaticImageData, "src" | "width" | "height">;
  alt: string;
  caption: string;
  credit: { name: string; url: string };
  source: { name: string; url: string };
  rendering?: boolean;
};

/** One accessible <dialog> viewer for every [data-lightbox] tile on the page (arrow keys, Esc). */
export function Lightbox({ items }: { items: LightboxItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => dialog.current?.close(), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-lightbox]");
      if (!btn) return;
      const i = items.findIndex((p) => p.id === btn.dataset.lightbox);
      if (i < 0) return;
      setIndex(i);
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    const el = dialog.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    el?.addEventListener("keydown", onKey);
    el?.addEventListener("close", onClose);
    return () => {
      document.removeEventListener("click", onClick);
      el?.removeEventListener("keydown", onKey);
      el?.removeEventListener("close", onClose);
    };
  }, [items, step]);

  const cur = index === null ? null : items[index];
  return (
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
            <SiteImage src={cur.src} alt={cur.alt} fill layout="lightbox" placeholder="empty" className="object-contain" />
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
  );
}
