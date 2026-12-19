export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="card divide-y divide-fog-deep !rounded-2xl">
      {items.map((f) => (
        <details key={f.q} className="group p-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl px-4 py-4 font-semibold text-ink marker:hidden hover:bg-fog/60">
            {f.q}
            <span aria-hidden="true" className="chev mt-0.5 shrink-0 text-gold-deep">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </summary>
          <p className="px-4 pb-4 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
