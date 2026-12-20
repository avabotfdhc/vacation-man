import { WaitlistForm } from "./Forms";

/** Compact signup panel used at the end of blog posts and on the gallery. */
export function WaitlistBox({ location, id }: { location: string; id: string }) {
  return (
    <aside className="rounded-3xl bg-lake-pale p-6 sm:p-8" aria-labelledby={`${id}-h`}>
      <div className="grid gap-6 md:grid-cols-[1fr_1.15fr] md:items-center">
        <div>
          <p className="eyebrow text-lake">Cabins on the Green &middot; Opening 2027</p>
          <h2 id={`${id}-h`} className="mt-2 text-[1.6rem]">
            Get first pick of 2027 dates
          </h2>
          <p className="mt-2 text-ink-soft">
            Waitlist members can book before the public. New cabins in Lake, Michigan, with golf outside the door and the
            rest of the state a day trip away.
          </p>
        </div>
        <WaitlistForm id={id} location={location} compact />
      </div>
    </aside>
  );
}
