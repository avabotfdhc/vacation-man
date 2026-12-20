"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WaitlistForm } from "./Forms";

/**
 * Phone-only (<768px) bottom bar: "Join the waitlist: first pick of 2027 dates". Opens a bottom sheet
 * with the waitlist form (tracked as location "sticky"). Hidden on /contact and whenever a waitlist
 * form is on screen. Fixed positioning, so it never shifts layout; the body reserves space for it.
 */
export function StickyCta() {
  const path = usePathname();
  const [formVisible, setFormVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const forms = Array.from(document.querySelectorAll("[data-waitlist]")).filter((el) => !sheet.current?.contains(el));
    if (!forms.length) {
      setFormVisible(false);
      return;
    }
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setFormVisible(seen.size > 0);
    });
    forms.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const d = sheet.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  if (path === "/contact") return null;
  const hidden = formVisible && !open;

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-fog-deep bg-white/95 px-4 pt-3 shadow-[0_-6px_20px_rgba(11,37,69,0.12)] backdrop-blur transition-transform duration-200 md:hidden ${
          hidden ? "translate-y-full" : "translate-y-0"
        }`}
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        aria-hidden={hidden || undefined}
      >
        <button type="button" onClick={() => setOpen(true)} className="btn btn-gold min-h-12 w-full !px-3 text-[0.9rem] whitespace-nowrap" tabIndex={hidden ? -1 : 0}>
          Join the waitlist: first pick of 2027 dates
        </button>
      </div>
      <dialog
        ref={sheet}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === sheet.current) setOpen(false);
        }}
        aria-labelledby="sticky-waitlist-h"
        className="mb-0 mt-auto w-full max-w-none rounded-t-3xl bg-paper p-0 text-ink backdrop:bg-night/50 md:hidden"
      >
        <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p id="sticky-waitlist-h" className="display text-2xl">
                Get first pick of 2027 dates
              </p>
              <p className="mt-1 text-sm text-ink-soft">Waitlist members can book Cabins on the Green before the public.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="-mr-2 -mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink" aria-label="Close">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="mt-4">{open && <WaitlistForm id="sticky-waitlist" location="sticky" compact />}</div>
        </div>
      </dialog>
    </>
  );
}
