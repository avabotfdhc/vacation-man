"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = { state: "idle" | "sending" | "done" | "error"; msg?: string };

async function post(url: string, form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form).entries());
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, path: location.pathname }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again in a moment.");
}

const input =
  "mt-1 w-full rounded-lg border border-fog-deep bg-paper px-3 py-2.5 text-ink outline-none transition focus:border-lake focus:ring-2 focus:ring-lake/25";
const label = "block text-sm font-medium text-ink";

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

function Result({ s }: { s: Status }) {
  if (s.state === "error") return <p role="alert" className="mt-3 text-sm text-flag">{s.msg}</p>;
  return null;
}

/**
 * Opening-2027 waitlist: email (required) + first name (optional). On success the message takes the
 * form's place inside the same box, so nothing below moves. `location` labels the signup in
 * analytics (home-section, sticky, blog-<slug>, gallery, properties).
 */
export function WaitlistForm({ id = "waitlist", location = "home-section", compact = false }: { id?: string; location?: string; compact?: boolean }) {
  const [s, set] = useState<Status>({ state: "idle" });
  const done = s.state === "done";
  return (
    <div className="relative" data-waitlist="">
      <form
        className={`relative grid gap-3 ${compact ? "" : "sm:grid-cols-2"} ${done ? "invisible" : ""}`}
        aria-hidden={done || undefined}
        onSubmit={async (e) => {
          e.preventDefault();
          set({ state: "sending" });
          try {
            await post("/api/waitlist", e.currentTarget);
            set({ state: "done" });
            trackEvent("generate_lead", { form: "waitlist", location });
          } catch (err) {
            set({ state: "error", msg: (err as Error).message });
          }
        }}
      >
        <Honeypot />
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email <span className="text-flag">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            className={`${input} min-h-12`}
            maxLength={200}
            aria-invalid={s.state === "error" || undefined}
            aria-describedby={s.state === "error" ? `${id}-err` : undefined}
          />
        </div>
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            First name <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id={`${id}-name`} name="name" autoComplete="given-name" className={`${input} min-h-12`} maxLength={120} />
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <button type="submit" className="btn btn-gold min-h-12 w-full text-base sm:w-auto" disabled={s.state === "sending"}>
            {s.state === "sending" ? "Joining…" : "Get first pick of 2027 dates"}
          </button>
          <p className="mt-2 min-h-5 text-xs text-ink-soft">
            {s.state === "error" ? (
              <span id={`${id}-err`} role="alert" className="text-flag">
                {s.msg}
              </span>
            ) : (
              "One or two emails before opening. No spam, unsubscribe any time."
            )}
          </p>
        </div>
      </form>
      {done && (
        <div role="status" className="absolute inset-0 flex items-center rounded-2xl bg-lake-pale p-5 text-ink ring-1 ring-lake-light/50">
          <p>
            <strong className="block text-lg">You&apos;re on the list!</strong>
            You&apos;ll get first pick of 2027 dates before they open to the public.
          </p>
        </div>
      )}
    </div>
  );
}

export function ContactForm() {
  const [s, set] = useState<Status>({ state: "idle" });
  const id = "contact";
  if (s.state === "done")
    return (
      <p role="status" className="card !border-lake-light/40 bg-lake-pale p-5 text-ink">
        Thanks! Your message is in. We&apos;ll get back to you by email soon.
      </p>
    );
  return (
    <form
      className="relative grid gap-4 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        set({ state: "sending" });
        try {
          await post("/api/contact", e.currentTarget);
          set({ state: "done" });
          trackEvent("contact_submit", { form: "contact", location: "contact" });
        } catch (err) {
          set({ state: "error", msg: (err as Error).message });
        }
      }}
    >
      <Honeypot />
      <div>
        <label htmlFor={`${id}-name`} className={label}>Name <span className="text-flag">*</span></label>
        <input id={`${id}-name`} name="name" required autoComplete="name" className={input} maxLength={120} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={label}>Email <span className="text-flag">*</span></label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={input} maxLength={200} />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>Phone (optional)</label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={input} maxLength={40} />
      </div>
      <div aria-hidden="true" />
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-msg`} className={label}>
          Message
        </label>
        <textarea id={`${id}-msg`} name="message" rows={5} className={input} maxLength={4000} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-gold w-full sm:w-auto" disabled={s.state === "sending"}>
          {s.state === "sending" ? "Sending…" : "Send message"}
        </button>
        <Result s={s} />
      </div>
    </form>
  );
}
