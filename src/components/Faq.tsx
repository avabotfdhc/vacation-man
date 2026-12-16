export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-fog-deep rounded-2xl border border-fog-deep bg-paper">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-ink marker:hidden">
            <span className="flex items-start justify-between gap-4">
              {f.q}
              <span aria-hidden="true" className="text-lake transition group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="px-5 pb-4 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
