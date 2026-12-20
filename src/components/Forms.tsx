"use client";

import { useState } from "react";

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

export function WaitlistForm({ id = "waitlist" }: { id?: string }) {
  const [s, set] = useState<Status>({ state: "idle" });
  if (s.state === "done")
    return (
      <p role="status" className="card !border-lake-light/40 bg-lake-pale p-5 text-ink">
        You&apos;re on the list. We&apos;ll email you when 2027 dates open. Thank you!
      </p>
    );
  return (
    <form
      className="relative grid gap-4 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        set({ state: "sending" });
        try {
          await post("/api/waitlist", e.currentTarget);
          set({ state: "done" });
        } catch (err) {
          set({ state: "error", msg: (err as Error).message });
        }
      }}
    >
      <Honeypot />
      <div>
        <label htmlFor={`${id}-name`} className={label}>First name</label>
        <input id={`${id}-name`} name="name" autoComplete="given-name" className={input} maxLength={120} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={label}>Email <span className="text-flag">*</span></label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={input} maxLength={200} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-interest`} className={label}>I&apos;m interested in</label>
        <select id={`${id}-interest`} name="interest" className={input} defaultValue="both">
          <option value="cabins-on-the-green">Cabins on the Green (opening 2027)</option>
          <option value="future-properties">Future Northern Michigan rentals</option>
          <option value="both">Both</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-gold w-full sm:w-auto" disabled={s.state === "sending"}>
          {s.state === "sending" ? "Joining…" : "Join the waitlist"}
        </button>
        <p className="mt-2 text-xs text-ink-soft">One or two emails before opening. No spam, unsubscribe any time.</p>
        <Result s={s} />
      </div>
    </form>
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
